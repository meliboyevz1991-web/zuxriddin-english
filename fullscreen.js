// Testni to'liq ekranda ochish. Brauzer to'liq ekranni bermasa (masalan, iPhone), test sahifaning ustini to'liq yopadi.
window.ZA_FULL = (() => {
  const root = document.documentElement;
  const native = () => document.fullscreenElement || document.webkitFullscreenElement;
  const exit = () => {
    root.classList.remove('quiz-full');
    if (native()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  };
  const enter = () => {
    root.classList.add('quiz-full');
    const ask = root.requestFullscreen || root.webkitRequestFullscreen;
    try { ask?.call(root)?.catch?.(() => {}); } catch {}
  };
  // Matn va savollar yonma-yon turadigan testlar kompyuterda o'zi to'liq ekranda ochiladi
  const open = () => { if (matchMedia('(min-width:901px)').matches && !root.classList.contains('quiz-full')) enter(); };
  const changed = () => { if (!native()) root.classList.remove('quiz-full'); };
  document.addEventListener('fullscreenchange', changed);
  document.addEventListener('webkitfullscreenchange', changed);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('quiz-full')) exit(); });
  window.addEventListener('hashchange', () => { if (root.classList.contains('quiz-full')) exit(); });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-full]')) root.classList.contains('quiz-full') ? exit() : enter();
    else if (e.target.closest('#quizClose')) exit();
  });
  const icon = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const button = `<button type="button" class="full-button" data-full><span class="full-in">${icon('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')}<span>To‘liq ekran</span></span><span class="full-out">${icon('M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5')}<span>Kichraytirish</span></span></button>`;
  document.querySelectorAll('[data-full-slot]').forEach(x => { x.innerHTML = button; });
  return {button, exit, open};
})();
