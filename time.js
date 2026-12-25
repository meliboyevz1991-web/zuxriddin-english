// Saytdan foydalanish vaqti. Hamma sahifaga ulanadi, faqat ism bilan kirgan o'quvchida ishlaydi.
// Sahifa ochiq turgani yetmaydi: oxirgi 5 daqiqada harakat bo'lishi yoki audio/video ketayotgan bo'lishi kerak.
(() => {
'use strict';
if (window.top !== window.self) return;
const STORE = 'zea-time', TICK = 15000, SEND = 180000, IDLE = 5 * 60e3, FRAME_IDLE = 45 * 60e3;
const read = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) ?? empty; } catch { return empty; } };
const write = v => { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch {} };
// Kun Toshkent vaqti bilan (UTC+5): server ham shunday hisoblaydi
const dayOf = t => new Date(t + 5 * 3600e3).toISOString().slice(0, 10);
const who = () => { const u = read('zea-student-user', null); return u?.first && u?.last ? u : null; };
const nameOf = u => `${u.first}|${u.last}`.toLowerCase();
let active = Date.now(), last = Date.now(), sent = Date.now();

const busy = now => {
  if (document.hidden) return false;
  if ([...document.querySelectorAll('audio,video')].some(m => !m.paused && !m.ended)) return true;
  // YouTube va boshqa ichki oynadagi harakat bu yerga kelmaydi, shuning uchun unga uzoqroq vaqt beramiz
  return now - active < (document.activeElement?.tagName === 'IFRAME' ? FRAME_IDLE : IDLE);
};
function tick() {
  const now = Date.now(), from = last;
  last = now;
  const user = who();
  if (!user || !busy(now)) return;
  const s = read(STORE, {}), id = nameOf(user), day = dayOf(now);
  s.device ||= [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
  // Ikki oynada ochilgan bo'lsa, bir vaqt ikki marta qo'shilmasin
  const add = Math.min(now - Math.max(from, s.at <= now ? s.at : 0), TICK * 2);
  if (add <= 0) return;
  s.at = now;
  const days = (s.users ||= {})[id] ||= {};
  days[day] = (days[day] || 0) + add;
  const old = dayOf(now - 7 * 864e5);
  for (const u of Object.keys(s.users)) { for (const d of Object.keys(s.users[u])) if (d < old) delete s.users[u][d]; if (!Object.keys(s.users[u]).length) delete s.users[u]; }
  write(s);
}
// Har safar kunning umumiy soni yuboriladi, shuning uchun takror yuborilsa ham vaqt ikki marta qo'shilmaydi
function send() {
  const user = who(), s = read(STORE, {}), days = user && s.users?.[nameOf(user)];
  sent = Date.now();
  if (!days) return;
  const body = JSON.stringify({first: user.first, last: user.last, device: s.device, days: Object.fromEntries(Object.entries(days).map(([d, ms]) => [d, Math.round(ms / 1000)]))});
  fetch('/api/time', {method: 'POST', headers: {'content-type': 'application/json'}, body, keepalive: true}).catch(() => {});
}
for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll']) addEventListener(e, () => { active = Date.now(); }, {passive: true, capture: true});
setInterval(() => { tick(); if (Date.now() - sent >= SEND && !document.hidden) send(); }, TICK);
document.addEventListener('visibilitychange', () => {
  // Yopilayotgan payt hidden bo'lib qoladi: oxirgi bo'lakni qo'shib, darrov yuboramiz
  if (document.hidden) { flush(); } else { last = active = Date.now(); }
});
function flush() {
  const now = Date.now(), user = who();
  if (user && now - active < IDLE && now - last < TICK * 2) {
    const s = read(STORE, {}), id = nameOf(user), day = dayOf(now), add = now - Math.max(last, s.at <= now ? s.at : 0);
    if (s.device && add > 0) { s.at = now; const days = (s.users ||= {})[id] ||= {}; days[day] = (days[day] || 0) + add; write(s); }
  }
  last = now;
  send();
}
})();
