(()=>{
// Floating Back/Home fallback navigation.
// Disabled on listening views because those pages already have sufficient top navigation.
const p=location.pathname.replace(/\/+/g,'/');
const disabledPatterns=[
  /\/smart-audio-textbook\/?$/i,
  /\/teaching-resources\/listening\d+\/?$/i
];
if(disabledPatterns.some(rx=>rx.test(p))) return;
if(document.querySelector('.za176-page-navigation')) return;
const script=document.currentScript, fallback=script?.dataset.parent||'/teaching-resources/';
const nav=document.createElement('nav');nav.className='za176-page-navigation';nav.setAttribute('aria-label','Page navigation');
const back=document.createElement('button');back.type='button';back.textContent='← Back';back.onclick=()=>{if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return;}try{const ref=new URL(document.referrer);if(ref.origin===location.origin&&ref.pathname!==location.pathname&&history.length>1){history.back();return;}}catch{}location.assign(fallback);};
const home=document.createElement('a');home.href='/';home.textContent='⌂ Home';nav.append(back,home);
const style=document.createElement('style');style.textContent=`.za176-page-navigation{position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:max(12px,env(safe-area-inset-left));display:flex;gap:6px;z-index:9000;max-width:calc(100vw - 24px);font:700 15px/1.25 system-ui,sans-serif}.za176-page-navigation button,.za176-page-navigation a{font:inherit;color:#fff!important;background:#3456c6;border:1px solid #fff;border-radius:10px;min-height:44px;padding:10px 15px;box-sizing:border-box;cursor:pointer;text-decoration:none;display:flex;align-items:center;box-shadow:0 3px 12px #14224e44}.za176-page-navigation a{background:#14224e}.za176-page-navigation :focus-visible{outline:3px solid #eac258;outline-offset:2px}@media print{.za176-page-navigation{display:none!important}}`;
document.head.append(style);document.body.append(nav);
})();
