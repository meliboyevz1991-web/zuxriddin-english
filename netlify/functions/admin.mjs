// Admin sahifasi uchun: parol ADMIN_PASSWORD nomli Netlify o'zgaruvchisida turadi
import { getStore } from '@netlify/blobs';

export const config = {
  path: '/api/admin',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};

const HOURS = 12;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const store = context => getStore({ name: context?.deploy?.context === 'production' ? 'students' : 'students-test', consistency: 'strong' });

async function sign(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
// Ikkala tomonni imzolab solishtirish: javob vaqti parolni oshkor qilmaydi
const same = async (secret, a, b) => await sign(secret, 'cmp:' + a) === await sign(secret, 'cmp:' + b);

export default async (req, context) => {
  const secret = Netlify.env.get('ADMIN_PASSWORD') || '';
  if (secret.length < 10) return json({ error: 'setup' }, 503);
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'json' }, 400); }

  if (body?.action === 'login') {
    if (!await same(secret, String(body.password ?? ''), secret)) return json({ error: 'password' }, 401);
    const exp = String(Date.now() + HOURS * 3600e3);
    return json({ token: `${exp}.${await sign(secret, 'admin:' + exp)}` });
  }

  const [exp, mac] = (req.headers.get('authorization') || '').replace(/^Bearer /, '').split('.');
  if (!(Number(exp) > Date.now()) || !await same(secret, mac, await sign(secret, 'admin:' + exp))) return json({ error: 'auth' }, 401);

  const db = store(context);
  if (body?.action === 'list') {
    const { blobs } = await db.list();
    const students = [];
    for (let i = 0; i < blobs.length; i += 25) {
      const part = await Promise.all(blobs.slice(i, i + 25).map(async b => ({ key: b.key, data: await db.get(b.key, { type: 'json' }) })));
      students.push(...part.filter(x => x.data).map(x => ({ key: x.key, ...x.data })));
    }
    return json({ students });
  }
  if (body?.action === 'delete' && /^[0-9a-f]{64}$/.test(body.key)) {
    await db.delete(body.key);
    return json({ ok: true });
  }
  return json({ error: 'action' }, 400);
};
