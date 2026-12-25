// O'quvchi saytdan qancha foydalangani: POST /api/time
// Qurilma har kunning umumiy sonini yuboradi, eng kattasi qoladi: takror kelgan so'rov vaqtni oshirmaydi
import { json, database, cleanName, validName, keyOf, today } from '../../server/lib.js';

export async function onRequestPost({ request, env }) {
  const text = await request.text();
  if (text.length > 2000) return json({ error: 'size' }, 413);
  let body;
  try { body = JSON.parse(text); } catch { return json({ error: 'json' }, 400); }
  const first = cleanName(body?.first), last = cleanName(body?.last), device = String(body?.device);
  if (!validName(first) || !validName(last) || !/^[0-9a-f]{16}$/.test(device)) return json({ error: 'data' }, 400);
  const days = Object.entries(body.days ?? {}).filter(([d, n]) => /^\d{4}-\d\d-\d\d$/.test(d) && d >= today(7) && d <= today() && Number.isInteger(n) && n > 0 && n <= 86400);
  if (!days.length) return json({ ok: true });
  const db = await database(env);
  if (!db) return json({ error: 'setup' }, 503);
  const key = await keyOf(first, last);
  // Faqat ro'yxatdagi o'quvchiga yoziladi: admin o'chirgani qayta paydo bo'lmaydi
  await db.batch(days.map(([day, sec]) => db.prepare(`INSERT INTO usage (key, day, device, sec) SELECT key, ?2, ?3, ?4 FROM students WHERE key = ?1
    ON CONFLICT (key, day, device) DO UPDATE SET sec = excluded.sec WHERE excluded.sec > usage.sec`).bind(key, day, device, sec)));
  return json({ ok: true });
}
export const onRequest = () => json({ error: 'method' }, 405);
