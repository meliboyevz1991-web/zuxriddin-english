// Admin sahifasi uchun. Parolning o'zi emas, faqat uning xeshi Netlify Blobs'da turadi.
// Birinchi parol faqat sinov havolasida (deploy preview) yaratiladi: u Netlify hisobi bilan himoyalangan,
// ochiq saytda esa begona odam birinchi bo'lib parol qo'yib ololmaydi.
import { getStore } from '@netlify/blobs';

export const config = {
  path: '/api/admin',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};

const HOURS = 12;
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const store = context => getStore({ name: context?.deploy?.context === 'production' ? 'students' : 'students-test', consistency: 'strong' });

const settings = () => getStore({ name: 'admin-settings', consistency: 'strong' });
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
async function hash(password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 210000 }, key, 256));
}

async function sign(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
// Ikkala tomonni imzolab solishtirish: javob vaqti parolni oshkor qilmaydi
const same = async (secret, a, b) => await sign(secret, 'cmp:' + a) === await sign(secret, 'cmp:' + b);

export default async (req, context) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'json' }, 400); }

  const saved = await settings().get('password', { type: 'json', consistency: 'strong' });
  const canSetup = !saved && context?.deploy?.context === 'deploy-preview';
  if (body?.action === 'status') return json({ ready: !!saved, canSetup });
  if (body?.action === 'setup') {
    if (!canSetup) return json({ error: saved ? 'exists' : 'setup' }, 403);
    const password = String(body.password ?? '');
    if (password.length < 10 || password.length > 200) return json({ error: 'short' }, 400);
    const salt = crypto.randomUUID();
    const { modified } = await settings().setJSON('password', { salt, hash: await hash(password, salt) }, { onlyIfNew: true });
    return modified ? json({ ok: true }) : json({ error: 'exists' }, 403);
  }
  if (!saved) return json({ error: 'setup' }, 503);
  const secret = saved.hash;

  if (body?.action === 'login') {
    if (!await same(secret, await hash(String(body.password ?? '').slice(0, 200), saved.salt), secret)) return json({ error: 'password' }, 401);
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
