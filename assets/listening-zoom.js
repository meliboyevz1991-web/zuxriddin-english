(()=>{
  const $=id=>document.getElementById(id);
  const minus=$('minus')||$('zoomOut'), reset=$('zoom')||$('zoomReset'), plus=$('plus')||$('zoomIn');
  const viewer=$('viewer')||document.querySelector('.reader');
  const group=document.createElement('div');group.className='za-listening-zoom';group.setAttribute('role','group');group.setAttribute('aria-label','Zoom controls');group.hidden=true;
  const label=document.createElement('span');label.className='za-zoom-label';label.textContent='ZOOM';label.setAttribute('aria-hidden','true');group.append(label);
  const decorate=(a,b,c)=>{a.type=b.type=c.type='button';a.setAttribute('aria-label','Zoom out');a.title='Zoom out';b.classList.add('za-zoom-reset');b.setAttribute('aria-label','Reset zoom to 100%');b.title='Fit page / 100%';c.setAttribute('aria-label','Zoom in');c.title='Zoom in';group.append(a,b,c);};
  if(minus&&reset&&plus&&viewer){
    // Reuse the original controls and their event handlers; no page reload or audio reset.
    const old=minus.parentElement;decorate(minus,reset,plus);if(old.classList.contains('tool-group')&&!old.children.length)old.remove();
    (document.querySelector('main')||document.body).append(group);
    let pending=false;
    const position=()=>{pending=false;const r=viewer.getBoundingClientRect();const right=Math.min(innerWidth,r.right)-9,bottom=Math.min(innerHeight,r.bottom)-9;group.hidden=r.width<120||r.height<55||bottom<=0||right<=0;if(group.hidden)return;group.style.right=Math.max(8,innerWidth-right)+'px';group.style.bottom=Math.max(8,innerHeight-bottom)+'px';};
    const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(position);}};
    if('ResizeObserver' in window){const ro=new ResizeObserver(schedule);ro.observe(viewer);if(viewer.parentElement)ro.observe(viewer.parentElement);}
    addEventListener('resize',schedule);document.addEventListener('fullscreenchange',schedule);addEventListener('scroll',schedule,true);position();
    return;
  }
  // Listening Studio contains interactive exercises, not a scanned book image.
  const work=$('work');if(!work)return;work.classList.add('za-studio-zoomable');group.classList.add('za-studio-zoom');
  const button=t=>{const b=document.createElement('button');b.textContent=t;return b;};const out=button('−'),fit=button('100%'),inc=button('+');decorate(out,fit,inc);fit.title='Reset text size / 100%';work.append(group);group.hidden=false;
  const targets=['heading','taskList','source','instruction','translation','context','form'];let scale=1;
  const apply=()=>{for(const id of targets){const e=$(id);if(e)e.style.zoom=String(scale);}fit.textContent=Math.round(scale*100)+'%';out.disabled=scale<=.75;inc.disabled=scale>=2;};
  out.onclick=()=>{scale=Math.max(.75,scale-.25);apply();};inc.onclick=()=>{scale=Math.min(2,scale+.25);apply();};fit.onclick=()=>{scale=1;apply();};apply();
})();
