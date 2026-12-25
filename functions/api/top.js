// Eng ko'p ball yig'gan 5 o'quvchi: GET /api/top
// Saytga faqat ism va familiya bilan kiriladi, shuning uchun to'liq familiya bu yerdan chiqmaydi: faqat bosh harfi.
import { json, database } from '../../server/lib.js';

// Ball saytdagi "XP ball" bilan bir xil hisoblanadi (student.js, xp): test 15, mashq va dars 10, video 5
const TOP = `SELECT json_extract(s.data, '$.first') AS first, json_extract(s.data, '$.last') AS last,
  (SELECT COUNT(*) FROM json_each(s.data, '$.videos')) * 5
  + (SELECT COALESCE(SUM(CASE WHEN t.key LIKE 'ex-%' THEN 10 ELSE 15 END), 0) FROM json_each(s.data, '$.tests') AS t WHERE t.value >= 70)
  + (SELECT COUNT(*) FROM json_each(s.data, '$.progress') AS p WHERE json_extract(p.value, '$.score') >= 80) * 10 AS xp
  FROM students AS s ORDER BY xp DESC, json_extract(s.data, '$.created') LIMIT 5`;

export async function onRequestGet({ request, env, waitUntil }) {
  // Har ochilishda bazani qayta hisoblamaymiz: ro'yxat 5 daqiqada bir yangilanadi
  const cache = caches.default, key = new URL('/api/top', request.url).href;
  const hit = await cache.match(key);
  if (hit) return hit;
  const db = await database(env);
  if (!db) return json({ error: 'setup' }, 503);
  const { results } = await db.prepare(TOP).all();
  const res = json({ top: results.filter(r => r.xp > 0).map(r => ({ name: `${r.first} ${[...r.last][0].toUpperCase()}.`, xp: r.xp })) });
  res.headers.set('cache-control', 'public, max-age=60, s-maxage=300');
  waitUntil(cache.put(key, res.clone()));
  return res;
}
export const onRequest = () => json({ error: 'method' }, 405);
