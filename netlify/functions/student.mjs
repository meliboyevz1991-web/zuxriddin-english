// O'quvchi kirishi va natijalarini saqlash: POST /api/student
import { getStore } from '@netlify/blobs';

export const config = {
  path: '/api/student',
  // Bir sinf bitta internetdan kirishi mumkin, shuning uchun limit keng
  rateLimit: { windowLimit: 300, windowSize: 60, aggregateBy: ['ip', 'domain'] }
};

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
// Sinov havolasi asosiy saytdagi o'quvchilar ro'yxatiga aralashmasin
const store = context => getStore({ name: context?.deploy?.context === 'production' ? 'students' : 'students-test', consistency: 'strong' });

export const cleanName = s => String(s ?? '').normalize('NFC').replace(/[‘’ʻʼ`´′]/g, "'").replace(/\s+/g, ' ').trim();
const validName = s => /^\p{L}[\p{L}\p{M}' -]{1,29}$/u.test(s);
async function keyOf(first, last) {
  const bytes = new TextEncoder().encode(`${first}|${last}`.toLowerCase());
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
}

const ID = /^[a-z0-9][a-z0-9-]{0,79}$/;
const entries = o => o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).filter(([k]) => ID.test(k)).slice(0, 1000) : [];
const isScore = n => Number.isFinite(n) && n >= 0 && n <= 100;
const date = s => { const t = Date.parse(s); return new Date(t > 0 && t <= Date.now() ? t : Date.now()).toISOString(); };

// Ikki qurilmadagi natijani birlashtiradi: ko'rilganlar qo'shiladi, eng yuqori ball qoladi
export function merge(old, body) {
  const s = { ...old, videos: { ...old.videos }, tests: { ...old.tests }, progress: { ...old.progress } };
  for (const [k, v] of entries(body.videos)) s.videos[k] ??= date(v);
  for (const k of Array.isArray(body.unseen) ? body.unseen.slice(0, 1000) : []) if (ID.test(k)) delete s.videos[k];
  for (const [k, v] of entries(body.tests)) if (isScore(v)) s.tests[k] = Math.max(v, s.tests[k] ?? 0);
  for (const [k, v] of entries(body.progress)) if (isScore(v?.score) && v.score >= (s.progress[k]?.score ?? 0)) s.progress[k] = { score: v.score, date: date(v.date) };
  return s;
}

export default async (req, context) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const text = await req.text();
  if (text.length > 200000) return json({ error: 'size' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'json' }, 400); }
  const first = cleanName(body?.first), last = cleanName(body?.last);
  if (!validName(first) || !validName(last)) return json({ error: 'name' }, 400);

  const db = store(context), key = await keyOf(first, last);
  for (let i = 0; i < 5; i++) {
    const found = await db.getWithMetadata(key, { type: 'json', consistency: 'strong' });
    // Admin o'chirgan o'quvchi eski qurilmadan o'zi qayta paydo bo'lmasin
    if (!found && !body.login) return json({ error: 'unknown' }, 404);
    const now = new Date().toISOString();
    const s = merge(found?.data ?? { first, last, created: now }, body);
    s.seen = now;
    const { modified } = await db.setJSON(key, s, found ? { onlyIfMatch: found.etag } : { onlyIfNew: true });
    if (modified) return json({ isNew: !found, first: s.first, last: s.last, videos: s.videos, tests: s.tests, progress: s.progress });
  }
  return json({ error: 'busy' }, 409);
};
