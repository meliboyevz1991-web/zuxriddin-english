(() => {
'use strict';

/* ---------- Ma'lumotlar va xotira ---------- */
const LESSONS = window.ZA_LESSONS;
const VIDEOS = window.ZA_VIDEOS || [];
const $ = id => document.getElementById(id);
const main = $('main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let progress = read('zea-student-progress', {});
let last = read('zea-student-last', '');
let watched = read('zea-student-videos', {});
let lastVideo = read('zea-student-last-video', '');
let age = read('zea-student-age', 'all');
let timer = null;
let shownPage = null;

const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_NAMES = ['Noldan', 'Boshlang‘ich', 'Elementar', 'O‘rta', 'O‘rtadan yuqori', 'Yuqori', 'Mukammal'];
const AGES = [['all', 'Barcha yosh'], ['k', '6–11 yosh'], ['t', '12–17 yosh'], ['a', '18+ yosh']];

const SKILLS = {
  grammar: ['Grammar', 'Grammatika', 'Qoidalar va zamonlar, “to be” dan inversiyagacha.'],
  vocabulary: ['Vocabulary', 'So‘z boyligi', 'Alifbo va ranglardan akademik so‘zlargacha.'],
  listening: ['Listening', 'Tinglab tushunish', 'Qo‘shiq va ertaklardan podcast va testlargacha.'],
  reading: ['Reading', 'O‘qib tushunish', 'Matnlar va mashqlar tayyorlanmoqda.'],
  speaking: ['Speaking', 'Gapirish', 'Salomlashishdan ravon nutq va imtihongacha.'],
  writing: ['Writing', 'Yozish', 'Harf yozishdan insho va rasmiy xatgacha.']
};

/* ---------- Ikonkalar ---------- */
const PATHS = {
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  general: '<path d="M12 6c-2-1.6-4.7-2-8-2v14c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V4c-3.3 0-6 .4-8 2zM12 6v14"/>',
  ielts: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c1.5 1.7 3.5 2.5 6 2.5s4.5-.8 6-2.5v-4.5M22 9v6"/>',
  multilevel: '<path d="M4 20v-5h4v5M10 20V10h4v10M16 20V4h4v16M2 20h20"/>',
  listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>',
  textbooks: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6"/>',
  tests: '<path d="M9 4h6v3H9zM9 5H5v16h14V5h-4M8.5 14l2.5 2.5 4.5-5"/>',
  progress: '<path d="M4 4v16h16M7 15l4-4 3 3 6-7"/>',
  grammar: '<path d="M4 6h16M4 12h10M4 18h7M15 17l2 2 4-5"/>',
  vocabulary: '<path d="M3 18 8 6l5 12M4.8 14h6.4M21 12v6M21 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>',
  reading: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
  speaking: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  writing: '<path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6"/>',
  file: '<path d="M6 3h9l4 4v14H6zM15 3v4h4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  sun: '<path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n] || PATHS.file}</svg>`;

/* ---------- Umumiy bloklar ---------- */
const NAV = [['home', 'Bosh sahifa'], ['general', 'General English'], ['ielts', 'IELTS'], ['multilevel', 'Multilevel'], ['listening', 'Listening Library'], ['textbooks', 'Smart Textbook'], ['tests', 'Interactive Tests'], ['progress', 'Natijalarim']];
const route = () => { try { return decodeURIComponent(location.hash.slice(1) || 'home').split('/'); } catch { return ['home']; } };
const isDone = l => progress[l.id]?.score >= 80;
const doneLessons = () => LESSONS.filter(isDone).length;
const doneVideos = () => VIDEOS.filter(v => watched[v.id]).length;
const percent = (n, total) => total ? Math.round(n / total * 100) : 0;
const fitsAge = v => age === 'all' || v.a.includes(age);
const videosOf = skill => VIDEOS.filter(v => v.s === skill);

const card = (url, title, desc, tag, ico) => {
  const external = /^https?:/.test(url);
  return `<a class="course-card" href="${esc(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="card-ico">${icon(ico)}</span><span class="card-text"><h3>${esc(title)}</h3><p>${esc(desc)}</p><span class="tag-student">${esc(tag)}${external ? ' · tashqi sayt' : ''}</span></span></a>`;
};
const grid = cards => `<div class="grid-student">${cards.join('')}</div>`;
const head = (title, sub, back = '', extra = '') => `${back ? `<a class="backlink" href="${back}">← Orqaga</a>` : ''}<div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${extra}</div>`;
const meter = value => `<div class="meter"><i style="width:${value}%"></i></div>`;
const stats = () => `<div class="stat-grid"><div class="stat"><strong>${doneVideos()}<em> / ${VIDEOS.length}</em></strong><small>Ko‘rilgan videodars</small></div><div class="stat"><strong>${doneLessons()}<em> / ${LESSONS.length}</em></strong><small>Bajarilgan matnli dars</small></div><div class="stat"><strong>${doneLessons() * 10 + doneVideos() * 5}</strong><small>XP ball</small></div></div>`;
const list = ls => `<div class="lesson-list">${ls.map((l, i) => `<a class="lesson-row" href="#lesson/${l.id}"><span class="lesson-num${isDone(l) ? ' done' : ''}">${isDone(l) ? icon('check') : i + 1}</span><span class="grow"><b>${esc(l.title)}</b><small>${esc(l.uz)} · ${l.q.length} savol</small></span><span class="row-go">Ochish</span></a>`).join('') || '<p class="note">Bu bo‘lim uchun materiallar hali tayyorlanmagan.</p>'}</div>`;

/* ---------- General English: ko'nikmalar va videodarslar ---------- */
const skillCard = key => {
  const [name, uz, desc] = SKILLS[key];
  const vs = videosOf(key).filter(fitsAge), seen = vs.filter(v => watched[v.id]).length;
  return `<a class="skill-card" href="#general/${key}"><span class="card-ico">${icon(key)}</span><h3>${name}</h3><b>${uz}</b><p>${desc}</p>${vs.length ? `<div class="skill-foot"><span>${vs.length} videodars</span><span>${seen} ko‘rildi</span></div>${meter(percent(seen, vs.length))}` : '<div class="skill-foot"><span>Tez orada</span></div>'}</a>`;
};
const skillGrid = () => `<div class="skill-grid">${Object.keys(SKILLS).map(skillCard).join('')}</div>`;
const ageFilter = () => `<div class="filter" role="group" aria-label="Yosh bo‘yicha saralash"><span class="filter-name">Yosh</span>${AGES.map(([id, name]) => `<button type="button" class="chip" data-age="${id}" aria-pressed="${age === id}">${name}</button>`).join('')}</div>`;
const thumb = v => `<span class="thumb"><img src="https://i.ytimg.com/vi/${v.v}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><span class="thumb-play">${icon('play')}</span><span class="thumb-time">${esc(v.d)}</span></span>`;
const videoCard = (v, n) => `<a class="video-card${watched[v.id] ? ' seen' : ''}" href="#video/${v.id}">${thumb(v)}<span class="video-text"><span class="video-no">${watched[v.id] ? `${icon('check')} Ko‘rildi` : `${n}-dars`}${v.v2 ? '<i>O‘zbekcha ham bor</i>' : ''}</span><b>${esc(v.t)}</b><small>${esc(v.uz)}</small></span></a>`;

function skillPage(key, level) {
  const [name, uz] = SKILLS[key];
  if (key === 'reading') {
    return head(name, uz, '#general') + `<div class="empty-panel"><span class="card-ico">${icon('reading')}</span><h2>Bu bo‘lim tayyorlanmoqda</h2><p>Hozircha boshqa ko‘nikmalar bilan shug‘ullanib turing.</p><a class="action" href="#general/grammar">Grammar bo‘limiga o‘tish</a></div>`;
  }
  const all = videosOf(key), byAge = all.filter(fitsAge);
  const seen = all.filter(v => watched[v.id]).length;
  const next = byAge.find(v => !watched[v.id] && (!level || v.l === level)) || byAge.find(v => !watched[v.id]);
  const texts = LESSONS.filter(l => l.skill === key);
  const chips = `<div class="filter" role="group" aria-label="Daraja bo‘yicha saralash"><span class="filter-name">Daraja</span><a class="chip" href="#general/${key}"${level ? '' : ' aria-current="true"'}>Hammasi</a>${LEVELS.map(l => `<a class="chip" href="#general/${key}/${l}"${level === l ? ' aria-current="true"' : ''}>${l}</a>`).join('')}</div>`;
  const groups = LEVELS.filter(l => !level || l === level).map(l => {
    const vs = byAge.filter(v => v.l === l), ts = texts.filter(t => t.level === l);
    if (!vs.length && !ts.length) return '';
    return `<section class="level-group"><div class="level-head"><span class="level-badge">${l}</span><h2>${LEVEL_NAMES[LEVELS.indexOf(l)]}</h2>${vs.length ? `<span class="level-count">${vs.filter(v => watched[v.id]).length} / ${vs.length} video</span>` : ''}</div>${vs.length ? `<div class="video-grid">${vs.map(v => videoCard(v, all.indexOf(v) + 1)).join('')}</div>` : ''}${ts.length ? `<h3 class="sub-title">Matnli dars va mini-testlar</h3>${list(ts)}` : ''}</section>`;
  }).join('');
  return head(name, `${uz}. Mavzular osondan murakkabga qarab joylashgan.`, '#general', next ? `<a class="action" href="#video/${next.id}">${icon('play')} ${seen ? 'Davom ettirish' : 'Birinchi darsni boshlash'}</a>` : '')
    + `<div class="path-bar"><div class="path-progress"><span><b>${seen}</b> / ${all.length} videodars ko‘rildi</span>${meter(percent(seen, all.length))}</div>${ageFilter()}${chips}</div>`
    + (groups || '<p class="note">Tanlangan yosh va daraja uchun video yo‘q. Boshqa daraja yoki “Barcha yosh”ni tanlang.</p>');
}

function videoPage(v) {
  const all = videosOf(v.s);
  let queue = all.filter(fitsAge);
  if (!queue.includes(v)) queue = all;
  const i = queue.indexOf(v), prev = queue[i - 1], next = queue[i + 1];
  const ages = AGES.slice(1).filter(([id]) => v.a.includes(id)).map(a => a[1]);
  return `<a class="backlink" href="#general/${v.s}/${v.l}">← ${SKILLS[v.s][0]} · ${v.l}</a>
  <div class="watch"><div class="watch-main">
    <div class="player"><iframe id="player" title="${esc(v.t)}" src="${embed(v.v)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    ${v.v2 ? `<div class="filter lang" role="group" aria-label="Tushuntirish tili"><button type="button" class="chip" data-video="${v.v}" data-channel="${esc(v.c)}" aria-pressed="true">Inglizcha · ${esc(v.d)}</button><button type="button" class="chip" data-video="${v.v2}" data-channel="${esc(v.c2)}" aria-pressed="false">O‘zbekcha tushuntirish · ${esc(v.d2)}</button></div>` : ''}
    <div class="watch-head"><div><h1>${esc(v.t)}</h1><p>${esc(v.uz)}</p></div><button type="button" class="action${watched[v.id] ? ' done' : ''}" id="markSeen" aria-pressed="${!!watched[v.id]}">${seenLabel(v)}</button></div>
    <div class="watch-tags"><span class="level-badge">${v.l}</span>${ages.map(a => `<span class="tag-student">${a}</span>`).join('')}</div>
    <div class="watch-nav">${prev ? `<a class="action secondary" href="#video/${prev.id}">← Oldingi dars</a>` : '<span></span>'}${next ? `<a class="action secondary" href="#video/${next.id}">Keyingi dars →</a>` : `<a class="action secondary" href="#general/${v.s}">Bo‘limga qaytish</a>`}</div>
    <p class="muted small">Video muallifi: <span id="channel">${esc(v.c)}</span> (YouTube). Video ochilmasa, <a id="ytLink" href="https://www.youtube.com/watch?v=${v.v}" target="_blank" rel="noopener noreferrer">YouTube’da ko‘ring</a>.</p>
  </div>
  <aside class="queue" aria-label="Darslar ro‘yxati"><h2>${SKILLS[v.s][0]} <small>${i + 1} / ${queue.length}</small></h2><div class="queue-list" id="queue">${queue.map((q, n) => `<a href="#video/${q.id}"${q === v ? ' aria-current="true"' : ''}><span class="lesson-num${watched[q.id] ? ' done' : ''}">${watched[q.id] ? icon('check') : n + 1}</span><span class="grow"><b>${esc(q.t)}</b><small>${q.l} · ${esc(q.d)}</small></span></a>`).join('')}</div></aside></div>`;
}
const embed = id => `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`;
const seenLabel = v => watched[v.id] ? `${icon('check')} Ko‘rildi` : 'Ko‘rdim deb belgilash';

function bindVideo(v) {
  $('markSeen').onclick = () => {
    if (watched[v.id]) delete watched[v.id]; else watched[v.id] = new Date().toISOString();
    save('zea-student-videos', watched);
    const b = $('markSeen');
    b.innerHTML = seenLabel(v);
    b.classList.toggle('done', !!watched[v.id]);
    b.setAttribute('aria-pressed', String(!!watched[v.id]));
    const num = $('queue').querySelector('[aria-current] .lesson-num');
    num.classList.toggle('done', !!watched[v.id]);
    num.innerHTML = watched[v.id] ? icon('check') : [...$('queue').children].indexOf(num.parentElement) + 1;
    updateSide();
  };
  main.querySelectorAll('[data-video]').forEach(b => b.onclick = () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    main.querySelectorAll('[data-video]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('player').src = embed(b.dataset.video);
    $('channel').textContent = b.dataset.channel;
    $('ytLink').href = 'https://www.youtube.com/watch?v=' + b.dataset.video;
  });
  const cur = $('queue').querySelector('[aria-current]');
  $('queue').scrollTop = cur.offsetTop - $('queue').offsetTop - 60;
}

/* ---------- Boshqa bo'limlar ---------- */
const BOOKS = [['Primary Grade 1', '/primary-grade1/'], ['Primary Grade 2', '/primary-grade2/'], ['Primary Grade 3', '/primary-grade3/'], ['Primary Grade 4', '/primary-grade4/'], ['Primary Grade 5', '/primary-grade5/'], ['Smart Textbook 5', '/smart-textbook-grade5/'], ['Smart Textbook 6', '/smart-textbook-grade6/'], ['Smart Textbook 7', '/smart-textbook-grade7/'], ['Smart Textbook 9', '/smart-textbook-grade9/'], ['Smart Textbook 10', '/smart-textbook-grade10/'], ['Smart Textbook 11', '/smart-textbook-grade11/'], ['Smart Audio Textbook', '/smart-audio-textbook/'], ['Smart Club', '/smart-club/'], ['Smart Club 5–6', '/smart-club-56/']];
const CAMBRIDGE = [['A1', 'Beginner Listening', ''], ['A2', 'KET · A2 Key', 'key'], ['B1', 'PET · B1 Preliminary', 'preliminary'], ['B2', 'FCE · B2 First', 'first'], ['C1', 'CAE · C1 Advanced', 'advanced']];
const LISTENING_LINKS = {A2: 'https://englishpracticetest.net/practice-ket-a2-listening-tests-with-answers-and-audioscripts/', B1: 'https://englishpracticetest.net/practice-pet-b1-listening-tests-with-answers-and-audioscripts/', B2: 'https://engexam.info/fce-listening-practice-tests/', C1: 'https://engexam.info/cae-listening-practice-tests/'};

function homePage() {
  const video = VIDEOS.find(v => v.id === lastVideo);
  const lesson = LESSONS.find(l => l.id === last);
  const resume = video ? ['#video/' + video.id, video.t] : lesson ? ['#lesson/' + lesson.id, lesson.title] : null;
  return `<section class="hero-student"><div><h1>Ingliz tilini noldan, o‘z tezligingizda o‘rganing</h1><p>${VIDEOS.length} ta videodars osondan murakkabga qarab tartiblangan. Yoshingiz va darajangizni tanlab boshlang.</p><div class="actions"><a class="action gold" href="${resume ? resume[0] : '#general'}">${icon('play')} ${resume ? 'Davom ettirish: ' + esc(resume[1]) : 'O‘rganishni boshlash'}</a><a class="action ghost" href="#tests">Darajamni sinash</a></div></div></section>${stats()}
  <h2 class="section-title">General English</h2>${skillGrid()}
  <h2 class="section-title">Imtihon va qo‘shimcha materiallar</h2>${grid([card('#ielts', 'IELTS', 'Foundation, Reading, Writing, Listening va Speaking.', 'Imtihon', 'ielts'), card('#multilevel', 'Multilevel', 'Milliy sertifikatga mustaqil tayyorlanish.', 'B1–C1', 'multilevel'), card('#listening', 'Listening Library', 'Beginner, KET, PET, FCE va CAE.', 'A1–C1', 'listening'), card('#textbooks', 'Smart Textbook', 'Interaktiv maktab darsliklari.', '14 bo‘lim', 'textbooks'), card('#tests', 'Interactive Tests', 'Mustaqil testlar va javoblar tahlili.', '31 to‘plam', 'tests')])}`;
}

function examPage(is) {
  return head(is ? 'IELTS' : 'Multilevel', is ? 'Foundation bosqichidan imtihon tayyorgarligigacha' : 'Milliy sertifikat uchun mustaqil tayyorgarlik', '#home')
    + '<p class="note">Ingliz tilini umuman bilmasangiz, avval <a href="#general/grammar/A0">General English A0</a> dan boshlang. Natijalar rasmiy imtihon ballari emas.</p><h2 class="section-title">Boshlang‘ich darslar</h2>'
    + list(LESSONS.filter(l => l.skill === (is ? 'ielts' : 'multi')))
    + '<h2 class="section-title">Qo‘shimcha materiallar</h2>'
    + grid(is
      ? [card('/mindset2-reading/', 'Reading practice', 'Arxivdagi Mindset 2 mashqlari.', 'Reading', 'reading'), card('/books/ielts-reading-starter.pdf', 'Reading Starter', 'PDF qo‘llanma.', 'PDF', 'file'), card('/books/ielts-writing-task2.pdf', 'Writing Task 2', 'PDF qo‘llanma.', 'PDF', 'file')]
      : [card('/writing/multilevel.html', 'Writing', 'Arxivdagi yozma mashqlar.', 'Mashq', 'writing'), card('/speaking/multilevel.html', 'Speaking', 'Arxivdagi gapirish mashqlari.', 'Mashq', 'speaking'), card('/books/cefr-b1-practice.pdf', 'CEFR B1', 'PDF mashqlar.', 'PDF', 'file'), card('/books/cefr-a2-practice.pdf', 'CEFR A2', 'PDF mashqlar.', 'PDF', 'file')]);
}

function listeningPage(level) {
  if (!level) return head('Listening Library', 'Tinglash darajasini tanlang. Cambridge imtihonlari shu bo‘lim ichida.', '#home') + grid(CAMBRIDGE.map(([l, t]) => card(LISTENING_LINKS[l] || '#listening/' + l, t, LISTENING_LINKS[l] ? 'Audio, testlar va javoblar.' : 'Qisqa original audio mashqlari va imtihon materiallari.', l, 'listening')));
  const v = CAMBRIDGE.find(x => x[0] === level), link = LISTENING_LINKS[level];
  return head(v?.[1] || 'Listening', 'Savollarni o‘qing, tinglang, keyin javoblarni tekshiring.', '#listening')
    + (link ? `<div class="panel-student"><h2>${esc(v?.[1] || 'Listening')} practice</h2><p>Audio, savollar va javoblar tashqi saytda ochiladi.</p><a class="action" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Listening testlari ↗</a></div>` : '')
    + list(LESSONS.filter(l => l.skill === 'listening' && l.level === level))
    + (v?.[2] ? `<h2 class="section-title">Cambridge rasmiy tayyorlov</h2><div class="panel-student"><p>Rasmiy namunaviy testlar va audiolar manbasi. Materiallar Cambridge saytida ochiladi.</p><a class="action" href="https://www.cambridgeenglish.org/exams-and-tests/qualifications/${v[2]}/preparation/" target="_blank" rel="noopener noreferrer">Rasmiy materiallar ↗</a></div>` : '');
}

function lessonPage(l) {
  const back = l.skill === 'listening' ? '#listening/' + l.level : l.skill === 'ielts' ? '#ielts' : l.skill === 'multi' ? '#multilevel' : `#general/${l.skill}/${l.level}`;
  const group = LESSONS.filter(x => x.skill === l.skill && (['ielts', 'multi'].includes(l.skill) || x.level === l.level));
  const next = group[group.indexOf(l) + 1];
  return head(l.title, l.uz, back) + `<div class="lesson-body"><div class="panel-student"><h2>Tushuntirish</h2><p>${esc(l.note).replace(/\n/g, '<br>')}</p>
  ${l.reading ? `<div class="example"><b>Reading</b><p>${esc(l.reading)}</p></div>` : ''}
  ${l.audio ? `<div class="example"><b>Listening</b><p>Matnni brauzer ovozi orqali tinglang.</p><div class="actions"><button type="button" class="action" data-voice="${esc(l.audio)}">${icon('play')} Tinglash</button><button type="button" class="action secondary" id="stopAudio">To‘xtatish</button></div><details><summary>Transcript</summary><p>${esc(l.audio)}</p></details></div>` : ''}
  ${l.writing ? `<div class="example"><b>Writing</b><p>${esc(l.writing)}</p><textarea id="writing" rows="7" aria-label="Javobingiz" placeholder="Write your answer…"></textarea><small id="wordCount">0 words</small><details><summary>Namunaviy javob</summary><p>${esc(l.model)}</p></details></div>` : ''}
  ${l.speaking ? `<div class="example"><b>Speaking</b><p>${esc(l.speaking)}</p><button type="button" class="action" id="speakTimer">60 soniyalik taymer</button> <span id="timerOut">60</span><details><summary>Namunaviy javob</summary><p>${esc(l.model)}</p></details></div>` : ''}
  <h2>Mini test</h2><form id="lessonQuiz">${l.q.map((q, i) => `<fieldset class="question"><legend>${i + 1}. ${esc(q[0])}</legend>${q[1].map((o, j) => `<label><input required type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}<button class="action" type="submit">Javoblarni tekshirish</button></form><div id="quizFeedback" aria-live="polite"></div>
  <a class="action secondary next-lesson" href="${next ? '#lesson/' + next.id : back}">${next ? 'Keyingi dars →' : 'Kursga qaytish →'}</a></div>
  <aside class="panel-student"><h3>So‘zlar va talaffuz</h3>${l.words.length ? l.words.map(w => `<div class="word-row"><div><b>${esc(w[0])}</b><small>${esc(w[1])}</small></div><button type="button" class="icon-button" aria-label="${esc(w[0])} talaffuzi" data-voice="${esc(w[0])}">${icon('sound')}</button></div>`).join('') : '<p class="muted">Savollardagi yangi so‘zlarga e’tibor bering.</p>'}<p id="voiceStatus" aria-live="polite" class="muted"></p></aside></div>`;
}

function bindLesson(l) {
  $('lessonQuiz').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    let n = 0;
    const review = l.q.map((q, i) => {
      const ok = Number(f.get('q' + i)) === q[2];
      n += ok;
      return `<div class="feedback ${ok ? '' : 'bad'}">${ok ? '✓' : '✕'} ${esc(q[0])}<br>To‘g‘ri javob: <b>${esc(q[1][q[2]])}</b></div>`;
    });
    const score = Math.round(n / l.q.length * 100);
    progress[l.id] = {score: Math.max(score, progress[l.id]?.score || 0), date: new Date().toISOString()};
    save('zea-student-progress', progress);
    updateSide();
    $('quizFeedback').innerHTML = `<h2>Natija: ${score}% (${n}/${l.q.length})</h2>${review.join('')}`;
  };
  if ($('writing')) {
    $('writing').value = read('zea-writing-' + l.id, '');
    const update = () => { $('wordCount').textContent = ($('writing').value.trim().match(/\S+/g) || []).length + ' words'; save('zea-writing-' + l.id, $('writing').value); };
    $('writing').oninput = update;
    update();
  }
  if ($('speakTimer')) $('speakTimer').onclick = () => {
    clearInterval(timer);
    let n = 60;
    $('timerOut').textContent = n;
    timer = setInterval(() => { $('timerOut').textContent = --n; if (n <= 0) clearInterval(timer); }, 1000);
  };
  if ($('stopAudio')) $('stopAudio').onclick = () => window.speechSynthesis?.cancel();
}

function progressPage() {
  const seen = VIDEOS.filter(v => watched[v.id]);
  return head('Natijalarim', 'Natijalar shu qurilma brauzerida saqlanadi.', '#home') + stats()
    + `<h2 class="section-title">Ko‘nikmalar bo‘yicha</h2><div class="panel-student">${Object.keys(SKILLS).filter(k => videosOf(k).length).map(k => { const vs = videosOf(k), n = vs.filter(v => watched[v.id]).length; return `<a class="skill-line" href="#general/${k}"><b>${SKILLS[k][0]}</b>${meter(percent(n, vs.length))}<span>${n} / ${vs.length}</span></a>`; }).join('')}</div>`
    + (seen.length ? `<h2 class="section-title">Ko‘rilgan videolar</h2><div class="video-grid">${seen.map(v => videoCard(v, 0)).join('')}</div>` : '')
    + `<h2 class="section-title">Ishlangan darslar</h2>${LESSONS.some(l => progress[l.id]) ? list(LESSONS.filter(l => progress[l.id])) : '<p class="note">Hali dars ishlanmagan.</p>'}<p class="note">Akkaunt va qurilmalararo sinxronlash hozircha yo‘q.</p>`;
}

/* ---------- Sahifani chizish ---------- */
function updateSide() {
  const n = doneLessons() + doneVideos();
  $('sideProgress').textContent = n;
  $('sideBar').style.width = percent(n, LESSONS.length + VIDEOS.length) + '%';
}

function render() {
  clearInterval(timer);
  if (window.speechSynthesis) speechSynthesis.cancel();
  let [r, a, b] = route();
  // Eski havolalar: #general/A1/grammar -> #general/grammar/A1
  if (r === 'general' && LEVELS.includes(a)) [a, b] = SKILLS[b] ? [b, a] : ['', ''];
  const lesson = r === 'lesson' && LESSONS.find(x => x.id === a);
  const video = r === 'video' && VIDEOS.find(x => x.id === a);
  const section = lesson ? lesson.skill : r === 'video' ? 'general' : r;
  const active = ['grammar', 'vocabulary'].includes(section) ? 'general' : section === 'multi' ? 'multilevel' : section;
  $('nav').innerHTML = NAV.map(([id, t]) => `<a href="#${id}"${active === id ? ' class="active" aria-current="page"' : ''}>${icon(id)}${t}</a>`).join('');
  $('crumb').textContent = NAV.find(x => x[0] === active)?.[1] || 'Dars';
  updateSide();
  closeMenu();

  let h = '';
  if (r === 'home') h = homePage();
  else if (r === 'general' && !a) h = head('General English', 'Ko‘nikmani tanlang. Har birida darslar noldan yuqori darajagacha tartiblangan.', '#home') + `<div class="path-bar">${ageFilter()}</div>` + skillGrid();
  else if (r === 'general' && SKILLS[a]) h = skillPage(a, LEVELS.includes(b) ? b : '');
  else if (video) { h = videoPage(video); lastVideo = video.id; save('zea-student-last-video', lastVideo); }
  else if (r === 'ielts' || r === 'multilevel') h = examPage(r === 'ielts');
  else if (r === 'listening') h = listeningPage(a);
  else if (r === 'textbooks') h = head('Smart Textbook', 'Interaktiv darsliklar. Ayrim audio va media tashqi manbaga bog‘liq.', '#home') + grid(BOOKS.map(([t, u]) => card(u, t, 'Interaktiv darslik va mashqlar.', 'Darslik', 'textbooks')));
  else if (r === 'tests') h = head('Interactive Tests', 'Filtrlar, taymer va javoblar tahlili.', '#home') + grid([card('/tests.html', 'Test kutubxonasi', 'Daraja va ko‘nikma bo‘yicha testlarni tanlang.', '31 to‘plam', 'tests')]);
  else if (r === 'progress') h = progressPage();
  else if (lesson) { h = lessonPage(lesson); last = lesson.id; save('zea-student-last', last); }

  main.innerHTML = h || head('Sahifa topilmadi', 'Asosiy sahifaga qayting.', '#home');
  if (video) bindVideo(video);
  if (lesson) bindLesson(lesson);
  // Faqat filtr o'zgarganda sahifa tepaga sakramasin
  const page = r === 'general' ? r + '/' + (a || '') : r + '/' + (a || '') + '/' + (b || '');
  if (page !== shownPage) window.scrollTo({top: 0, behavior: 'instant'});
  shownPage = page;
}

/* ---------- Menyu, mavzu, ovoz ---------- */
function closeMenu() { $('sidebar').classList.remove('open'); $('overlay').hidden = true; $('menu').setAttribute('aria-expanded', 'false'); }
$('menu').innerHTML = icon('menu');
$('menu').onclick = () => { const open = $('sidebar').classList.toggle('open'); $('overlay').hidden = !open; $('menu').setAttribute('aria-expanded', String(open)); };
$('overlay').onclick = closeMenu;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

function theme(t) { document.documentElement.dataset.theme = t; $('theme').innerHTML = icon(t === 'dark' ? 'sun' : 'moon'); save('zea-student-theme', t); }
theme(read('zea-student-theme', 'light'));
$('theme').onclick = () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

main.addEventListener('click', e => {
  const chip = e.target.closest('[data-age]');
  if (chip) { age = chip.dataset.age; save('zea-student-age', age); render(); main.querySelector(`[data-age="${age}"]`)?.focus({preventScroll: true}); return; }
  const b = e.target.closest('[data-voice]');
  if (!b) return;
  const s = $('voiceStatus');
  if (!window.speechSynthesis) { if (s) s.textContent = 'Brauzerda ovoz mavjud emas.'; return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(b.dataset.voice);
  u.lang = 'en-GB';
  u.rate = .85;
  const v = speechSynthesis.getVoices().find(x => x.localService && x.lang.startsWith('en'));
  if (v) u.voice = v;
  u.onerror = () => { if (s) s.textContent = 'Ovoz ishlamadi. Brauzer ovoz sozlamalarini tekshiring.'; };
  if (s) s.textContent = 'Tinglanmoqda…';
  u.onend = () => { if (s) s.textContent = ''; };
  speechSynthesis.speak(u);
});
window.addEventListener('hashchange', () => { if (location.hash === '#main') main.focus(); else render(); });
render();
})();
