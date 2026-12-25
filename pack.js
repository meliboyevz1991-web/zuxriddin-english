// Alohida test sahifalari uchun: "Saytga qaytish" tugmasi va natijani saytga yozish.
// <script src="/pack.js" data-key="rp1-1" data-back="/#ielts/reading" data-at=".topbar-left" data-read="#overlay.on #scoreCard">
(() => {
  const {key, back, at, read, total, unit} = document.currentScript.dataset;
  const css = document.createElement('style');
  css.textContent = '.zb-back{display:inline-flex!important;align-items:center;flex:none;align-self:center;width:auto;margin:0 12px 0 0;padding:7px 14px;border-radius:999px;background:linear-gradient(90deg,#facc15,#fb923c);color:#1e1b4b!important;font:800 14px/1.2 system-ui,sans-serif;text-decoration:none!important;white-space:nowrap}.zb-back:hover{filter:brightness(1.06)}.zb-bar{position:relative;z-index:99999;padding:8px 14px;background:#1e1b4b;text-align:left}@media(max-width:640px){.zb-back{margin-right:8px;padding:7px 11px;font-size:13px}.zb-long{display:none}}@media print{.zb-back,.zb-bar{display:none!important}}';
  document.head.append(css);
  const link = Object.assign(document.createElement('a'), {className: 'zb-back', href: back, innerHTML: '← Sayt<span class="zb-long">ga qaytish</span>'});
  link.setAttribute('aria-label', 'Saytga qaytish');
  const place = at && document.querySelector(at);
  const topBar = () => { const bar = document.createElement('div'); bar.className = 'zb-bar'; bar.append(link); document.body.prepend(bar); };
  if (place) place.prepend(link); else topBar();

  const save = (id, pct) => {
    if (!Number.isFinite(pct)) return;
    pct = Math.max(0, Math.min(100, Math.round(pct)));
    try {
      const all = JSON.parse(localStorage.getItem('zea-student-tests')) || {};
      if (id in all && all[id] >= pct) return;
      all[id] = pct;
      localStorage.setItem('zea-student-tests', JSON.stringify(all));
    } catch {}
  };
  const num = s => Number(s.replace(/\s/g, '').replace(',', '.'));
  const check = () => {
    if (!link.getClientRects().length) topBar(); // sahifa boshqa oynaga o‘tib, tugma yashirinib qolsa
    if (window.ZA_SCORE) { for (const [n, pct] of window.ZA_SCORE()) save(n ? `${key}-${n}` : key, pct); return; }
    const box = read && [...document.querySelectorAll(read)].find(x => x.getClientRects().length);
    if (!box) return;
    const text = box.innerText;
    let got = 0, max = 0;
    const outOf = text.match(/(\d+) correct out of (\d+)/); // yonida taxminiy band ham yozilgan testlar
    if (outOf) { got = +outOf[1]; max = +outOf[2]; }
    else if (total) { got = num(text); max = Number(total); }
    else for (const m of text.matchAll(/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/g)) { got += num(m[1]); max += num(m[2]); }
    if (!max) return;
    const n = unit && document.querySelector(unit)?.textContent.match(/\d+/)?.[0];
    if (unit && !n) return;
    save(n ? `${key}-${n}` : key, got / max * 100);
  };
  let wait;
  const later = () => { clearTimeout(wait); wait = setTimeout(check, 400); };
  if (key) { addEventListener('click', later, true); addEventListener('change', later, true); new MutationObserver(later).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style']}); }

  // Ism so'raydigan sahifalarga saytdagi ism tayyor qo'yiladi
  try {
    const user = JSON.parse(localStorage.getItem('zea-student-user')) || {};
    const fill = (q, v) => { const x = document.querySelector(q); if (x && v && !x.value) x.value = v; };
    fill('#za-name,#firstName', user.first); fill('#za-surname,#surname', user.last);
    fill('#student-name-input,#student-name,#studentName,#student', [user.last, user.first].filter(Boolean).join(' '));
  } catch {}
})();
