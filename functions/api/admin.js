// Admin sahifasi: POST /api/admin
// Parol Cloudflare sozlamalarida, ADMIN_PASSWORD nomli maxfiy qiymatda (Secret) turadi.
import { json, database, save, merge, today } from '../../server/lib.js';

const OLD_SITE = 'https://zuxriddin-english.netlify.app/api/admin';
const HOURS = 12, TRIES = 10, WINDOW = 15 * 60e3;
const USAGE = `SELECT key, SUM(CASE WHEN day = ?1 THEN sec ELSE 0 END) AS today, SUM(CASE WHEN day >= ?2 THEN sec ELSE 0 END) AS week, SUM(sec) AS total
  FROM (SELECT key, day, MIN(SUM(sec), 86400) AS sec FROM usage GROUP BY key, day) GROUP BY key`;
const KEY = /^[0-9a-f]{64}$/;

async function sign(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
// Ikkala tomonni imzolab solishtirish: javob vaqti parolni oshkor qilmaydi
const same = async (secret, a, b) => await sign(secret, 'cmp:' + a) === await sign(secret, 'cmp:' + b);

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'json' }, 400); }
  const secret = String(env.ADMIN_PASSWORD ?? '').trim(), ready = secret.length >= 10 && !!env.DB;
  if (body?.action === 'status') return json({ ready, canSetup: false });
  if (!ready) return json({ error: 'setup' }, 503);
  const db = await database(env);

  if (body?.action === 'login') {
    // Parolni taxmin qilib topib bo'lmasin: bitta internetdan 15 daqiqada 10 ta xato
    const ip = (request.headers.get('cf-connecting-ip') || '').split(':').slice(0, 4).join(':'), now = Date.now();
    const { n } = await db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE ip = ? AND at > ?').bind(ip, now - WINDOW).first();
    if (n >= TRIES) return json({ error: 'many' }, 429);
    if (!await same(secret, String(body.password ?? '').trim().slice(0, 200), secret)) {
      await db.batch([
        db.prepare('INSERT INTO attempts (ip, at) VALUES (?, ?)').bind(ip, now),
        db.prepare('DELETE FROM attempts WHERE at < ?').bind(now - WINDOW)
      ]);
      return json({ error: 'password' }, 401);
    }
    const exp = String(now + HOURS * 3600e3);
    return json({ token: `${exp}.${await sign(secret, 'admin:' + exp)}` });
  }

  const [exp, mac] = (request.headers.get('authorization') || '').replace(/^Bearer /, '').split('.');
  if (!(Number(exp) > Date.now()) || !await same(secret, mac, await sign(secret, 'admin:' + exp))) return json({ error: 'auth' }, 401);

  if (body?.action === 'list') {
    const { results } = await db.prepare('SELECT key, data FROM students').all();
    // Yozuvlar bazada tayyor JSON: ochib-yopmasdan ulaymiz, server vaqti tejaladi
    return json(`{"canImport":true,"students":[${results.map(r => `{"key":"${r.key}",${r.data.slice(1)}`).join(',')}]}`);
  }
  // Foydalanish vaqti, soniyada: bugun, oxirgi 7 kun va jami
  if (body?.action === 'time') {
    const { results } = await db.prepare(USAGE).bind(today(), today(6)).all();
    return json({ usage: Object.fromEntries(results.map(r => [r.key, [r.today, r.week, r.total]])) });
  }
  if (body?.action === 'delete' && KEY.test(body.key)) {
    await db.batch([db.prepare('DELETE FROM students WHERE key = ?').bind(body.key), db.prepare('DELETE FROM usage WHERE key = ?').bind(body.key)]);
    return json({ ok: true });
  }
  if (body?.action === 'review' && KEY.test(body.key)) {
    const mark = Number(body.mark), note = String(body.note ?? '').trim().slice(0, 1000), id = String(body.id);
    if (!Number.isInteger(mark) || mark < 1 || mark > 5) return json({ error: 'mark' }, 400);
    const review = { mark, note, date: new Date().toISOString() };
    // O'quvchi shu orada matnni yangilagan bo'lsa, eski matnga qo'yilgan baho yangisiga tushmasin
    const done = await save(db, body.key, s => s && Object.hasOwn(s.writings ?? {}, id) && s.writings[id].date === body.date
      ? { ...s, writings: { ...s.writings, [id]: { ...s.writings[id], review } } } : null);
    if (done.missing) return json({ error: 'changed' }, 409);
    return done.busy ? json({ error: 'busy' }, 409) : json({ review });
  }
  // Eski (Netlify) saytdagi natijalarni ko'chirish. Necha marta bosilsa ham takrorlanmaydi: natijalar birlashadi
  if (body?.action === 'import') {
    const ask = async (data, token = '') => {
      const res = await fetch(OLD_SITE, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(data) });
      return res.json();
    };
    let list;
    try {
      const login = await ask({ action: 'login', password: String(body.password ?? '').slice(0, 200) });
      if (!login.token) return json({ error: login.error === 'password' ? 'oldPassword' : 'oldSite' }, 400);
      list = (await ask({ action: 'list' }, login.token)).students;
    } catch {}
    if (!Array.isArray(list)) return json({ error: 'oldSite' }, 502);
    let added = 0, updated = 0;
    for (const { key, ...s } of list) {
      if (!KEY.test(key) || !s.first || !s.last) continue;
      const done = await save(db, key, old => {
        const base = old ?? { first: s.first, last: s.last };
        const seen = [old?.seen, s.seen].filter(Boolean).sort().pop(), created = [old?.created, s.created].filter(Boolean).sort()[0];
        return { ...merge(base, s), seen, created };
      });
      if (done.busy) return json({ error: 'busy' }, 409);
      done.isNew ? added++ : updated++;
    }
    return json({ added, updated });
  }
  return json({ error: 'action' }, 400);
}
export const onRequest = () => json({ error: 'method' }, 405);
