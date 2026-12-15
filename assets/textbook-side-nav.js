/* V152: viewport-anchored page navigation, sharing the existing textbook controls. */
(()=>{
  'use strict';
  const viewer=document.querySelector('#viewer, .reader, #bookArea');
  const previous=document.getElementById('prev'),next=document.getElementById('next');
  if(!viewer||!previous||!next)return;
  const css=document.createElement('style');
  css.textContent=`.za-side-page-nav{position:fixed!important;z-index:8;display:grid!important;place-items:center;box-sizing:border-box;width:44px;height:56px;padding:0!important;margin:0!important;transform:translateY(-50%);border:1px solid #bdd3d3!important;border-radius:13px!important;background:#fff!important;color:#087f79!important;box-shadow:0 4px 14px #173d4826;font:750 28px/1 system-ui,sans-serif!important;cursor:pointer;touch-action:manipulation;right:auto!important}.za-side-page-nav[hidden]{display:none!important}.za-side-page-nav:hover:not(:disabled){background:#e7f5f1!important;border-color:#087f79!important}.za-side-page-nav:focus-visible{outline:3px solid #087f79;outline-offset:2px}.za-side-page-nav:disabled{opacity:.38;cursor:default}@media(max-width:720px){.za-side-page-nav{width:36px;height:46px;font-size:24px!important;border-radius:11px!important}}@media print{.za-side-page-nav{display:none!important}}`;
  document.head.append(css);
  const buttons=[previous,next].map((target,i)=>{
    // Replace the club's original edge controls with the same viewport-aware controls.
    const b=document.getElementById(i?'edgeNext':'edgePrev')||document.createElement('button');
    b.className='za-side-page-nav';b.type='button';b.id=i?'edgeNext':'edgePrev';b.textContent=i?'›':'‹';
    b.title=i?'Keyingi sahifa':'Oldingi sahifa';b.setAttribute('aria-label',b.title);b.hidden=true;
    b.onclick=e=>{e.stopPropagation();if(!target.disabled)target.click();};document.body.append(b);return b;
  });
  let pending=false;
  function update(){pending=false;const r=viewer.getBoundingClientRect();const top=Math.max(0,r.top),bottom=Math.min(window.innerHeight,r.bottom),left=Math.max(0,r.left),right=Math.min(window.innerWidth,r.right);const clubAnswer=document.querySelector('#bookArea')&&document.getElementById('answers');const covered=clubAnswer&&!clubAnswer.hidden&&window.innerWidth<=720;const visible=!covered&&bottom-top>=75&&right-left>=100&&getComputedStyle(viewer).visibility!=='hidden';
    buttons.forEach((b,i)=>{b.hidden=!visible;b.disabled=(i?next:previous).disabled;if(!visible)return;const width=b.offsetWidth||44;const inset=window.innerWidth<=720?5:12;b.style.top=(top+(bottom-top)/2)+'px';b.style.left=(i?right-width-inset- Math.max(0,viewer.offsetWidth-viewer.clientWidth):left+inset)+'px';});}
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  const observer=new MutationObserver(schedule);[previous,next].forEach(x=>observer.observe(x,{attributes:true,attributeFilter:['disabled']}));const clubAnswer=document.querySelector('#bookArea')&&document.getElementById('answers');if(clubAnswer)observer.observe(clubAnswer,{attributes:true,attributeFilter:['hidden']});
  if('ResizeObserver' in window){const ro=new ResizeObserver(schedule);ro.observe(viewer);ro.observe(document.body);}
  window.addEventListener('resize',schedule,{passive:true});window.addEventListener('scroll',schedule,{passive:true,capture:true});document.addEventListener('fullscreenchange',schedule);window.addEventListener('load',schedule);schedule();
})();
