// Interactive practice questions are served from the same persistent catalog on all hosts.
(() => {
  const $=id=>document.getElementById(id);
  const safe=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const source='';
  const labels={Grammar:'✏️',Vocabulary:'🔤',Reading:'📖',Listening:'🎧'};
  let all=[],current=null,startTime=0,timer=null,finished=false;
  const filterIds=['testLevel','testSkill','testExam'];
  const optionsFor=question=>question.options.map((option,i)=>'<label class="quiz-option"><input type="radio" name="q'+question.index+'" value="'+i+'"><span>'+String.fromCharCode(65+i)+'. '+safe(option)+'</span></label>').join('');

  function render(){
    const level=$('testLevel').value,skill=$('testSkill').value,exam=$('testExam').value;
    const list=all.filter(t=>(level==='all'||t.level===level)&&(skill==='all'||t.skill===skill)&&(exam==='all'||t.exam===exam));
    $('testCount').textContent=list.length+' ta interaktiv test topildi';
    $('noTests').hidden=list.length>0;
    $('testGrid').innerHTML=list.map(t=>'<article class="test-card"><div class="test-card-top"><span class="test-skill">'+(labels[t.skill]||'✳')+' '+safe(t.skill)+'</span><span class="test-level">'+safe(t.level)+'</span></div><h3>'+safe(t.title)+'</h3><p>'+safe(t.description)+'</p><div class="test-meta"><span>'+safe(t.exam==='General'?'General English':t.exam)+'</span><span>◷ '+Number(t.minutes)+' min</span><span>'+t.questions.length+' savol</span></div><button class="test-start" type="button" data-test="'+safe(t.id)+'">Testni boshlash →</button></article>').join('');
  }
  function updateTimer(){
    if(!current||finished)return;
    const remain=Math.max(0,current.minutes*60-Math.floor((Date.now()-startTime)/1000));
    $('quizTimer').textContent='⏱ '+String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0');
    if(remain===0)finish();
  }
  function stopAudio(){
    if('speechSynthesis' in window)window.speechSynthesis.cancel();
    const audio=$('quizMaterial').querySelector('audio');if(audio)audio.pause();
  }
  function openTest(id){
    const test=all.find(t=>t.id===id);if(!test)return;
    stopAudio();clearInterval(timer);current=test;finished=false;startTime=Date.now();
    $('quizTitle').textContent=test.title;$('quizBadge').textContent=test.level+' / '+test.skill+' / '+test.exam;
    let material='';
    if(test.passage)material+='<div class="quiz-reading"><strong>📖 Reading passage</strong><p>'+safe(test.passage).replace(/\n/g,'<br>')+'</p></div>';
    if(test.audio){const path=source+'/'+String(test.audio).replace(/^\/+/, '');material+='<div class="quiz-listening"><strong>🎧 Listening</strong><p>Audioni tinglang va savollarga javob bering.</p><audio controls preload="none" src="'+safe(path)+'"></audio></div>';}
    else if(test.listeningText)material+='<div class="quiz-listening"><strong>🎧 Listening</strong><p>Inglizcha matnni ovoz chiqarib tinglang. Zarur bo‘lsa qayta eshiting.</p><button class="voice-play" id="voicePlay" type="button">🔊 Audioni tinglash</button><p id="voiceNotice" class="voice-notice" aria-live="polite"></p></div>';
    $('quizMaterial').innerHTML=material;
    $('quizQuestions').innerHTML=test.questions.map((q,i)=>'<fieldset class="quiz-question"><legend><span>Question '+(i+1)+' / '+test.questions.length+'</span>'+safe(q.text)+'</legend>'+optionsFor({...q,index:i})+'</fieldset>').join('');
    $('quizResult').hidden=true;$('quizResult').innerHTML='';$('quizSubmit').disabled=false;$('quizSubmit').hidden=false;
    $('quizStage').hidden=false;updateTimer();timer=setInterval(updateTimer,1000);
    $('quizStage').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function finish(){
    if(!current||finished)return;finished=true;clearInterval(timer);stopAudio();
    const answers=current.questions.map((_,i)=>{const checked=$('quizForm').querySelector('input[name="q'+i+'"]:checked');return checked?Number(checked.value):-1;});
    let correctCount=0;
    const details=current.questions.map((q,i)=>{
      const okay=answers[i]===q.correct;if(okay)correctCount++;
      return '<div class="quiz-review '+(okay?'right':'wrong')+'"><strong>'+(okay?'✓':'✕')+' '+safe(q.text)+'</strong><p>Sizning javobingiz: '+(answers[i]<0?'Javob belgilanmagan':safe(q.options[answers[i]]))+'</p><p>To‘g‘ri javob: <b>'+safe(q.options[q.correct])+'</b></p>'+(q.explanation?'<small>'+safe(q.explanation)+'</small>':'')+'</div>';
    }).join('');
    const score=Math.round(correctCount/current.questions.length*100);
    const message=score>=80?'Ajoyib natija! 🌟':score>=50?'Yaxshi! Yana mashq qiling. 💪':'Mashqni davom ettiring, albatta uddalaysiz! 📚';
    $('quizResult').innerHTML='<div class="score-head"><div><span>NATIJANGIZ</span><strong>'+score+'%</strong></div><p>'+message+'<br>'+correctCount+' / '+current.questions.length+' ta to‘g‘ri javob.</p></div><div class="quiz-reviews">'+details+'</div>'+(current.listeningText?'<details class="transcript"><summary>🎧 Listening transcriptini ko‘rish</summary><p>'+safe(current.listeningText)+'</p></details>':'')+'<button class="test-start retry" type="button" id="quizRetry">↻ Qayta ishlash</button>';
    $('quizResult').hidden=false;$('quizSubmit').hidden=true;$('quizQuestions').querySelectorAll('input').forEach(x=>x.disabled=true);
    $('quizResult').scrollIntoView({behavior:'smooth',block:'start'});
    try{localStorage.setItem('za-test-result-'+current.id,JSON.stringify({score,date:new Date().toISOString()}));}catch{}
  }
  $('testGrid').addEventListener('click',e=>{const button=e.target.closest('[data-test]');if(button)openTest(button.dataset.test);});
  filterIds.forEach(id=>$(id).addEventListener('change',render));
  $('quizForm').addEventListener('submit',e=>{e.preventDefault();finish();});
  $('quizResult').addEventListener('click',e=>{if(e.target.closest('#quizRetry'))openTest(current.id);});
  $('quizClose').addEventListener('click',()=>{stopAudio();clearInterval(timer);current=null;$('quizStage').hidden=true;$('tests').scrollIntoView({behavior:'smooth'});});
  $('quizMaterial').addEventListener('click',e=>{
    if(!e.target.closest('#voicePlay')||!current)return;
    if(!('speechSynthesis' in window)){$('voiceNotice').textContent='Bu brauzerda ovoz chiqarish mavjud emas.';return;}
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(current.listeningText);
    utterance.lang='en-US';utterance.rate=.88;utterance.pitch=1;
    utterance.onerror=()=>$('voiceNotice').textContent='Ovoz ishga tushmadi. Audio sozlamalarini tekshiring.';
    $('voiceNotice').textContent='🔊 Tinglanmoqda...';
    window.speechSynthesis.speak(utterance);
  });
  fetch('/practice.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Test serveri ishlamayapti');return r.json();}).then(data=>{
    if(!Array.isArray(data))throw Error('Test ma’lumotlari noto‘g‘ri');
    all=data;render();
  }).catch(()=>$('testCount').textContent='Testlar vaqtincha yuklanmadi. Sahifani yangilab ko‘ring.');
})();
