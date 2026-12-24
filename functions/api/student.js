// O'quvchi kirishi va natijalarini saqlash: POST /api/student
import { json, database, save, merge, cleanName, validName, keyOf } from '../../server/lib.js';

export async function onRequestPost({ request, env }) {
  const text = await request.text();
  if (text.length > 200000) return json({ error: 'size' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'json' }, 400); }
  const first = cleanName(body?.first), last = cleanName(body?.last);
  if (!validName(first) || !validName(last)) return json({ error: 'name' }, 400);
  const db = await database(env);
  if (!db) return json({ error: 'setup' }, 503);

  const now = new Date().toISOString();
  // Admin o'chirgan o'quvchi eski qurilmadan o'zi qayta paydo bo'lmasin: yangi yozuv faqat kirishda ochiladi
  const { missing, busy, isNew, student: s } = await save(db, await keyOf(first, last), old =>
    old || body.login ? { ...merge(old ?? { first, last, created: now }, body), seen: now } : null);
  if (missing) return json({ error: 'unknown' }, 404);
  if (busy) return json({ error: 'busy' }, 409);
  return json({ isNew, first: s.first, last: s.last, videos: s.videos, tests: s.tests, progress: s.progress, placement: s.placement, writings: s.writings });
}
export const onRequest = () => json({ error: 'method' }, 405);
