// Cloudflare uchun umumiy qism: baza (D1, "DB" nomi bilan ulanadi) va o'quvchi natijalari
export const json = (body, status = 200) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

let ready = null;
export async function database(env) {
  if (!env.DB) return null;
  ready ??= env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS students (key TEXT PRIMARY KEY, data TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 1)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS attempts (ip TEXT NOT NULL, at INTEGER NOT NULL)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS usage (key TEXT NOT NULL, day TEXT NOT NULL, device TEXT NOT NULL, sec INTEGER NOT NULL, PRIMARY KEY (key, day, device)) WITHOUT ROWID')
  ]).catch(err => { ready = null; throw err; });
  await ready;
  return env.DB;
}

// Natijani saqlaydi. Boshqa qurilma shu payt yozib qo'ysa, yangisini o'qib qayta urinadi.
// change(eski yoki null) yangi yozuvni qaytaradi; null qaytarsa, hech narsa yozilmaydi.
export async function save(db, key, change) {
  for (let i = 0; i < 5; i++) {
    const row = await db.prepare('SELECT data, rev FROM students WHERE key = ?').bind(key).first();
    const next = change(row ? JSON.parse(row.data) : null);
    if (!next) return { missing: true };
    const data = JSON.stringify(next);
    const { meta } = row
      ? await db.prepare('UPDATE students SET data = ?, rev = rev + 1 WHERE key = ? AND rev = ?').bind(data, key, row.rev).run()
      : await db.prepare('INSERT OR IGNORE INTO students (key, data) VALUES (?, ?)').bind(key, data).run();
    if (meta.changes) return { isNew: !row, student: next };
  }
  return { busy: true };
}

// Toshkent vaqti bo'yicha kun (UTC+5), masalan 2026-12-25. today(6) - olti kun oldin
export const today = (ago = 0) => new Date(Date.now() + 5 * 3600e3 - ago * 864e5).toISOString().slice(0, 10);

export const cleanName = s => String(s ?? '').normalize('NFC').replace(/[‘’ʻʼ`´′]/g, "'").replace(/\s+/g, ' ').trim();
export const validName = s => /^\p{L}[\p{L}\p{M}' -]{1,29}$/u.test(s);
export async function keyOf(first, last) {
  const bytes = new TextEncoder().encode(`${first}|${last}`.toLowerCase());
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
}

const ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const entries = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).filter(([k]) => ID.test(k)).slice(0, 1000) : [];
const isScore = n => Number.isFinite(n) && n >= 0 && n <= 100;
const date = s => { const t = Date.parse(s); return new Date(t > 0 && t <= Date.now() ? t : Date.now()).toISOString(); };

const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Daraja testi natijasi: faqat kutilgan maydonlar saqlanadi
export function cleanPlacement(p) {
  if (!LEVELS.includes(p?.level) || !LEVELS.includes(p.study)) return null;
  const score = {};
  for (const k of ['grammar', 'vocabulary', 'reading']) {
    const s = p.score?.[k];
    if (Array.isArray(s) && s.length === 2 && s.every(n => Number.isInteger(n) && n >= 0 && n <= 100)) score[k] = s;
  }
  return { level: p.level, study: p.study, gaps: (Array.isArray(p.gaps) ? p.gaps : []).filter(x => typeof x === 'string' && ID.test(x)).slice(0, 20), score, date: date(p.date) };
}

// Ikki qurilmadagi natijani birlashtiradi: ko'rilganlar qo'shiladi, eng yuqori ball qoladi
export function merge(old, body) {
  const s = { ...old, videos: { ...old.videos }, tests: { ...old.tests }, progress: { ...old.progress } };
  for (const [k, v] of entries(body.videos)) s.videos[k] ??= date(v);
  for (const k of Array.isArray(body.unseen) ? body.unseen.slice(0, 1000) : []) if (ID.test(k)) delete s.videos[k];
  for (const [k, v] of entries(body.tests)) if (isScore(v)) s.tests[k] = Math.max(v, s.tests[k] ?? 0);
  for (const [k, v] of entries(body.progress)) if (isScore(v?.score) && v.score >= (s.progress[k]?.score ?? 0)) s.progress[k] = { score: v.score, date: date(v.date) };
  // Yozma ishlar: matn o'zgarsa, eski baho olib tashlanadi. Bahoni faqat admin qo'yadi
  s.writings = { ...old.writings };
  for (const [k, v] of entries(body.writings).slice(0, 100)) {
    const text = typeof v?.text === 'string' ? v.text.replace(/\r/g, '').trim().slice(0, 5000) : '';
    if (text && text !== s.writings[k]?.text) s.writings[k] = { text, date: new Date().toISOString() };
  }
  const p = cleanPlacement(body.placement);
  if (p && !(s.placement?.date > p.date)) s.placement = p;
  return s;
}

