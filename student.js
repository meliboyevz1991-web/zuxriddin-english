(() => {
'use strict';

/* ---------- Ma'lumotlar va xotira ---------- */
const LESSONS = window.ZA_LESSONS;
const VIDEOS = window.ZA_VIDEOS || [];
const QUIZZES = window.ZA_QUIZZES || {};
const WORDS = window.ZA_WORDS || {};
const READING = window.ZA_READING || [];
const WRITING = window.ZA_WRITING || {};
const GUIDES = window.ZA_GUIDES || [];
const SPEAKING = window.ZA_SPEAKING || {};
const MULTI = window.ZA_MULTI || {};
const $ = id => document.getElementById(id);
const main = $('main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
const SYNCED = ['zea-student-progress', 'zea-student-videos', 'zea-student-tests'];
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
// Dars natijasi o'zgarsa, uni serverga ham yuboramiz
const save = (k, v) => { store(k, v); if (SYNCED.includes(k)) later(); };

let progress = read('zea-student-progress', {});
let last = read('zea-student-last', '');
let watched = read('zea-student-videos', {});
let lastVideo = read('zea-student-last-video', '');
let tests = read('zea-student-tests', {});
// C2 darajasi olib tashlangan: eski natijalar C1 deb o‘qiladi
const fixPlacement = p => p && {...p, level: p.level === 'C2' ? 'C1' : p.level, study: p.study === 'C2' ? 'C1' : p.study};
let placement = fixPlacement(read('zea-student-placement', null));
let writings = read('zea-student-writings', {});
let drafts = read('zea-student-drafts', {});
let spoken = read('zea-student-spoken', {});
let closeSpeaker = null;
let timer = null;
let shownPage = null;

const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
const LEVEL_NAMES = ['Noldan', 'Boshlang‘ich', 'Elementar', 'O‘rta', 'O‘rtadan yuqori', 'Yuqori'];

const SKILLS = {
  grammar: ['Grammar', 'Grammatika', 'Qoidalar va zamonlar, “to be” dan inversiyagacha.'],
  vocabulary: ['Vocabulary', 'So‘z boyligi', 'Mavzular bo‘yicha so‘zlar, phrasal verb’lar va so‘z yasash.'],
  listening: ['Listening', 'Tinglab tushunish', 'Qo‘shiq va ertaklardan podcast va testlargacha.'],
  reading: ['Reading', 'O‘qib tushunish', 'Strategiyalar, matnlar va IELTS uslubidagi mashqlar.'],
  speaking: ['Speaking', 'Gapirish', 'Salomlashishdan ravon nutq va imtihongacha.'],
  writing: ['Writing', 'Yozish', 'Harf yozishdan insho va rasmiy xatgacha.']
};

/* ---------- Ikonkalar ---------- */
const PATHS = {
  lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  star: '<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2L6.4 20l1.3-6.2L3 9.500l6.300-.7z" fill="currentColor"/>',
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  general: '<path d="M12 6c-2-1.6-4.7-2-8-2v14c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V4c-3.3 0-6 .4-8 2zM12 6v14"/>',
  ielts: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c1.5 1.7 3.5 2.5 6 2.5s4.5-.8 6-2.5v-4.5M22 9v6"/>',
  multilevel: '<path d="M4 20v-5h4v5M10 20V10h4v10M16 20V4h4v16M2 20h20"/>',
  listening: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>',
  textbooks: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6"/>',
  tests: '<path d="M9 4h6v3H9zM9 5H5v16h14V5h-4M8.5 14l2.5 2.5 4.5-5"/>',
  help: '<path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9.5 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 16.800v.2"/>',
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
  olympiad: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.300 4.500 4 4.500M17 6h3.500c0 3-1.300 4.500-4 4.500M12 14v4M8 20h8M9.500 20c0-1.300.8-2 2.500-2s2.500.7 2.500 2"/>',
  sat: '<path d="M5 3h14v18H5zM8 7h8v3H8zM8 14h2M14 14h2M8 17.500h2M14 17.500h2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n] || PATHS.file}</svg>`;

/* ---------- Umumiy bloklar ---------- */
const NAV = [['home', 'Bosh sahifa'], ['general', 'General English'], ['ielts', 'IELTS'], ['multilevel', 'Multilevel'], ['olympiad', 'Olympiad & Competition'], ['sat', 'SAT Preparation'], ['listening', 'Listening Library'], ['textbooks', 'Smart Textbook'], ['tests', 'Interactive Tests'], ['progress', 'Natijalarim'], ['help', 'Qo‘llanma']];
const route = () => { try { return decodeURIComponent(location.hash.slice(1) || 'home').split('/'); } catch { return ['home']; } };
const isDone = l => progress[l.id]?.score >= 80;
// Matnli darslar (#text/...): grammatika va so'z darslari videodarsning o'z matni va testidan, qolganlari texts.js dan tuziladi
const TEXT_SRC = window.ZA_TEXTS || {};
const TEXTS = [...VIDEOS.filter(v => (window.ZA_GRAMMAR || {})[v.id] || WORDS[v.id]), ...Object.entries(TEXT_SRC).map(([id, x]) => { const [s, l, t, uz, uses, table, video, min] = x.split('\n')[0].split('|'); return {id, s, l, t, uz, uses, table, video, min: +min || 0, own: true}; })];
const textBest = x => tests[x.own ? 'ex-' + x.id : x.id];
const textDone = x => textBest(x) >= 70;
// Eski 2–3 savolli grammatika va so'z darslari ro'yxatda ko'rinmaydi, faqat bajarilganlari hisobda qoladi
const lessonsNow = () => LESSONS.filter(l => !['grammar', 'vocabulary'].includes(l.skill) || isDone(l));
const allLessons = () => lessonsNow().length + TEXTS.length;
const doneLessons = () => LESSONS.filter(isDone).length + TEXTS.filter(textDone).length;

const doneVideos = () => VIDEOS.filter(v => watched[v.id]).length;
const PASS = 70;
const TESTS = [...Object.keys(QUIZZES), ...Object.keys(WRITING), ...READING.map(r => r.id)];
const passedTests = () => TESTS.filter(id => tests[id] >= PASS).length;
// Reytingdagi ball ham shunday hisoblanadi (functions/api/top.js): birini o'zgartirsangiz, ikkinchisini ham o'zgartiring
const xp = () => Object.keys(watched).length * 5 + Object.entries(tests).reduce((n, [id, p]) => n + (p >= PASS ? id.startsWith('ex-') ? 10 : 15 : 0), 0) + Object.values(progress).filter(p => p.score >= 80).length * 10;
const percent = (n, total) => total ? Math.round(n / total * 100) : 0;
const videosOf = skill => VIDEOS.filter(v => v.s === skill);

const head = (title, sub, back = '', extra = '') => `${back ? `<a class="backlink" href="${back}">← Orqaga</a>` : ''}<div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>${extra}</div>`;
const meter = value => `<div class="meter"><i style="width:${value}%"></i></div>`;
const stats = () => `<div class="stat-grid"><div class="stat s1"><strong>${doneVideos()}<em> / ${VIDEOS.length}</em></strong><small>Ko‘rilgan videodars</small></div><div class="stat s2"><strong>${passedTests()}<em> / ${TESTS.length}</em></strong><small>Topshirilgan test</small></div><div class="stat s3"><strong>${doneLessons()}<em> / ${allLessons()}</em></strong><small>Bajarilgan matnli dars</small></div><div class="stat s4"><strong>${xp()}</strong><small>XP ball</small></div></div>`;
const list = ls => `<div class="lesson-list">${ls.map((l, i) => `<a class="lesson-row" href="#lesson/${l.id}"><span class="lesson-num${isDone(l) ? ' done' : ''}">${isDone(l) ? icon('check') : i + 1}</span><span class="grow"><b>${esc(l.title)}</b><small>${esc(l.uz)} · ${l.q.length} savol</small></span><span class="row-go">Ochish</span></a>`).join('') || '<p class="note">Bu bo‘lim uchun materiallar hali tayyorlanmagan.</p>'}</div>`;

/* ---------- General English: ko'nikmalar va videodarslar ---------- */
const ART = {
  olympiad: '<path d="M70 14h64v34a32 32 0 0 1-64 0z" fill="#ffd23f"/><path d="M70 22H48c0 22 8 32 26 33M134 22h22c0 22-8 32-26 33" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/><path d="M102 78v14" stroke="#fff" stroke-width="10"/><rect x="74" y="92" width="56" height="16" rx="7" fill="#fff"/><g class="bob"><path d="m102 22 6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#fff"/></g>',
  sat: '<rect x="30" y="16" width="96" height="92" rx="12" fill="#fff"/><g fill="none" stroke-width="6"><circle cx="50" cy="40" r="8" stroke="#0e7490"/><circle cx="50" cy="64" r="8" stroke="#0e7490" fill="#0e7490"/><circle cx="50" cy="88" r="8" stroke="#0e7490"/><path d="M70 40h40M70 64h32M70 88h40" stroke="#cfe5ee" stroke-linecap="round"/></g><g class="bob"><rect x="108" y="30" width="80" height="50" rx="14" fill="#ffd23f"/><text x="148" y="66" font-size="28" font-weight="700" text-anchor="middle" fill="#1f1550">SAT</text></g>',
  ielts: '<rect x="34" y="10" width="112" height="100" rx="12" fill="#fff"/><g stroke-width="9" stroke-linecap="round"><path d="M52 34h76M52 52h76M52 70h76M52 88h76" stroke="#dbe6fb"/><path d="M52 34h62" stroke="#17b3a5"/><path d="M52 52h70" stroke="#2f7df0"/><path d="M52 70h44" stroke="#2fb866"/><path d="M52 88h54" stroke="#f0772b"/></g><g class="bob"><circle cx="152" cy="78" r="29" fill="#ffd23f"/><text x="152" y="87" font-size="25" font-weight="700" text-anchor="middle" fill="#1f1550">7.5</text></g>',
  textbooks: '<rect x="36" y="84" width="118" height="24" rx="6" fill="#fff"/><path d="M36 96h100" stroke="#cfe9d9" stroke-width="5"/><rect x="48" y="58" width="104" height="24" rx="6" fill="#ff7ab8"/><path d="M64 70h44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="40" y="32" width="100" height="24" rx="6" fill="#5ce1e6"/><path d="M56 44h52" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g class="bob"><path d="m112 2 44 14-44 14-44-14z" fill="#ffd23f"/><path d="M156 16v20" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><circle cx="156" cy="40" r="5" fill="#ffd23f"/></g>',
  tests: '<rect x="48" y="14" width="88" height="98" rx="12" fill="#fff"/><rect x="72" y="6" width="40" height="18" rx="7" fill="#1f1550"/><g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="m60 42 6 6 11-12M60 66l6 6 11-12M60 90l6 6 11-12" stroke="#0a8f4f"/><path d="M88 43h34M88 67h34M88 91h24" stroke="#f3c9d1"/></g><g class="bob"><circle cx="150" cy="78" r="26" fill="#ffd23f"/><path d="M150 64v15l10 7" fill="none" stroke="#1f1550" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>',
  progress: '<rect x="28" y="70" width="30" height="40" rx="8" fill="#5ce1e6"/><rect x="66" y="50" width="30" height="60" rx="8" fill="#ff7ab8"/><rect x="104" y="28" width="30" height="82" rx="8" fill="#fff"/><g class="bob"><path d="m160 30 9 18 20 3-15 14 4 20-18-10-18 10 4-20-15-14 20-3z" fill="#ffd23f"/></g>',
  grammar: '<g class="bob"><rect x="18" y="62" width="58" height="40" rx="9" fill="#ffd23f"/><rect x="80" y="62" width="44" height="40" rx="9" fill="#ff7ab8"/><rect x="128" y="62" width="58" height="40" rx="9" fill="#4be3c4"/><g fill="#1f1550" font-size="21" font-weight="700" text-anchor="middle"><text x="47" y="89">She</text><text x="102" y="89">is</text><text x="157" y="89">fun</text></g></g><rect x="62" y="18" width="78" height="34" rx="9" fill="#fff" transform="rotate(-7 101 35)"/><path d="m84 36 9 8 19-19" fill="none" stroke="#6d35ea" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  vocabulary: '<g transform="rotate(-12 58 62)"><rect x="28" y="28" width="58" height="72" rx="12" fill="#fff"/><text x="57" y="80" font-size="42" font-weight="700" text-anchor="middle" fill="#e0208a">A</text></g><g class="bob"><rect x="74" y="18" width="58" height="76" rx="12" fill="#ffd23f"/><text x="103" y="72" font-size="42" font-weight="700" text-anchor="middle" fill="#1f1550">B</text></g><g transform="rotate(11 150 64)"><rect x="121" y="30" width="58" height="72" rx="12" fill="#5ce1e6"/><text x="150" y="82" font-size="42" font-weight="700" text-anchor="middle" fill="#1f1550">C</text></g>',
  listening: '<path d="M62 74V62a40 40 0 0 1 80 0v12" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><rect x="48" y="62" width="27" height="42" rx="12" fill="#ffd23f"/><rect x="129" y="62" width="27" height="42" rx="12" fill="#ffd23f"/><g class="bob" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M88 78v10M102 66v34M116 74v18M22 70v18M34 60v36M170 60v36M182 70v18"/></g>',
  reading: '<path d="M102 40C84 26 58 24 30 28v64c28-4 54-2 72 12 18-14 44-16 72-12V28c-28-4-54-2-72 12z" fill="#fff"/><path d="M102 40v64M46 46c14-1 26 1 38 6M46 62c14-1 26 1 38 6M158 46c-14-1-26 1-38 6M158 62c-14-1-26 1-38 6" stroke="#0b63d8" stroke-width="5" fill="none" stroke-linecap="round"/><g class="bob" fill="#ffd23f"><path d="m102 2 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/></g>',
  speaking: '<g class="bob"><path d="M32 18h74a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14H58L40 88V72h-8a14 14 0 0 1-14-14V32a14 14 0 0 1 14-14z" fill="#fff"/><text x="69" y="54" font-size="27" font-weight="700" text-anchor="middle" fill="#c23a00">Hello!</text></g><path d="M112 58h60a13 13 0 0 1 13 13v16a13 13 0 0 1-13 13h-4v13l-16-13h-40a13 13 0 0 1-13-13V71a13 13 0 0 1 13-13z" fill="#ffd23f"/><text x="142" y="87" font-size="21" font-weight="700" text-anchor="middle" fill="#1f1550">Salom!</text>',
  writing: '<rect x="28" y="22" width="104" height="82" rx="12" fill="#fff"/><path d="M44 46h52M44 64q8-9 16 0t16 0 16 0 16 0M44 84h34" stroke="#0a8f4f" stroke-width="6" fill="none" stroke-linecap="round"/><g class="bob"><path d="m112 78 44-58 20 15-44 58-24 9z" fill="#ffd23f"/><path d="m156 20 9-12a6 6 0 0 1 8-1l12 9a6 6 0 0 1 1 8l-10 11z" fill="#ff7ab8"/><path d="m108 102 4-24 20 15z" fill="#1f1550"/></g>'
};
const art = key => `<svg class="art" viewBox="0 0 204 118" aria-hidden="true">${ART[key]}</svg>`;
// Alohida sahifadagi test to'plamlari: ro'yxat packs.js da
const PACKS = window.ZA_PACKS || {}, PACK_VIDEOS = window.ZA_PACK_VIDEOS || {}, DEST = window.ZA_DESTINATION || [];
const didOf = id => Object.keys(tests).filter(k => k.startsWith(id + '-')).length;
const packRow = ([href, title, sub, key, no]) => {
  const ok = key in tests, out = /^https?:/.test(href);
  return `<a class="lesson-row" href="${esc(href)}"${out || /\.pdf$/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="lesson-num${ok ? ' done' : ''}">${ok ? icon('check') : no}</span><span class="grow"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="row-go">${ok ? tests[key] + '%' : out ? '↗' : 'Ochish'}</span></a>`;
};
const packGrid = rows => `<div class="lesson-list pack-grid">${rows.map(packRow).join('')}</div>`;
const pack = (id, sub = '') => packGrid(PACKS[id].t.map((t, i) => [`${PACKS[id].u}${i + 1}.html`, t, PACKS[id].p?.[i] || sub, `${id}-${i + 1}`, i + 1]));
const packBox = (title, sub, html, open = false) => `<details class="pack-box"${open ? ' open' : ''}><summary><b>${title}</b><span>${sub}</span></summary>${html}</details>`;
const packVideos = k => PACK_VIDEOS[k] ? packBox('Qo‘shimcha YouTube darslari', `${PACK_VIDEOS[k].length} ta video`, packGrid(PACK_VIDEOS[k].map(([v, t, c], i) => ['https://www.youtube.com/watch?v=' + v, t, c, '', i + 1]))) : '';
// Tartib hamma bo'limda bir xil: avval matnli darslar, keyin testlar, eng pastda videolar. Bu tugma videolarga tushiradi.
const toVideos = `<button type="button" class="action secondary" data-jump="videos">${icon('play')} Videodarslar</button>`;
// Bo'lim banneri va kartochkasi: hamma sahifada bir xil uslub.
const hero = (key, title, sub, extra = '', pic = art(key)) => `<section class="ml-hero h-${key}"><div class="ml-copy"><h1>${esc(title)}</h1><p>${esc(sub)}</p>${extra}</div>${pic}</section>`;
const tile = ({href, k, pic, title, uz = '', p = '', left = '', right = '', pct = null}) => {
  const external = /^https?:/.test(href);
  return `<a class="ml-tile ${k}" href="${esc(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}><span class="ml-art">${pic}</span><span class="ml-text"><h3>${esc(title)}${uz ? ` <small>${esc(uz)}</small>` : ''}</h3>${p ? `<p>${esc(p)}</p>` : ''}${left ? `<span class="skill-foot"><span>${left}</span><span>${right}</span></span>` : ''}${pct === null ? '' : meter(pct)}</span></a>`;
};
const tiles = (list, cls = '') => `<div class="ml-tiles ${cls}">${list.map(tile).join('')}</div>`;
const cover = text => `<b class="cover">${esc(text)}</b>`;
const skillTile = (key, level = '') => {
  const [title, uz, p] = SKILLS[key], end = {href: `#general/${key}${level ? '/' + level : ''}`, k: 'k-' + key, pic: art(key), title, uz, p};
  const rs = key === 'reading' ? READING.filter(r => !level || r.l === level) : [], ok = rs.filter(readDone).length;
  const vs = videosOf(key).filter(v => !level || v.l === level), seen = vs.filter(v => watched[v.id]).length;
  if (vs.length) return {...end, left: `${vs.length} videodars`, right: seen ? `${seen} ko‘rildi` : '', pct: percent(seen, vs.length)};
  if (rs.length) return {...end, left: `${rs.length} dars`, right: ok ? `${ok} bajarildi` : '', pct: percent(ok, rs.length)};
  return {...end, left: `Bu darajada ${key === 'reading' ? 'dars' : 'video'} yo‘q`};
};
const skillGrid = level => tiles(Object.keys(SKILLS).map(k => skillTile(k, level)), 'three');
const levelChips = (base, level, levels = LEVELS) => `<div class="filter" role="group" aria-label="Daraja bo‘yicha saralash"><span class="filter-name">Daraja</span><a class="chip" href="#${base}"${level ? '' : ' aria-current="true"'}>Hammasi</a>${levels.map(l => `<a class="chip lv${LEVELS.indexOf(l)}" href="#${base}/${l}"${level === l ? ' aria-current="true"' : ''}>${l}</a>`).join('')}</div>`;
const levelBadge = l => `<span class="level-badge lv${LEVELS.indexOf(l)}">${l}</span>`;
const thumb = v => `<span class="thumb"><img src="https://i.ytimg.com/vi/${v.v}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><span class="thumb-play">${icon('play')}</span><span class="thumb-time">${esc(v.d)}</span></span>`;
const videoCard = (v, n) => `<a class="video-card${watched[v.id] ? ' seen' : ''}" href="#video/${v.id}">${thumb(v)}<span class="video-text"><span class="video-no">${watched[v.id] ? `${icon('check')} Ko‘rildi` : `${n}-dars`}${v.id in tests ? `<i class="test-mark">Test ${tests[v.id]}%</i>` : v.v2 ? '<i>O‘zbekcha ham bor</i>' : ''}</span><b>${esc(v.t)}</b><small>${esc(v.uz)}</small></span></a>`;

const banner = (key, sub, extra = '') => `<a class="backlink" href="#general">← General English</a><div class="banner k-${key}"><div><h1>${SKILLS[key][0]}</h1><p>${esc(sub)}</p>${extra}</div>${art(key)}</div>`;

// O'qituvchining alohida sahifadagi to'plamlari (/grammar-master/, /vocabulary-master/). Natija kaliti: gm-1…, vm-1…
const MASTERS = {
  grammar: ['Grammar Master', '/grammar-master/', 'gm', '20 ta asosiy mavzu: ikki tilda tushuntirish, formulalar va har birida 15 ta mashq.'],
  vocabulary: ['Vocabulary Master', '/vocabulary-master/', 'vm', '20 ta mavzu: 400 so‘z, 200 phrasal verb, so‘z yasash, matn va har birida 25 ta mashq.']
};
// IELTS bo'limidagi yuqori daraja to'plamlari: gm2-1…, vm2-1…, vm3-1…
const IELTS_MASTERS = {
  grammar: [['Sodda gapdan murakkab gapgacha', '/ielts-grammar/', 'ig', 'Writing va Speaking uchun 20 ta mavzu: simple, compound, complex gaplardan inversion va cleft sentences gacha. Har biri mashq va namuna javob bilan.', 'B1–C1'],
    ['Grammar Master', '/grammar-master-b1-b2/', 'gm2', '20 ta mavzu: qoida va formulalar, misollar, ko‘p uchraydigan xatolar va har birida 3 xil mashq.', 'B1–B2']],
  vocabulary: [
    ['Vocabulary for IELTS', '/ielts-vocabulary/', 'iv', 'IELTS mavzulari bo‘yicha: 20 ta topic, 280 so‘z va birikma, namuna javoblar, kartochkalar va mashqlar.', 'B1–C1'],
    ['Vocabulary Master', '/vocabulary-master-b1-b2/', 'vm2', '20 ta mavzu: 400 so‘z, 200 phrasal verb, so‘z yasash, matn va har birida 3 xil mashq.', 'B1–B2'],
    ['Vocabulary Master', '/vocabulary-master-b2-c1/', 'vm3', '20 ta akademik mavzu: 400 so‘z, 200 phrasal verb, so‘z yasash, matn va har birida 3 xil mashq.', 'B2–C1']
  ]
};
const masterCard = (key, set = MASTERS[key]) => {
  const [name, url, id, text, level = 'A2–B1'] = set, done = Object.keys(tests).filter(k => k.startsWith(id + '-')).length;
  return `<a class="master k-${key}" href="${url}"><span class="master-text"><i>${level}</i><b>${name}</b><small>${text}</small><span class="master-go">${icon('play')} ${done ? `Davomi · ${done} / 20` : 'Ochish'}</span></span>${art(key)}</a>`;
};

function skillPage(key, level) {
  const [name, uz] = SKILLS[key];
  if (key === 'reading') return readingList(level);
  const all = videosOf(key);
  const seen = all.filter(v => watched[v.id]).length;
  const next = all.find(v => !watched[v.id] && (!level || v.l === level)) || all.find(v => !watched[v.id]);
  const texts = key === 'listening' ? LESSONS.filter(l => l.skill === key) : TEXTS.filter(x => x.s === key);
  const nextText = key !== 'listening' && (texts.find(x => !textDone(x) && (!level || x.l === level)) || texts.find(x => !textDone(x)));
  // Hamma daraja ko'rinsa, videolar yig'iq turadi: faqat hozirgi daraja ochiq
  const textsBox = (l, ts) => { const n = ts.filter(textDone).length, html = key === 'listening' ? list(ts) : `<div class="lesson-list text-list">${ts.map(x => textRow(x, texts.indexOf(x) + 1)).join('')}</div>`; return level || ts.length < 4 ? `<h3 class="sub-title">Matnli darslar</h3>${html}` : packBox('Matnli darslar', `${ts.length} ta dars${n ? ` · ${n} bajarildi` : ''}`, html, l === (nextText || ts[0]).l); };
  const videos = (l, vs) => { const n = vs.filter(v => watched[v.id]).length, grid = `<div class="video-grid">${vs.map(v => videoCard(v, all.indexOf(v) + 1)).join('')}</div>`; return level ? `<h3 class="sub-title">Videodarslar</h3>${grid}` : packBox('Videodarslar', `${vs.length} ta video${n ? ` · ${n} ko‘rildi` : ''}`, grid, l === (next || all[0]).l); };
  const groups = LEVELS.filter(l => !level || l === level).map(l => {
    const vs = all.filter(v => v.l === l), ts = texts.filter(t => (t.level || t.l) === l);
    if (!vs.length && !ts.length) return '';
    return `<section class="level-group"><div class="level-head lv${LEVELS.indexOf(l)}">${levelBadge(l)}<h2>${LEVEL_NAMES[LEVELS.indexOf(l)]}</h2>${vs.length ? `<span class="level-count">${vs.filter(v => watched[v.id]).length} / ${vs.length} video</span>` : ''}</div>${ts.length ? textsBox(l, ts) : ''}${key === 'writing' ? guideGroups(l) : ''}${key === 'listening' && EXTERNAL[l] ? `<a class="lesson-row ext-link" href="#listening/${l}"><span class="lesson-num">${icon('listening')}</span><span class="grow"><b>${EXTERNAL[l][1]} formatidagi testlar</b><small>${EXTERNAL[l][2]} ta to‘liq test, audiosi va javoblari bilan</small></span><span class="row-go">Ochish</span></a>` : ''}${vs.length ? videos(l, vs) : ''}</section>`;
  }).join('');
  return banner(key, `${uz}. Mavzular osondan murakkabga qarab joylashgan.${{grammar: ' Har birida video, o‘zbekcha tushuntirish, mashqlar va 12 savollik test bor.', listening: ' Videoni tinglang, keyin tushunganingizni testda tekshiring.', speaking: ' Har birida video va gapirish mashqlari: ovozingizni yozib, namuna bilan solishtirasiz.', writing: ' Har birida video, mashqlar va o‘qituvchi tekshiradigan yozma topshiriq bor.', vocabulary: ' Har birida video, so‘zlar ro‘yxati va 12 savollik test bor.'}[key] || ''}`, `<span class="actions">${nextText ? `<a class="action sun" href="#text/${nextText.id}">${texts.some(textDone) ? 'Davom ettirish' : 'Birinchi darsni boshlash'}</a>` : ''}${next ? `<a class="action ${nextText ? 'secondary' : 'sun'}" href="#video/${next.id}">${icon('play')} ${seen ? 'Keyingi videodars' : 'Videodarslar'}</a>` : ''}</span>`)
    + `<div class="path-bar"><div class="path-progress"><span>${nextText !== false ? `<b>${texts.filter(textDone).length}</b> / ${texts.length} matnli dars · ` : ''}<b>${seen}</b> / ${all.length} videodars</span>${nextText !== false ? meter(percent(seen + texts.filter(textDone).length, all.length + texts.length)) : meter(percent(seen, all.length))}</div>${levelChips('general/' + key, level)}</div>`
    + (MASTERS[key] && (!level || ['A2', 'B1'].includes(level)) ? masterCard(key) : '')
    + (groups || '<p class="note">Bu daraja uchun video hali yo‘q. Boshqa darajani tanlang.</p>');
}

const textRow = (x, no) => { const best = textBest(x), n = x.own || GRAMMAR[x.id] ? gramSize(parseGrammar(x.id)) : 0; return `<a class="lesson-row" href="#text/${x.id}"><span class="lesson-num${textDone(x) ? ' done' : ''}">${textDone(x) ? icon('check') : no}</span><span class="grow"><b>${esc(x.t)}</b><small>${esc(x.uz)} · ${n ? n + ' ta mashq' : 'so‘zlar ro‘yxati'}${x.own ? x.min ? ' va yozma topshiriq' : '' : ' va test'}</small></span><span class="row-go">${best === undefined ? 'Ochish' : best + '%'}</span></a>`; };
function textPage(x) {
  const all = TEXTS.filter(y => y.s === x.s), i = all.indexOf(x), prev = all[i - 1], next = all[i + 1];
  return `<a class="backlink" href="#general/${x.s}/${x.l}">← ${SKILLS[x.s][0]} · ${x.l}</a><div class="text-page k-${x.s}">
    <div class="watch-head"><div><h1>${esc(x.t)}</h1><p>${esc(x.uz)}</p></div>${x.own && !x.video ? '' : `<a class="action secondary" href="#video/${x.video || x.id}">${icon('play')} Shu mavzuning videosi</a>`}</div>
    <div class="watch-tags">${levelBadge(x.l)}<b>${LEVEL_NAMES[LEVELS.indexOf(x.l)]} daraja · ${i + 1} / ${all.length} dars</b></div>
    ${WORDS[x.id] ? wordsPanel(x) : grammarHtml(x)}
    ${x.own ? '' : '<section class="quiz" id="quiz" aria-label="Mavzu testi"></section>'}${x.min ? writeTaskHtml(x.id, {...parseGrammar(x.id), min: x.min}) : ''}
    <div class="watch-nav">${prev ? `<a class="action secondary" href="#text/${prev.id}">← Oldingi dars</a>` : '<span></span>'}${next ? `<a class="action secondary" id="nextLesson" href="#text/${next.id}">Keyingi dars →</a>` : `<a class="action secondary" href="#general/${x.s}">Bo‘limga qaytish</a>`}</div></div>`;
}
function bindText(x) {
  bindWords();
  if (!WORDS[x.id]) bindGrammar(x);
  if (x.min) bindWriteTask(x.id, {min: x.min});
  if (!x.own) makeQuiz({...x, open: true}, () => {}, () => {}).intro();
}

function videoPage(v) {
  const all = videosOf(v.s);
  const queue = all;
  const i = queue.indexOf(v), prev = queue[i - 1], next = queue[i + 1];
  return `<a class="backlink" href="#general/${v.s}/${v.l}">← ${SKILLS[v.s][0]} · ${v.l}</a>
  <div class="watch k-${v.s}"><div class="watch-main">
    <div class="player-slot"><div class="player"><iframe id="player" title="${esc(v.t)}" src="${embed(v.v)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button type="button" class="mini-close" id="miniClose">Videoni yopish</button></div></div>
    ${v.v2 ? `<div class="filter lang" role="group" aria-label="Tushuntirish tili"><button type="button" class="chip" data-video="${v.v}" data-channel="${esc(v.c)}" aria-pressed="true">Inglizcha · ${esc(v.d)}</button><button type="button" class="chip" data-video="${v.v2}" data-channel="${esc(v.c2)}" aria-pressed="false">O‘zbekcha tushuntirish · ${esc(v.d2)}</button></div>` : ''}
    <div class="watch-head"><div><h1>${esc(v.t)}</h1><p>${esc(v.uz)}</p></div><button type="button" class="action${watched[v.id] ? ' done' : ''}" id="markSeen" aria-pressed="${!!watched[v.id]}">${seenLabel(v)}</button></div>
    <div class="watch-tags">${levelBadge(v.l)}<b>${LEVEL_NAMES[LEVELS.indexOf(v.l)]} daraja</b></div>
    ${WORDS[v.id] ? wordsPanel(v) : ''}
    ${GRAMMAR[v.id] ? grammarHtml(v) : ''}
    ${QUIZZES[v.id] || WRITING[v.id] || SPEAKING[v.id] ? '<section class="quiz" id="quiz" aria-label="Mavzu testi"></section>' : ''}${WRITING[v.id] ? writeTaskHtml(v.id, parseWriting(v.id)) : ''}${GUIDES.filter(g => g.v === v.id).map(g => `<div class="lesson-list guide-link">${guideRow(g)}</div>`).join('')}${TEXTS.filter(x => x.video === v.id).map(x => `<div class="lesson-list guide-link">${textRow(x, icon('writing'))}</div>`).join('')}
    <div class="watch-nav">${prev ? `<a class="action secondary" href="#video/${prev.id}">← Oldingi dars</a>` : '<span></span>'}${next ? `<a class="action secondary" id="nextLesson" href="#video/${next.id}">Keyingi dars →</a>` : `<a class="action secondary" href="#general/${v.s}">Bo‘limga qaytish</a>`}</div>
    <p class="muted small">Video muallifi: <span id="channel">${esc(v.c)}</span> (YouTube). Video ochilmasa, <a id="ytLink" href="https://www.youtube.com/watch?v=${v.v}" target="_blank" rel="noopener noreferrer">YouTube’da ko‘ring</a>.</p>
  </div>
  <aside class="queue" aria-label="Darslar ro‘yxati"><h2>${SKILLS[v.s][0]} <small>${i + 1} / ${queue.length}</small></h2><div class="queue-list" id="queue">${queue.map((q, n) => `<a href="#video/${q.id}"${q === v ? ' aria-current="true"' : ''}><span class="lesson-num${watched[q.id] ? ' done' : ''}">${watched[q.id] ? icon('check') : n + 1}</span><span class="grow"><b>${esc(q.t)}</b><small>${q.l} · ${esc(q.d)}</small></span></a>`).join('')}</div></aside></div>`;
}
const embed = id => `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
const seenLabel = v => watched[v.id] ? `${icon('check')} Ko‘rildi` : 'Ko‘rdim deb belgilash';

// YouTube pleyeri "video tugadi" signalini berishi uchun rasmiy IFrame API
let ytReady = null;
const youtube = () => ytReady ||= new Promise(done => {
  window.onYouTubeIframeAPIReady = () => done(window.YT);
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.append(s);
});

// So'zlar ro'yxati: tinglash, misol va tarjimani yashirib o'zini tekshirish
function wordsPanel(v) {
  const groups = [];
  WORDS[v.id].split('\n').forEach(r => {
    if (r[0] === '#') groups.push([r.slice(2), []]);
    else { if (!groups.length) groups.push(['', []]); groups.at(-1)[1].push(r.split('|')); }
  });
  const spoken = en => (en.includes(' : ') ? en.split(' : ')[1] : en).replace(/ → /g, ', ');
  const row = ([en, uz, example]) => `<li class="word"><button type="button" class="icon-button" data-voice="${esc(spoken(en))}" aria-label="${esc(en)}: tinglash">${icon('sound')}</button><div><b lang="en">${esc(en)}</b><button type="button" class="tr">${esc(uz)}</button><p lang="en">${esc(example)}</p></div></li>`;
  const total = groups.reduce((n, g) => n + g[1].length, 0);
  return `<section class="words" id="words" aria-label="So‘zlar ro‘yxati"><div class="words-head"><h2>So‘zlar ro‘yxati <small>${total} ta</small></h2><button type="button" class="chip" id="hideWords" aria-pressed="false">Tarjimani yashirish</button></div>${groups.map(([title, items]) => `${title ? `<h3>${esc(title)}</h3>` : ''}<ul>${items.map(row).join('')}</ul>`).join('')}<p id="voiceStatus" class="muted small" role="status"></p></section>`;
}
function bindWords() {
  const box = $('words');
  if (!box) return;
  $('hideWords').onclick = e => {
    const on = box.classList.toggle('hidden-tr');
    e.target.setAttribute('aria-pressed', String(on));
    box.querySelectorAll('.open').forEach(x => x.classList.remove('open'));
    box.querySelectorAll('.tr').forEach(x => on ? x.setAttribute('aria-label', 'Tarjimani ko‘rsatish') : x.removeAttribute('aria-label'));
  };
  box.addEventListener('click', e => { const t = e.target.closest('.tr'); if (t && box.classList.contains('hidden-tr')) { t.classList.add('open'); t.removeAttribute('aria-label'); } });
}

function bindVideo(v) {
  bindWords();
  if (GRAMMAR[v.id]) bindGrammar(v);
  let player = null;
  const frame = $('player'), root = document.documentElement;
  // Javob aytilgan joyni qayta tinglash: video test ustida kichik oynada ochiladi
  const replay = at => {
    root.classList.add('replay');
    if (innerWidth <= 560 && !root.classList.contains('quiz-full') && $('quiz').classList.contains('playing')) $('quiz').scrollIntoView({behavior: 'smooth', block: 'end'});
    if (player?.seekTo) { player.seekTo(at, true); player.playVideo(); } else frame.src = `${embed(v.v)}&autoplay=1&start=${at}`;
  };
  const stopReplay = () => {
    if (!root.classList.contains('replay')) return;
    root.classList.remove('replay');
    if (player?.pauseVideo) player.pauseVideo(); else frame.src = embed(v.v);
  };
  $('miniClose').onclick = stopReplay;
  const quiz = QUIZZES[v.id] ? makeQuiz(GRAMMAR[v.id] ? {...v, open: true} : v, replay, stopReplay) : WRITING[v.id] ? makeWriting(v) : SPEAKING[v.id] ? makeSpeaking(v, () => player?.pauseVideo?.()) : null;
  if (WRITING[v.id]) bindWriteTask(v.id, parseWriting(v.id));
  const setSeen = on => {
    if (on) { watched[v.id] = new Date().toISOString(); unseen = unseen.filter(id => id !== v.id); } else { delete watched[v.id]; if (user && !unseen.includes(v.id)) unseen.push(v.id); }
    store('zea-student-unseen', unseen);
    save('zea-student-videos', watched);
    const b = $('markSeen');
    b.innerHTML = seenLabel(v);
    b.classList.toggle('done', on);
    b.setAttribute('aria-pressed', String(on));
    const num = $('queue').querySelector('[aria-current] .lesson-num');
    num.classList.toggle('done', on);
    num.innerHTML = on ? icon('check') : [...$('queue').children].indexOf(num.parentElement) + 1;
    updateSide();
    quiz?.intro();
  };
  $('markSeen').onclick = () => setSeen(!watched[v.id]);
  quiz?.intro();
  $('quiz')?.addEventListener('click', e => { if (e.target.closest('[data-unlock]')) setSeen(true); });

  youtube().then(YT => {
    if (!frame.isConnected) return;
    player = new YT.Player(frame, {events: {onStateChange: e => {
      if (e.data !== YT.PlayerState.ENDED || !frame.isConnected) return;
      if (root.classList.contains('replay')) return stopReplay();
      // Test ishlanayotgan bo‘lsa, uni qayta boshlamaymiz
      if ($('quiz')?.classList.contains('playing')) return;
      if (!watched[v.id]) setSeen(true);
      if (document.fullscreenElement) document.exitFullscreen();
      ($('words') ? $('words').scrollIntoView({behavior: 'smooth', block: 'start'}) : $('quiz')?.scrollIntoView({behavior: 'smooth', block: 'center'}));
    }}});
  });
  main.querySelectorAll('[data-video]').forEach(b => b.onclick = () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    main.querySelectorAll('[data-video]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (player?.cueVideoById) player.cueVideoById(b.dataset.video); else frame.src = embed(b.dataset.video);
    $('channel').textContent = b.dataset.channel;
    $('ytLink').href = 'https://www.youtube.com/watch?v=' + b.dataset.video;
  });
  const cur = $('queue').querySelector('[aria-current]');
  $('queue').scrollTop = cur.offsetTop - $('queue').offsetTop - 60;
}

/* ---------- Mavzu testi ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
const starsFor = p => p >= 90 ? 3 : p >= PASS ? 2 : p >= 50 ? 1 : 0;
const starRow = p => `<span class="stars" role="img" aria-label="3 tadan ${starsFor(p)} yulduz">${[1, 2, 3].map(n => `<i class="${n <= starsFor(p) ? 'on' : ''}">${icon('star')}</i>`).join('')}</span>`;

const clock = s => { const [m, sec] = s.split(':'); return m * 60 + +sec; };
function makeQuiz(v, replay, stopReplay) {
  const box = $('quiz');
  const [rule, ...rows] = QUIZZES[v.id].trim().split('\n');
  const pool = rows.map(row => {
    const [text, ...options] = row.split('|');
    const time = v.s === 'listening' && text.match(/^(\d+:\d\d) (.+)$/);
    return {q: time ? time[2] : text, at: time ? clock(time[1]) : null, answer: options[0], options};
  });
  const until = window.ZA_LISTEN_UNTIL?.[v.id];
  const again = s => s === null ? '' : `<button type="button" class="action ghost-light" data-replay="${s}">${icon('play')} Shu joyni qayta tinglash</button>`;
  box.onclick = e => { const b = e.target.closest('[data-replay]'); if (b) replay(+b.dataset.replay); };
  // So‘z ro‘yxatidan tuzilgan testlarda savol ko‘p: har urinishda 12 tasi olinadi
  const pick = () => pool.length > 12 ? shuffle([...pool]).slice(0, 12) : pool;
  let questions = pick();
  const fill = q => esc(q).replace(/___/g, '<span class="blank"></span>');
  let at = 0, right = 0, mistakes = [];

  function intro() {
    const best = tests[v.id];
    box.className = 'quiz';
    if (!v.open && !watched[v.id] && best === undefined) {
      box.classList.add('locked');
      box.innerHTML = `<span class="quiz-ico">${icon('lock')}</span><div class="grow"><h2>${questions.length} savollik test</h2><p>${until ? `Savollar videoning birinchi ${until} daqiqasidan. Shu joygacha tinglab, testni oching.` : 'Videoni oxirigacha ko‘ring, test o‘zi ochiladi.'}</p></div><button type="button" class="action secondary" data-unlock>Ko‘rib bo‘ldim</button>`;
      return;
    }
    box.innerHTML = `${best === undefined ? `<span class="quiz-ico">${icon('tests')}</span>` : starRow(best)}<div class="grow"><h2>${best === undefined ? 'Endi o‘zingizni sinang!' : `Eng yaxshi natijangiz: ${best}%`}</h2><p>${esc(v.t)}${v.l ? ` · ${v.l} daraja` : ''} · ${questions.length} savol${until ? ` · videoning birinchi ${until} daqiqasidan` : ''}</p></div><button type="button" class="action sun" id="quizStart">${best === undefined ? 'Testni boshlash' : 'Qayta ishlash'}</button>${ZA_FULL.button}`;
    $('quizStart').onclick = () => { questions = pick(); at = 0; right = 0; mistakes = []; ask(); };
  }

  function ask() {
    stopReplay();
    const {q, answer, options, at: heard} = questions[at];
    box.className = 'quiz playing';
    box.scrollTop = 0;
    box.innerHTML = `<div class="quiz-top"><span>${at + 1} / ${questions.length}</span>${meter(percent(at, questions.length))}<span class="quiz-right">${icon('star')} ${right}</span>${ZA_FULL.button}</div><h2 class="quiz-q" tabindex="-1">${fill(q)}</h2><div class="tiles">${shuffle([...options]).map((o, i) => `<button type="button" class="tile t${i}">${o === '–' ? 'artikl kerak emas' : esc(o)}</button>`).join('')}</div><div class="quiz-say" aria-live="polite"></div>`;
    const label = answer === '–' ? 'artikl kerak emas' : answer;
    const tiles = [...box.querySelectorAll('.tile')];
    tiles.forEach(b => b.onclick = () => {
      const ok = b.textContent === label;
      if (ok) right++; else mistakes.push([q, label, b.textContent, heard]);
      tiles.forEach(x => { x.disabled = true; x.classList.add(x.textContent === label ? 'good' : x === b ? 'wrong' : 'dim'); });
      box.querySelector('.quiz-say').innerHTML = `<b class="${ok ? 'yes' : 'no'}">${ok ? 'To‘g‘ri!' : `To‘g‘ri javob: ${esc(label)}`}</b>${again(heard)}<button type="button" class="action" id="quizNext">${at + 1 < questions.length ? 'Keyingi savol' : 'Natijani ko‘rish'}</button>`;
      $('quizNext').onclick = () => { if (++at < questions.length) ask(); else finish(); };
      $('quizNext').focus({preventScroll: true});
    });
    if (at) box.querySelector('.quiz-q').focus({preventScroll: true});
    if (box.getBoundingClientRect().top < 64 || box.getBoundingClientRect().bottom > innerHeight) box.scrollIntoView({behavior: 'smooth', block: 'center'});
  }

  function finish() {
    stopReplay();
    const p = percent(right, questions.length), next = $('nextLesson');
    tests[v.id] = Math.max(p, tests[v.id] || 0);
    save('zea-student-tests', tests);
    updateSide();
    box.className = 'quiz result';
    box.scrollTop = 0;
    box.innerHTML = `${ZA_FULL.button}${starRow(p)}<h2 tabindex="-1">${p >= 90 ? 'Ajoyib natija!' : p >= PASS ? 'Barakalla, mavzuni o‘zlashtirdingiz!' : 'Yana bir urinib ko‘ring!'}</h2><p class="quiz-score">${questions.length} tadan <b>${right}</b> ta to‘g‘ri · ${p}%</p><p class="quiz-rule"><b>${{vocabulary: 'Eslab qoling', listening: 'Maslahat'}[v.s] || 'Qoida'}:</b> ${esc(rule)}</p>${mistakes.length ? `<div class="mistakes"><h3>Xatolar ustida ishlash</h3>${mistakes.map(([q, a, given, heard]) => `<div><p>${fill(q)}</p><span class="no">${esc(given)}</span> → <span class="yes">${esc(a)}</span>${heard === null ? '' : `<button type="button" class="chip" data-replay="${heard}">Qayta tinglash</button>`}</div>`).join('')}</div>` : ''}<div class="actions"><button type="button" class="action secondary" id="quizAgain">Qayta ishlash</button>${next ? `<a class="action sun" href="${next.getAttribute('href')}">Keyingi dars →</a>` : ''}</div>`;
    $('quizAgain').onclick = () => { questions = pick(); at = 0; right = 0; mistakes = []; ask(); };
    box.scrollIntoView({behavior: 'smooth', block: 'start'});
    box.querySelector('h2').focus({preventScroll: true});
    if (p >= PASS) confetti(box);
  }
  return {intro};
}

function confetti(box) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.createElement('div');
  c.className = 'confetti';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = Array.from({length: 60}, (_, i) => `<i class="lv${i % 7}" style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .6}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join('');
  box.append(c);
  setTimeout(() => c.remove(), 4200);
}

/* ---------- Grammatika: yozma tushuntirish va mashqlar (grammar.js) ---------- */
const GRAMMAR = window.ZA_GRAMMAR || {};
// Diagramma: birinchi qator sarlavha va ustun nomlari, keyingilari ko'rsatkich va sonlar
function chartHtml([head, ...rows]) {
  if (!head) return '';
  const [title, ...keys] = head, top = Math.max(...rows.flatMap(r => r.slice(1).map(Number)));
  return `<figure class="data-chart" lang="en"><figcaption>${esc(title)}</figcaption><p class="chart-keys">${keys.map((k, i) => `<span><i class="bar${i}"></i>${esc(k)}</span>`).join('')}</p>${rows.map(([name, ...v]) => `<div class="chart-row"><b>${esc(name)}</b><div>${v.map((n, i) => `<span class="chart-line"><i class="bar${i}" style="width:${n / top * 85}%"></i><span class="sr-only">${esc(keys[i])}: </span>${n}</span>`).join('')}</div></div>`).join('')}</figure>`;
}
function parseGrammar(id) {
  const o = {about: '', use: [], table: [], avoid: [], parts: [], model: [], chart: [], taskChart: [], task: '', say: []};
  (GRAMMAR[id] || TEXT_SRC[id].slice(TEXT_SRC[id].indexOf('\n') + 1)).split('\n').forEach((line, i) => {
    const c = line[0], s = line.slice(2);
    if (!i) o.about = line;
    else if (c === '+') o.use.push(s.split('|'));
    else if (c === '>') o.model.push(s.split('|'));
    else if (c === '%') o.chart.push(s.split('|'));
    else if (c === '&') o.taskChart.push(s.split('|'));
    else if (c === 'T') o.task = s;
    else if (c === 'S') o.say = s.split('|');
    else if (c === '|') o.table.push(line.slice(1).split('|'));
    else if (c === 'x') o.avoid.push(s.split('|'));
    else if (c === '=') o.parts.push([s, []]);
    else { const [q, a, ...wrong] = s.split('|'); o.parts.at(-1)[1].push({type: c, q, right: a.split(' / '), wrong}); }
  });
  return o;
}
const gramSize = g => g.parts.reduce((n, p) => n + p[1].length, 0);
function grammarHtml(v) {
  const g = parseGrammar(v.id), [top, ...body] = g.table, best = tests['ex-' + v.id];
  return `<article class="gram" aria-label="Mavzu tushuntirishi"><h2>Mavzuni tushunib olamiz</h2><p class="gram-about">${esc(g.about)}</p>
  <h3>${v.uses || 'Qachon ishlatiladi'}</h3><ul class="gram-use">${g.use.map(([t, en, uz]) => `<li><b>${esc(t)}</b><span lang="en">${esc(en)}</span><em>${esc(uz)}</em></li>`).join('')}</ul>
  <h3>${v.table || 'Jadval'}</h3><div class="gram-table"><table><thead><tr>${top.map(c => `<th scope="col">${esc(c.trim())}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  ${g.model.length ? `<h3>${v.s === 'speaking' ? 'Namuna suhbat' : 'Namuna matn'} <button type="button" class="icon-button" data-voice="${esc(g.model.map(m => m[0].replace(/^[A-Z][a-z]*: /, '')).join(' '))}" aria-label="Namunani tinglash">${icon('sound')}</button></h3>${chartHtml(g.chart)}<div class="gram-model">${g.model.map(([en, uz]) => `<p lang="en">${esc(en).replace(/^([A-ZO‘a-z]+:) /, '<b>$1</b> ')}${uz ? `<em lang="uz">${esc(uz)}</em>` : ''}</p>`).join('')}</div><p id="voiceStatus" class="muted small" role="status"></p>` : ''}
  <h3>Ko‘p uchraydigan xatolar</h3><div class="guide-avoid">${g.avoid.map(([no, yes, why]) => `<div><p class="no">${esc(no)}</p><p class="yes">${esc(yes)}</p><small>${esc(why)}</small></div>`).join('')}</div>
  <div class="gram-go"><button type="button" class="action sun" id="gramStart">Mavzuni tushundim, mashqlarga o‘tish</button><small>${gramSize(g)} ta mashq${best === undefined ? '' : ` · eng yaxshi natijangiz: ${best}%`}</small></div></article><section class="gram-test" id="gramTest" aria-label="Mashqlar" hidden></section>`;
}
// Qisqa va to'liq shakllar bir xil hisoblanadi: don't = do not, I'm = I am
const gramNorm = s => bare(s).replace(/,/g, '').replace(/\bcannot\b|\bcan't/g, 'can not').replace(/\bwon't/g, 'will not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\b(he|she|it|that|there|what|who|where|let)'s\b/g, (m, w) => w === 'let' ? m : w + ' is').replace(/\s+/g, ' ').trim();
// To'g'ri javobning qisqargan variantlari ham qabul qilinadi: had seen = 'd seen, she has = she's
const gramForms = r => [r, r.replace(/^(has|is) /, "'s "), r.replace(/^(had|would) /, "'d "), r.replace(/\b(I|you|he|she|we|they) (had|would)\b/gi, "$1'd"), r.replace(/\b(he|she|it) has\b/gi, "$1's")];
function bindGrammar(v) {
  const box = $('gramTest'), g = parseGrammar(v.id), items = g.parts.flatMap(p => p[1]), mark = q => esc(q).replace(/\*(.+?)\*/g, '<u>$1</u>');
  function draw() {
    let n = 0;
    box.innerHTML = `<h2 tabindex="-1">Mashqlar <small>${items.length} ta</small></h2>${g.parts.map(([title, qs]) => `<h3>${esc(title)}</h3><ol start="${n + 1}">${qs.map(q => {
      const i = n++;
      if (q.type === '?') return `<li data-q="${i}"><p lang="en" id="gq${i}">${mark(q.q).replace('___', '<span class="blank"></span>')}</p><div class="gram-opts" role="group" aria-labelledby="gq${i}">${shuffle([q.right[0], ...q.wrong]).map(o => `<button type="button" class="chip" data-o="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join('')}</div><div class="gram-say"></div></li>`;
      const input = `<input type="text" lang="en" aria-label="${i + 1}-javob" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="140"`;
      return `<li data-q="${i}"><p lang="en">${q.type === '_' ? mark(q.q).replace('___', `${input} class="gram-gap${q.right[0].length > 16 ? ' wide' : ''}">`) : mark(q.q)}</p>${q.type === '_' ? '' : `${input} class="gram-line" placeholder="Gapni to‘liq yozing">`}<div class="gram-say"></div></li>`;
    }).join('')}</ol>`).join('')}<p class="read-warn" id="gramWarn" role="alert"></p><div id="gramEnd"><button type="button" class="action" id="gramCheck">Tekshirish</button></div>`;
    let warned = false;
    const li = i => box.querySelector(`[data-q="${i}"]`), given = i => items[i].type === '?' ? li(i).querySelector('[aria-pressed=true]')?.dataset.o || '' : li(i).querySelector('input').value.trim();
    box.onclick = e => { const b = e.target.closest('[data-o]'); if (b) { b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); $('gramWarn').textContent = ''; } };
    box.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); const xs = [...box.querySelectorAll('input')]; (xs[xs.indexOf(e.target) + 1] || $('gramCheck'))?.focus(); } };
    $('gramCheck').onclick = () => {
      const empty = items.map((_, i) => i).filter(i => !given(i));
      if (empty.length === items.length) { $('gramWarn').textContent = 'Avval mashqlarni bajaring.'; return; }
      if (empty.length && !warned) { warned = true; $('gramWarn').textContent = `${empty.length} ta mashq javobsiz: ${empty.map(i => i + 1).join(', ')}. To‘ldiring yoki shunday tekshirish uchun tugmani yana bosing.`; return; }
      let right = 0;
      items.forEach((q, i) => {
        const a = given(i), ok = q.type === '?' ? a === q.right[0] : !!a && q.right.some(r => gramForms(r).some(f => gramNorm(f) === gramNorm(a)));
        if (ok) right++;
        li(i).classList.add(ok ? 'good' : 'bad');
        li(i).querySelectorAll('button, input').forEach(x => { x.disabled = true; });
        li(i).querySelector('.gram-say').innerHTML = ok ? '<b class="yes">To‘g‘ri</b>' : `<b class="no">To‘g‘ri javob: <span lang="en">${esc(q.right[0] === '–' ? '– (hech narsa kerak emas)' : q.right[0])}</span></b>`;
      });
      const p = percent(right, items.length), key = 'ex-' + v.id;
      tests[key] = Math.max(p, tests[key] || 0);
      save('zea-student-tests', tests);
      $('gramWarn').textContent = '';
      $('gramEnd').innerHTML = `<div class="gram-result" tabindex="-1">${starRow(p)}<div class="grow"><b>${items.length} tadan ${right} ta to‘g‘ri · ${p}%</b><small>${p >= PASS ? v.min ? 'Mavzuni yaxshi tushunibsiz. Endi pastdagi yozma topshiriqni bajaring.' : $('quiz') ? 'Mavzuni yaxshi tushunibsiz. Endi yakuniy testni ishlang.' : 'Mavzuni yaxshi tushunibsiz. Keyingi darsga o‘ting.' : 'Qizil javoblarni ko‘rib chiqing, tushuntirishni yana o‘qing va qayta ishlang.'}</small></div><button type="button" class="action secondary" id="gramAgain">Qayta ishlash</button>${$('quiz') ? '<button type="button" class="action sun" id="gramNext">Yakuniy testga o‘tish</button>' : ''}</div>`;
      $('gramAgain').onclick = open;
      if ($('gramNext')) $('gramNext').onclick = () => { $('quiz').scrollIntoView({behavior: 'smooth', block: 'center'}); $('quizStart')?.focus({preventScroll: true}); };
      $('gramEnd').firstChild.focus({preventScroll: true});
      if (p >= PASS) confetti($('gramEnd').firstChild);
    };
  }
  const open = () => { draw(); box.hidden = false; box.scrollIntoView({behavior: 'smooth', block: 'start'}); box.querySelector('h2').focus({preventScroll: true}); };
  $('gramStart').onclick = () => box.hidden ? open() : box.scrollIntoView({behavior: 'smooth', block: 'start'});
}

/* ---------- Reading: strategiya, matn va mashq ---------- */
const TYPES = {mc: 'Bitta javobni tanlang', tf: 'True / False / Not Given', yn: 'Yes / No / Not Given', head: 'Xatboshiga mos sarlavhani tanlang', gap: 'Bo‘sh joyga matndan bitta so‘z yoki raqam yozing'};
const readDone = r => tests[r.id] >= PASS;
const readRow = (r, no) => `<a class="lesson-row" href="#reading/${r.id}"><span class="lesson-num${readDone(r) ? ' done' : ''}">${readDone(r) ? icon('check') : no}</span><span class="grow"><b>${esc(r.s)}</b><small>Matn: ${esc(r.t)} · ${r.q.length} savol · ${r.min} daqiqa</small></span><span class="row-go">${r.id in tests ? tests[r.id] + '%' : 'Ochish'}</span></a>`;

const READ_LEVELS = LEVELS.filter(l => READING.some(r => r.l === l));
function readingList(level) {
  if (!READ_LEVELS.includes(level)) level = '';
  const n = READING.filter(readDone).length, next = READING.find(r => !readDone(r) && (!level || r.l === level)) || READING.find(r => !readDone(r));
  const groups = LEVELS.filter(l => !level || l === level).map(l => {
    const rs = READING.filter(r => r.l === l);
    return rs.length ? `<section class="level-group"><div class="level-head lv${LEVELS.indexOf(l)}">${levelBadge(l)}<h2>${LEVEL_NAMES[LEVELS.indexOf(l)]}</h2><span class="level-count">${rs.filter(readDone).length} / ${rs.length} dars</span></div><div class="lesson-list">${rs.map(r => readRow(r, READING.indexOf(r) + 1)).join('')}</div></section>` : '';
  }).join('');
  return banner('reading', 'O‘qib tushunish. Har bir darsda bitta strategiya, bitta matn va IELTS uslubidagi mashq bor.', next ? `<a class="action sun" href="#reading/${next.id}">${n ? 'Davom ettirish' : 'Birinchi darsni boshlash'}</a>` : '')
    + `<div class="path-bar"><div class="path-progress"><span><b>${n}</b> / ${READING.length} dars bajarildi</span>${meter(percent(n, READING.length))}</div>${levelChips('general/reading', level, READ_LEVELS)}</div>`
    + groups;
}

function readingPage(r) {
  const i = READING.indexOf(r), prev = READING[i - 1], next = READING[i + 1];
  return `<a class="backlink" href="#general/reading">← Reading</a><div class="k-reading reading">
  <div class="page-head"><div><h1>${esc(r.s)}</h1><p>${r.l} daraja · ${i + 1} / ${READING.length}-dars · ${r.q.length} savol · ${r.min} daqiqa</p></div>${r.id in tests ? `<b class="read-best">Eng yaxshi natija: ${tests[r.id]}%</b>` : ''}</div>
  <section class="strategy"><p>${esc(r.about)}</p><ol>${r.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol><button type="button" class="action sun" id="readStart">Mashqni boshlash</button></section>
  <section class="read-task" id="readTask" aria-label="Matn va savollar" hidden></section>
  <div class="watch-nav">${prev ? `<a class="action secondary" href="#reading/${prev.id}">← Oldingi dars</a>` : '<span></span>'}${next ? `<a class="action secondary" href="#reading/${next.id}">Keyingi dars →</a>` : '<a class="action secondary" href="#general/reading">Bo‘limga qaytish</a>'}</div></div>`;
}

function bindReading(r) {
  const box = $('readTask'), next = READING[READING.indexOf(r) + 1];
  const tidy = s => s.toLowerCase().replace(/[‘’ʻʼ`´′]/g, "'").replace(/[‐‑–—]/g, '-').replace(/\s+/g, ' ').replace(/[.,;]+$/, '').trim();
  const paragraphs = quote => r.p.map(p => {
    const at = quote ? p.indexOf(quote) : -1;
    return `<p>${at < 0 ? esc(p) : `${esc(p.slice(0, at))}<mark tabindex="-1">${esc(quote)}</mark>${esc(p.slice(at + quote.length))}`}</p>`;
  }).join('');
  const headings = () => shuffle([...r.q.filter(q => q[0] === 'head').map(q => q[2]), ...(r.heads || [])]);

  function start() {
    clearInterval(timer);
    const heads = headings();
    let warned = false, done = false, left = r.min * 60;
    const field = ([type, q, answer, wrong], n) => {
      const id = 'rq' + n;
      if (type === 'gap') {
        const [a, b] = esc(q).split('___');
        return `<p class="rq-text">${a}<input type="text" name="${id}" aria-label="${n + 1}-savol javobi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40">${b}</p>`;
      }
      if (type === 'head') return `<label class="rq-text" for="${id}">${esc(q)}</label><select name="${id}" id="${id}"><option value="">Sarlavhani tanlang</option>${heads.map(h => `<option>${esc(h)}</option>`).join('')}</select>`;
      const options = type === 'mc' ? shuffle([answer, ...wrong]) : [type === 'tf' ? 'True' : 'Yes', type === 'tf' ? 'False' : 'No', 'Not Given'];
      return `<p class="rq-text" id="${id}">${esc(q)}</p><div class="rq-options${type === 'mc' ? '' : ' short'}" role="radiogroup" aria-labelledby="${id}">${options.map(o => `<label><input type="radio" name="${id}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`;
    };
    box.hidden = false;
    box.classList.add('two-pane');
    ZA_FULL.open();
    box.innerHTML = `<div class="read-bar"><span class="read-time" id="readTime" role="timer"></span><span id="readCount"></span>${ZA_FULL.button}</div>
    <div class="read-cols"><article class="passage" id="passage" lang="en" tabindex="0" aria-label="Matn"><h2>${esc(r.t)}</h2><div id="passageText">${paragraphs()}</div><details lang="uz"><summary>Yordamchi so‘zlar</summary><dl>${r.g.map(w => { const [en, uz] = w.split('|'); return `<div><dt lang="en">${esc(en)}</dt><dd>${esc(uz)}</dd></div>`; }).join('')}</dl></details></article>
    <form class="read-questions" id="readForm" novalidate><div id="readResult" tabindex="-1" hidden></div>${r.q.map((q, n) => `${n && r.q[n - 1][0] === q[0] ? '' : `<h3>${TYPES[q[0]]}</h3>`}<div class="rq" data-n="${n}"><span class="rq-no">${n + 1}</span><div class="rq-body">${field(q, n)}<div class="rq-note"></div></div></div>`).join('')}<p id="readWarn" class="read-warn" role="alert"></p><button class="action" id="readCheck">Javoblarni tekshirish</button></form></div>`;
    const form = $('readForm');
    const given = n => (new FormData(form).get('rq' + n) || '').trim();
    const count = () => { $('readCount').textContent = `${r.q.filter((_, n) => given(n)).length} / ${r.q.length} javob`; };
    const tick = () => { $('readTime').textContent = left > 0 ? `Vaqt: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Vaqt tugadi, lekin davom etishingiz mumkin'; };
    count(); tick();
    timer = setInterval(() => { left--; tick(); if (left <= 0) clearInterval(timer); }, 1000);
    form.addEventListener('input', e => { count(); e.target.closest('.rq')?.classList.remove('empty'); });

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (done) return;
      const answers = r.q.map((_, n) => given(n)), empty = answers.flatMap((a, n) => a ? [] : [n]);
      if (empty.length && !warned) {
        warned = true;
        empty.forEach(n => form.querySelector(`[data-n="${n}"]`).classList.add('empty'));
        $('readWarn').textContent = `${empty.length} ta savol javobsiz: ${empty.map(n => n + 1).join(', ')}. To‘ldiring yoki shunday tekshirish uchun tugmani yana bosing.`;
        return;
      }
      done = true;
      clearInterval(timer);
      let right = 0;
      r.q.forEach(([type, , answer, , quote, why], n) => {
        const ok = type === 'gap' ? answer.split('/').some(a => tidy(a) === tidy(answers[n])) : answers[n] === answer;
        if (ok) right++;
        const row = form.querySelector(`[data-n="${n}"]`);
        row.classList.remove('empty');
        row.classList.add(ok ? 'right' : 'wrong');
        row.querySelector('.rq-note').innerHTML = `<b>${ok ? 'To‘g‘ri' : `To‘g‘ri javob: <span lang="en">${esc(type === 'gap' ? answer.split('/')[0] : answer)}</span>`}</b><p>${esc(why)}</p>${quote ? `<button type="button" class="chip" data-quote="${n}">Matnda ko‘rsatish</button>` : ''}`;
        row.querySelectorAll('input,select').forEach(x => { x.disabled = true; });
      });
      const p = percent(right, r.q.length);
      tests[r.id] = Math.max(p, tests[r.id] || 0);
      save('zea-student-tests', tests);
      updateSide();
      $('readWarn').textContent = '';
      $('readCheck').hidden = true;
      const res = $('readResult');
      res.hidden = false;
      res.className = 'read-result';
      res.innerHTML = `${starRow(p)}<h2>${p >= 90 ? 'Ajoyib natija!' : p >= PASS ? 'Barakalla, strategiyani o‘zlashtirdingiz!' : 'Yana bir urinib ko‘ring!'}</h2><p>${r.q.length} tadan <b>${right}</b> ta to‘g‘ri · ${p}%</p><p>Har bir savol ostida izoh bor. “Matnda ko‘rsatish” tugmasi javob turgan joyni belgilaydi.</p><div class="actions"><button type="button" class="action secondary" id="readAgain">Qayta ishlash</button>${next ? `<a class="action sun" href="#reading/${next.id}">Keyingi dars →</a>` : ''}</div>`;
      $('readAgain').onclick = start;
      res.scrollIntoView({behavior: 'smooth', block: 'center'});
      res.focus({preventScroll: true});
      if (p >= PASS) confetti(res);
    });
    form.addEventListener('click', e => {
      const b = e.target.closest('[data-quote]');
      if (!b) return;
      $('passageText').innerHTML = paragraphs(r.q[b.dataset.quote][4]);
      const mark = $('passageText').querySelector('mark');
      const pane = $('passage');
      if (getComputedStyle(pane).position === 'sticky') pane.scrollTo({top: pane.scrollTop + mark.getBoundingClientRect().top - pane.getBoundingClientRect().top - pane.clientHeight / 3, behavior: 'smooth'});
      else {
        // Telefonda matn savollardan tepada: o'qib bo'lgach savolga qaytish tugmasi
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'chip back-to-question';
        back.textContent = `${+b.dataset.quote + 1}-savolga qaytish`;
        back.onclick = () => { b.scrollIntoView({behavior: 'smooth', block: 'center'}); b.focus({preventScroll: true}); };
        mark.closest('p').after(back);
        mark.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      mark.focus({preventScroll: true});
    });
    box.scrollTop = 0;
    if (!document.documentElement.classList.contains('quiz-full')) box.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
  $('readStart').onclick = start;
}

/* ---------- Daraja aniqlash testi va shaxsiy reja ---------- */
const BANK = window.ZA_PLACEMENT || {};
const NEED = 5, BLOCK = 7;
const lessonOf = id => { const r = READING.find(x => x.id === id), v = VIDEOS.find(x => x.id === id); return r ? {id, url: '#reading/' + id, name: r.s, level: r.l, skill: 'Reading'} : v && {id, url: '#video/' + id, name: v.t, level: v.l, skill: SKILLS[v.s][0]}; };
const lessonDone = id => tests[id] >= PASS || (!QUIZZES[id] && !WRITING[id] && !!watched[id]);
const levelName = l => LEVEL_NAMES[LEVELS.indexOf(l)];

function studyPlan() {
  const {study} = placement;
  const gaps = placement.gaps.map(lessonOf).filter(Boolean).sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)).slice(0, 6);
  const used = new Set(gaps.map(g => g.id));
  // Har bir ko'nikmadan shu darajadagi navbatdagi ikki dars
  const next = Object.keys(SKILLS).flatMap(k => (k === 'reading' ? READING.filter(r => r.l === study) : videosOf(k).filter(v => v.l === study)).filter(x => !used.has(x.id) && !lessonDone(x.id)).slice(0, 2).map(x => lessonOf(x.id)));
  return {gaps, next};
}
const planRow = (x, i) => `<a class="lesson-row" href="${x.url}"><span class="lesson-num${lessonDone(x.id) ? ' done' : ''}">${lessonDone(x.id) ? icon('check') : i + 1}</span><span class="grow"><b>${esc(x.name)}</b><small>${x.skill} · ${x.level}${x.id in tests ? ` · test ${tests[x.id]}%` : ''}</small></span><span class="row-go">Ochish</span></a>`;

function placementCard() {
  if (!placement) return `<section class="place-card"><div><h2>Qayerdan boshlashni bilmayapsizmi?</h2><p>Qisqa testdan keyin darajangizni va aynan qaysi darslarni o‘qish kerakligini aytamiz.</p></div><a class="action sun" href="#placement">Darajamni aniqlash</a></section>`;
  const {gaps, next} = studyPlan(), go = [...gaps, ...next].find(x => !lessonDone(x.id));
  return `<section class="place-card">${levelBadge(placement.level)}<div><h2>Darajangiz: ${placement.level}, ${levelName(placement.level).toLowerCase()}</h2><p>${go ? `Rejangizdagi navbatdagi dars: ${esc(go.name)}.` : 'Rejangizdagi darslarni tugatdingiz! Testni qayta topshirib, yangi reja oling.'}</p></div><div class="actions"><a class="action secondary" href="#placement">Rejam</a>${go ? `<a class="action sun" href="${go.url}">Darsni ochish</a>` : ''}</div></section>`;
}

function placementPage() {
  if (!placement) return head('Daraja aniqlash testi', 'Savollar osondan boshlanib, asta-sekin qiyinlashadi. Odatda 5–10 daqiqa ketadi.', '#home') + '<section class="quiz" id="quiz" aria-label="Daraja aniqlash testi"></section>';
  const {level, study, score} = placement, {gaps, next} = studyPlan();
  const names = {grammar: 'Grammar', vocabulary: 'Vocabulary', reading: 'Reading'};
  const text = level === study ? (level === 'A0' ? 'Eng boshidan, birinchi darsdan boshlaymiz. Bu uchun oldindan hech narsa bilish shart emas.' : 'Eng yuqori darajadasiz. Bilimingizni saqlash uchun shu darajadagi darslarni davom ettiring.')
    : `Endi ${study} (${levelName(study).toLowerCase()}) darajasini o‘qiysiz.`;
  return `<a class="backlink" href="#home">← Bosh sahifa</a><section class="place-result lv${LEVELS.indexOf(level)}"><b class="place-level">${level}</b><div><h1>Darajangiz: ${levelName(level).toLowerCase()}</h1><p>${text}</p></div></section>
  ${Object.values(score).some(s => s[1]) ? `<h2 class="section-title">Test natijasi</h2><div class="panel-student">${Object.keys(names).filter(k => score[k]?.[1]).map(k => `<div class="skill-line"><b>${names[k]}</b>${meter(percent(...score[k]))}<span>${score[k][0]} / ${score[k][1]}</span></div>`).join('')}<p class="muted small">Bu taxminiy daraja, rasmiy sertifikat emas. Listening, Speaking va Writing bu testda tekshirilmaydi.</p></div>` : ''}
  ${gaps.length ? `<h2 class="section-title">1. Avval shularni o‘qing</h2><p class="muted">Testda shu mavzularda xato qildingiz.</p><div class="lesson-list">${gaps.map(planRow).join('')}</div>` : ''}
  <h2 class="section-title">${gaps.length ? '2. Keyin' : 'Endi'} ${study} darajasidagi darslar</h2><p class="muted">Har kuni bitta dars yetarli. Tugatganlaringiz o‘rniga yangilari chiqadi.</p>${next.length ? `<div class="lesson-list">${next.map(planRow).join('')}</div>` : '<p class="note">Bu darajadagi hamma darslarni tugatdingiz. Testni qayta topshiring.</p>'}
  <div class="actions place-foot"><a class="action secondary" href="#general/${study}">${study} darajasidagi hamma darslar</a><button type="button" class="action secondary" id="placeAgain">Testni qayta topshirish</button></div>`;
}

function savePlacement(level, study, gaps, score) {
  placement = {level, study, gaps: [...new Set(gaps)].slice(0, 20), score, date: new Date().toISOString()};
  store('zea-student-placement', placement);
  later();
}
const startFromZero = () => savePlacement('A0', 'A0', [], {});

function bindPlacement() {
  if (placement) { $('placeAgain').onclick = () => { main.innerHTML = head('Daraja aniqlash testi', 'Yangi natija eskisining o‘rniga yoziladi.', '#home') + '<section class="quiz" id="quiz" aria-label="Daraja aniqlash testi"></section>'; window.scrollTo(0, 0); runPlacement(); }; return; }
  runPlacement();
}
function runPlacement() {
  const box = $('quiz');
  const blocks = LEVELS.map(l => BANK[l].split('\n').map(row => { const [id, text, ...options] = row.split('|'), [passage, q] = text.includes(' ## ') ? text.split(' ## ') : ['', text]; return {id, passage, q, answer: options[0], options}; }));
  let block = 0, at = 0, right = 0, wrong = 0, asked = 0;
  const gaps = [], score = {grammar: [0, 0], vocabulary: [0, 0], reading: [0, 0]};

  box.className = 'quiz';
  box.innerHTML = `<span class="quiz-ico">${icon('progress')}</span><div class="grow"><h2>Tayyormisiz?</h2><p>Bilmasangiz, taxmin qilmang, “Bilmayman”ni bosing. Shunda reja aniqroq chiqadi.</p></div><button type="button" class="action sun" id="quizStart">Testni boshlash</button><button type="button" class="action ghost" id="fromZero">Ingliz tilini umuman bilmayman</button>${ZA_FULL.button}`;
  $('quizStart').onclick = ask;
  $('fromZero').onclick = () => { startFromZero(); render(); };

  function ask() {
    const {passage, q, options} = blocks[block][at];
    box.className = 'quiz playing';
    box.scrollTop = 0;
    box.innerHTML = `<div class="quiz-top"><span>${asked + 1}-savol</span>${meter(percent(block * BLOCK + at, LEVELS.length * BLOCK))}${ZA_FULL.button}</div>${passage ? `<p class="quiz-passage" lang="en">${esc(passage)}</p>` : ''}<h2 class="quiz-q" tabindex="-1" lang="en">${esc(q).replace(/___/g, '<span class="blank"></span>')}</h2><div class="tiles four" lang="en">${shuffle([...options]).map((o, i) => `<button type="button" class="tile t${i}">${esc(o)}</button>`).join('')}</div><div class="quiz-say"><button type="button" class="action ghost-light" id="dontKnow">Bilmayman</button></div>`;
    box.querySelectorAll('.tile').forEach(b => b.onclick = () => answer(b.textContent));
    $('dontKnow').onclick = () => answer('');
    if (asked) box.querySelector('.quiz-q').focus({preventScroll: true});
    if (box.getBoundingClientRect().top < 64 || box.getBoundingClientRect().bottom > innerHeight) box.scrollIntoView({behavior: 'smooth', block: 'center'});
  }
  function answer(given) {
    const item = blocks[block][at], ok = given === item.answer, part = score[item.id.split('-')[0]];
    part[1]++; asked++; at++;
    if (ok) { right++; part[0]++; } else { wrong++; gaps.push(item.id); }
    // Uchta xato: bu darajadan o'tmaydi, qiyinroq savol berishning foydasi yo'q
    if (wrong > BLOCK - NEED) return finish(false);
    if (at < BLOCK) return ask();
    if (block === LEVELS.length - 1) return finish(true);
    block++; at = right = wrong = 0;
    ask();
  }
  function finish(top) {
    savePlacement(top ? LEVELS[block] : LEVELS[Math.max(0, block - 1)], LEVELS[block], gaps, score);
    ZA_FULL.exit();
    render();
    window.scrollTo(0, 0);
    confetti(main.querySelector('.place-result'));
  }
}

// Birinchi kirganda bir marta taklif qilamiz; keyin bosh sahifadagi tugma qoladi
function offerPlacement() {
  if (placement || read('zea-placement-asked', false) || route()[0] === 'placement') return;
  store('zea-placement-asked', true);
  const d = $('login');
  d.innerHTML = `<div class="login-card"><h2>Darajangizni aniqlaymizmi?</h2><p>5–10 daqiqalik test darajangizni aniqlaydi. Keyin sizga aynan qaysi darslarni o‘qish kerakligini aytamiz.</p><button type="button" class="action" id="placeYes">Testni boshlash</button><button type="button" class="action secondary" id="placeZero">Ingliz tilini umuman bilmayman</button><button type="button" class="link-button" id="placeLater">Keyinroq</button></div>`;
  const go = () => { d.close(); if (route()[0] === 'placement') render(); else location.hash = 'placement'; };
  $('placeYes').onclick = go;
  $('placeZero').onclick = () => { startFromZero(); go(); };
  $('placeLater').onclick = () => d.close();
  if (!d.open) d.showModal();
}

/* ---------- Writing: mashqlar, qo'llanmalar va yozma topshiriq ---------- */
const wordsIn = s => (s.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}’'‘-]*/gu) || []).length;
const cleanText = s => s.replace(/\r/g, '').trim().slice(0, 5000);
const quotes = s => s.trim().replace(/[‘’ʻʼ`´′]/g, "'").replace(/\s+/g, ' ');
const bare = s => quotes(s).toLowerCase().replace(/[.,!?;:]+$/, '');
const writingTitle = id => { const e = examWork(id); if (e) return e; if (id.startsWith('real-multilevel-1-')) return {t: 'Full Mock 1, ' + REAL_MULTI[id.slice(18)], l: 'Multilevel', url: '/multilevel-mock-1/'}; const g = GUIDES.find(x => x.id === id), v = VIDEOS.find(x => x.id === id), x = TEXTS.find(y => y.id === id); return x ? {t: x.t, l: x.l, url: '#text/' + id} : g ? {t: g.t, l: g.l, url: '#guide/' + id} : v && {t: v.t, l: v.l, url: '#video/' + id}; };
function parseWriting(id) {
  const o = {rule: '', items: [], say: [], sample: []};
  WRITING[id].split('\n').forEach((line, i) => {
    const s = line.slice(2);
    if (!i) o.rule = line;
    else if (line[0] === '=') { const [a, hint = ''] = s.split('|'), all = a.split(' / '); o.items.push({type: 'build', all, hint}); }
    else if (line[0] === 'x') { const [, a, wrong, right, b] = s.match(/^(.*?)\[(.+?)>(.+?)\](.*)$/); o.items.push({type: 'fix', a, wrong, right: right.split('/'), b}); }
    else if (line[0] === '?') o.task = s;
    else if (line[0] === '~') o.say = s.split('|');
    else if (line[0] === '#') o.min = +s;
    else if (line[0] === '>') o.sample.push(s);
  });
  return o;
}

function makeWriting(v) {
  const box = $('quiz'), {rule, items} = parseWriting(v.id);
  let at = 0, right = 0, mistakes = [];
  function intro() {
    const best = tests[v.id];
    box.className = 'quiz';
    if (!watched[v.id] && best === undefined) {
      box.classList.add('locked');
      box.innerHTML = `<span class="quiz-ico">${icon('lock')}</span><div class="grow"><h2>${items.length} ta yozish mashqi</h2><p>Videoni oxirigacha ko‘ring, mashqlar o‘zi ochiladi.</p></div><button type="button" class="action secondary" data-unlock>Ko‘rib bo‘ldim</button>`;
      return;
    }
    box.innerHTML = `${best === undefined ? `<span class="quiz-ico">${icon('tests')}</span>` : starRow(best)}<div class="grow"><h2>${best === undefined ? 'Endi yozib ko‘ramiz!' : `Eng yaxshi natijangiz: ${best}%`}</h2><p>4 ta gap tuzish va 4 ta xatoni tuzatish. Keyin pastdagi yozma topshiriq.</p></div><button type="button" class="action sun" id="quizStart">${best === undefined ? 'Mashqni boshlash' : 'Qayta ishlash'}</button>${ZA_FULL.button}`;
    $('quizStart').onclick = () => { at = 0; right = 0; mistakes = []; ask(); };
  }
  function ask() {
    const q = items[at], build = q.type === 'build';
    box.className = 'quiz playing';
    box.scrollTop = 0;
    box.innerHTML = `<div class="quiz-top"><span>${at + 1} / ${items.length}</span>${meter(percent(at, items.length))}<span class="quiz-right">${icon('star')}<b>${right}</b></span>${ZA_FULL.button}</div><h2 class="quiz-q w-title" tabindex="-1"></h2><div id="wBody"></div><div class="quiz-say" aria-live="polite"><button type="button" class="action" id="wCheck" disabled>Tekshirish</button></div>`;
    build ? buildTask(q) : fixTask(q);
    if (at) box.querySelector('.quiz-q').focus({preventScroll: true});
    if (box.getBoundingClientRect().top < 64 || box.getBoundingClientRect().bottom > innerHeight) box.scrollIntoView({behavior: 'smooth', block: 'center'});
  }
  function buildTask(q) {
    const letters = !q.all[0].includes(' '), sep = letters ? '' : ' ', parts = q.all[0].split(sep);
    let order = shuffle(parts.map((_, i) => i)), tries = 0;
    while (q.all.includes(order.map(i => parts[i]).join(sep)) && tries++ < 20) order = shuffle(order);
    const chosen = [];
    box.querySelector('.quiz-q').innerHTML = `${letters ? 'Harflardan so‘z tuzing' : q.all[0].startsWith('A B') || /^[A-Z]( [A-Z])+$/.test(q.all[0]) ? 'Harflarni joylashtiring' : 'So‘zlardan gap tuzing'}${q.hint ? `<small>${esc(q.hint)}</small>` : ''}`;
    $('wBody').innerHTML = '<div class="w-line" id="wLine" lang="en"></div><div class="w-bank" id="wBank" lang="en"></div>';
    const chip = i => `<button type="button" class="w-chip" data-i="${i}">${esc(parts[i])}</button>`;
    const draw = focus => {
      $('wLine').innerHTML = chosen.map(chip).join('') || '<span class="w-empty">Quyidan ketma-ket bosing</span>';
      $('wBank').innerHTML = order.filter(i => !chosen.includes(i)).map(chip).join('');
      $('wCheck').disabled = chosen.length < parts.length;
      if (focus) (chosen.length < parts.length ? $('wBank').querySelector('button') : $('wCheck'))?.focus({preventScroll: true});
    };
    $('wBank').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { chosen.push(+b.dataset.i); draw(e.detail === 0); } };
    $('wLine').onclick = e => { const b = e.target.closest('[data-i]'); if (b && $('wCheck')) { chosen.splice(chosen.indexOf(+b.dataset.i), 1); draw(e.detail === 0); } };
    draw();
    $('wCheck').onclick = () => { const given = chosen.map(i => parts[i]).join(sep); done(q.all.includes(given), given, q.all[0], $('wLine')); };
  }
  function fixTask(q) {
    // Xato so'z qolgan so'zlardan ajralib turmasin: qo'shni belgilar u bilan birga turadi
    const mark = '\u0001', words = (q.a + mark + q.b).split(' '), bad = words.findIndex(w => w.includes(mark));
    const show = w => w.replace(mark, q.wrong);
    let picked = -1;
    box.querySelector('.quiz-q').innerHTML = 'Xatoni toping va tuzating<small>Xato so‘zni bosing, keyin to‘g‘risini yozing.</small>';
    $('wBody').innerHTML = `<div class="w-line" id="wLine" lang="en">${words.map((w, i) => `<button type="button" class="w-chip" data-i="${i}" aria-pressed="false">${esc(show(w))}</button>`).join('')}</div><form class="w-fix" id="wFix" hidden><label for="wInput"></label><input id="wInput" type="text" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"></form>`;
    $('wLine').onclick = e => {
      const b = e.target.closest('[data-i]');
      if (!b || !$('wCheck')) return;
      picked = +b.dataset.i;
      $('wLine').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $('wFix').hidden = false;
      $('wFix').querySelector('label').innerHTML = `<b lang="en">${esc(b.textContent)}</b> o‘rniga:`;
      $('wInput').focus({preventScroll: true});
      $('wCheck').disabled = !$('wInput').value.trim();
    };
    $('wInput').oninput = () => { $('wCheck').disabled = !$('wInput').value.trim(); };
    const check = () => {
      const given = $('wInput').value, word = words[bad];
      const fits = r => {
        // Faqat katta harf yoki tinish belgisi xato bo'lsa, aynan shuni tekshiramiz
        const same = bare(q.wrong) === bare(r) ? (a, b) => quotes(a) === quotes(b) : (a, b) => bare(a) === bare(b);
        return same(given, r) || same(given, word.replace(mark, r));
      };
      const ok = picked === bad && q.right.some(fits);
      $('wInput').disabled = true;
      done(ok, words.map((w, i) => i === picked ? given.trim() : show(w)).join(' '), q.a + q.right[0] + q.b, $('wLine'));
    };
    $('wCheck').onclick = check;
    $('wFix').onsubmit = e => { e.preventDefault(); if ($('wCheck') && !$('wCheck').disabled) check(); };
  }
  function done(ok, given, answer, line) {
    if (ok) right++; else mistakes.push([answer, given]);
    line.classList.add(ok ? 'good' : 'bad');
    box.querySelector('.quiz-right b').textContent = right;
    box.querySelector('.quiz-say').innerHTML = `<b class="${ok ? 'yes' : 'no'}">${ok ? 'To‘g‘ri!' : `To‘g‘ri javob: <span lang="en">${esc(answer)}</span>`}</b><button type="button" class="action" id="quizNext">${at + 1 < items.length ? 'Keyingisi' : 'Natijani ko‘rish'}</button>`;
    line.querySelectorAll('button').forEach(b => { b.disabled = true; });
    $('quizNext').onclick = () => { at++; at < items.length ? ask() : finish(); };
    $('quizNext').focus({preventScroll: true});
  }
  function finish() {
    const p = percent(right, items.length);
    tests[v.id] = Math.max(p, tests[v.id] || 0);
    save('zea-student-tests', tests);
    updateSide();
    box.className = 'quiz result';
    box.scrollTop = 0;
    box.innerHTML = `${ZA_FULL.button}${starRow(p)}<h2 tabindex="-1">${p >= 90 ? 'Ajoyib natija!' : p >= PASS ? 'Barakalla!' : 'Yana bir urinib ko‘ring!'}</h2><p class="quiz-score">${items.length} tadan <b>${right}</b> ta to‘g‘ri · ${p}%</p><p class="quiz-rule"><b>Eslab qoling:</b> ${esc(rule)}</p>${mistakes.length ? `<div class="mistakes"><h3>Xatolar ustida ishlash</h3>${mistakes.map(([a, given]) => `<div lang="en"><span class="no">${esc(given)}</span> → <span class="yes">${esc(a)}</span></div>`).join('')}</div>` : ''}<div class="actions"><button type="button" class="action secondary" id="quizAgain">Qayta ishlash</button><button type="button" class="action sun" id="toTask">Yozma topshiriqqa o‘tish</button></div>`;
    $('quizAgain').onclick = () => { at = 0; right = 0; mistakes = []; ask(); };
    $('toTask').onclick = () => { ZA_FULL.exit(); $('writeTask').scrollIntoView({behavior: 'smooth', block: 'start'}); $('writeText').focus({preventScroll: true}); };
    box.scrollIntoView({behavior: 'smooth', block: 'start'});
    box.querySelector('h2').focus({preventScroll: true});
    if (p >= PASS) confetti(box);
  }
  return {intro};
}

// Yozma topshiriq: matn o'qituvchiga yuboriladi, bahosi shu yerda chiqadi
const writeTaskHtml = (id, {task, say, min, taskChart = []}) => `<section class="write-task" id="writeTask" aria-label="Yozma topshiriq"><h2>Endi o‘zingiz yozing</h2><p class="write-q">${esc(task)}</p>${chartHtml(taskChart)}${say?.length ? `<details${innerWidth > 760 ? ' open' : ''}><summary>Yordam beradigan iboralar</summary><ul lang="en">${say.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}<label for="writeText">Matningiz</label><textarea id="writeText" lang="en" rows="${min > 100 ? 14 : 8}" maxlength="5000" spellcheck="false" placeholder="Shu yerga inglizcha yozing…"></textarea><div class="write-foot"><span id="writeCount"></span><button type="button" class="action" id="writeSend">O‘qituvchiga yuborish</button></div><p class="read-warn" id="writeWarn" role="alert"></p><div id="writeState" aria-live="polite"></div></section>`;
let writePanel = null;
function bindWriteTask(id, {min, sample}) {
  const area = $('writeText');
  area.value = drafts[id] ?? writings[id]?.text ?? '';
  const count = () => { const n = wordsIn(area.value); $('writeCount').textContent = `${n} ta so‘z · kamida ${min} ta`; $('writeCount').classList.toggle('enough', n >= min); return n; };
  writePanel = () => {
    const w = writings[id];
    $('writeSend').textContent = w ? 'Qayta yuborish' : 'O‘qituvchiga yuborish';
    $('writeState').innerHTML = !w ? '' : `<p class="write-status">${!w.pending ? `Yuborildi: ${new Date(w.date).toLocaleDateString('ru-RU')}. ${w.review ? '' : 'O‘qituvchi o‘qib chiqsa, bahosi shu yerda ko‘rinadi.'}` : user ? 'Saqlandi. Internet bo‘lishi bilan o‘qituvchiga yuboriladi.' : 'Matn shu qurilmada saqlandi. O‘qituvchiga yuborish uchun ism va familiya bilan kiring.'}</p>${w.review ? reviewCard(w.review) : ''}${sample?.length ? `<details class="write-sample"><summary>Namuna bilan solishtirish</summary><div lang="en">${sample.map(p => `<p>${esc(p)}</p>`).join('')}</div></details>` : ''}`;
  };
  area.oninput = () => { drafts[id] = area.value; store('zea-student-drafts', drafts); count(); $('writeWarn').textContent = ''; };
  let warned = false;
  $('writeSend').onclick = async () => {
    const text = cleanText(area.value), n = count(), w = writings[id];
    if (!n) { $('writeWarn').textContent = 'Avval matn yozing.'; area.focus(); return; }
    if (w && !w.pending && w.text === text) { $('writeWarn').textContent = 'Bu matn allaqachon yuborilgan. O‘zgartirsangiz, qayta yuborishingiz mumkin.'; return; }
    if (n < min && !warned) { warned = true; $('writeWarn').textContent = `Hozircha ${n} ta so‘z, kamida ${min} ta kerak. Shunday yuborish uchun tugmani yana bosing.`; return; }
    $('writeWarn').textContent = '';
    writings[id] = {text, date: new Date().toISOString(), pending: true};
    delete drafts[id];
    store('zea-student-writings', writings);
    store('zea-student-drafts', drafts);
    writePanel();
    if (!user) return askName();
    $('writeSend').disabled = true;
    await sync();
    if (dirty) await sync();
    if (area.isConnected) { $('writeSend').disabled = false; writePanel(); }
  };
  count();
  writePanel();
}
const MARKS = ['', 'Qayta ishlash kerak', 'Yomon emas', 'Yaxshi', 'Juda yaxshi', 'A’lo'];
const reviewCard = r => `<div class="review"><b>O‘qituvchi bahosi: ${r.mark} / 5 · ${MARKS[r.mark] || ''}</b>${r.note ? `<p>${esc(r.note)}</p>` : ''}</div>`;

const guideRow = g => `<a class="lesson-row" href="#guide/${g.id}"><span class="lesson-num${writings[g.id] ? ' done' : ''}">${icon(writings[g.id] ? 'check' : 'writing')}</span><span class="grow"><b>${esc(g.t)}</b><small>${esc(g.uz)} · tushuntirish, namuna va topshiriq</small></span><span class="row-go">Ochish</span></a>`;
const guideGroups = level => ['Xat', 'Insho'].map(k => { const gs = GUIDES.filter(g => g.l === level && g.kind === k); return gs.length ? `<h3 class="sub-title">${k === 'Xat' ? 'Xat turlari' : 'Insholar'}</h3><div class="lesson-list">${gs.map(guideRow).join('')}</div>` : ''; }).join('');
function guidePage(g) {
  const i = GUIDES.indexOf(g), prev = GUIDES[i - 1], next = GUIDES[i + 1], cut = (s, d = '|') => s.split(d);
  return `<a class="backlink" href="#general/writing/${g.l}">← Writing · ${g.l}</a><article class="guide k-writing">
  <div class="page-head"><div><h1>${esc(g.t)}</h1><p>${esc(g.uz)} · ${g.l} daraja</p></div></div>
  <p class="guide-about">${esc(g.about)}</p>${g.v ? `<p><a class="action secondary" href="#video/${g.v}">${icon('play')} Shu mavzudagi video</a></p>` : ''}
  <h2 class="section-title">Qanday yoziladi</h2><ol class="guide-steps">${g.steps.map(s => { const [a, b] = cut(s); return `<li><b>${esc(a)}</b><p>${esc(b)}</p></li>`; }).join('')}</ol>
  <h2 class="section-title">Tayyor iboralar</h2><div class="guide-say">${g.say.map(s => { const [a, ...x] = cut(s); return `<div><h3>${esc(a)}</h3><ul lang="en">${x.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`; }).join('')}</div>
  <h2 class="section-title">Namuna</h2><div class="guide-sample"><p class="guide-q" lang="${/[‘]/.test(g.q) ? 'uz' : 'en'}">${esc(g.q)}</p><div lang="en">${cut(g.sample, '\n').map(p => `<p>${esc(p)}</p>`).join('')}</div><small>${wordsIn(g.sample)} ta so‘z</small></div>
  <p class="guide-why"><b>Nega bu yaxshi chiqqan?</b> ${esc(g.why)}</p>
  <h2 class="section-title">Bunday emas, bunday yozing</h2><div class="guide-avoid">${g.avoid.map(s => { const [a, b] = cut(s); return `<div><p class="no">${esc(a)}</p><p class="yes">${esc(b)}</p></div>`; }).join('')}</div>
  </article>${writeTaskHtml(g.id, {task: g.task, min: g.min})}
  <div class="watch-nav">${prev ? `<a class="action secondary" href="#guide/${prev.id}">← ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="action secondary" href="#guide/${next.id}">${esc(next.t)} →</a>` : '<a class="action secondary" href="#general/writing">Bo‘limga qaytish</a>'}</div>`;
}
const writingRows = () => Object.entries(writings).map(([id, w]) => [writingTitle(id), w]).filter(([x]) => x).sort((a, b) => b[1].date.localeCompare(a[1].date)).map(([x, w]) => `<a class="lesson-row" href="${x.url}"><span class="lesson-num${w.review ? ' done' : ''}">${w.review ? w.review.mark : icon('writing')}</span><span class="grow"><b>${esc(x.t)}</b><small>${x.l} · ${w.review ? `baho ${w.review.mark} / 5${w.review.note ? ', izoh bor' : ''}` : w.pending ? 'hali yuborilmagan' : 'o‘qituvchi hali o‘qimagan'}</small></span><span class="row-go">Ochish</span></a>`).join('');

/* ---------- Speaking: ovoz yozish, taymer va namuna javob ---------- */
const TIMES = [[30, '30 soniya'], [45, '45 soniya'], [60, '1 daqiqa'], [120, '2 daqiqa']];
const spClock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function parseSpeaking(id) {
  const o = {rule: '', say: [], items: []};
  SPEAKING[id].split('\n').forEach((line, i) => {
    const s = line.slice(2), m = line.match(/^(\d+) (.*)$/);
    if (!i) o.rule = line;
    else if (line[0] === '~') o.say = s.split('|');
    else if (line[0] === '=') { const [en, uz] = s.split('|'); o.items.push({repeat: true, en, uz}); }
    else if (line[0] === '?') { const [en, sample, uz = ''] = s.split('|'); o.items.push({en, sample: [sample], uz}); }
    else if (m) { const [en, sample] = m[2].split('|'); o.items.push({en, sample: [sample], sec: +m[1], prep: /^Part 2/.test(en) ? 60 : 0}); }
  });
  return o;
}
// Eng tabiiy eshitiladigan inglizcha ovozni tanlaymiz; uzun matn gaplarga bo'linadi, aks holda Chrome yarmida to'xtaydi
const bestVoice = () => {
  const vs = (window.speechSynthesis?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang)), score = v => (/natural/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/GB/.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
  return vs.filter(v => v.localService || navigator.onLine).sort((a, b) => score(b) - score(a))[0];
};
let queue = [];
window.speechSynthesis?.getVoices();
function sayAloud(text, done) {
  if (!window.speechSynthesis) { toast('Bu brauzerda ovoz chiqarib o‘qish yo‘q.'); return done(); }
  speechSynthesis.cancel();
  const voice = bestVoice(), mine = queue = (text.match(/[^.!?…]+[.!?…]*["”’]*\s*/g) || [text]).map(s => {
    const u = new SpeechSynthesisUtterance(s.trim());
    u.lang = voice?.lang.replace('_', '-') || 'en-GB';
    u.rate = .92;
    if (voice) u.voice = voice;
    return u;
  });
  let started = false;
  const end = () => { if (queue !== mine) return; queue = []; done(); if (!started) toast('Qurilmada inglizcha ovoz topilmadi. Saytni Chrome yoki Edge brauzerida ochib ko‘ring.'); };
  mine.at(-1).onend = end;
  mine.forEach(u => { u.onstart = () => { started = true; }; u.onerror = e => { if (['interrupted', 'canceled'].includes(e.error) || queue !== mine) return; end(); speechSynthesis.cancel(); }; speechSynthesis.speak(u); });
}

function makeSpeaker(box, items, {say = [], pause = () => {}, finish, after = 'Keyingisi', id}) {
  let at = 0, count = 0, run = 0, tick = null, rec = null, stream = null, url = '', own = null, sec = 0, prepOn = true, audio = null;
  const halt = () => {
    run++;
    clearInterval(tick);
    if (rec && rec.state !== 'inactive') { rec.onstop = null; rec.stop(); }
    rec = null;
    stream?.getTracks().forEach(t => t.stop());
    stream = null;
    own?.pause();
    own = null;
    queue = [];
    window.speechSynthesis?.cancel();
    box.querySelectorAll('.is-on').forEach(b => { b.classList.remove('is-on'); b.querySelector('span').textContent = b.dataset.label; });
  };
  const close = () => { halt(); if (url) URL.revokeObjectURL(url); url = ''; audio?.close().catch(() => {}); audio = null; };
  const beep = (freq, n = 1) => {
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      audio.resume?.();
      for (let i = 0; i < n; i++) { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .22; o.frequency.value = freq; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .2); }
    } catch {}
  };
  // Tinglash tugmasi: bosilsa o'qiydi, yana bosilsa to'xtaydi
  const listen = (b, start) => {
    const on = b.classList.contains('is-on');
    halt();
    if (on) return;
    pause();
    b.classList.add('is-on');
    b.querySelector('span').textContent = 'To‘xtatish';
    start(() => { b.classList.remove('is-on'); b.querySelector('span').textContent = b.dataset.label; });
  };
  const button = (key, label, ico, cls = '') => `<button type="button" class="sp-btn ${cls}" data-do="${key}" data-label="${label}">${icon(ico)}<span>${label}</span></button>`;

  function ask() {
    close();
    const q = items[at];
    sec = q.sec || 0;
    prepOn = !!q.prep;
    box.className = 'quiz playing speak';
    box.scrollTop = 0;
    const [, ...points] = q.en.split('\n'), title = points.length ? q.title : q.en;
    box.innerHTML = `<div class="quiz-top"><span>${at + 1} / ${items.length}</span>${meter(percent(at, items.length))}${ZA_FULL.button}</div>
    <p class="sp-kind">${q.kind || (q.repeat ? 'Tinglang va takrorlang' : 'Savolga ovoz chiqarib javob bering')}</p>
    ${q.img ? `<div class="sp-pics">${q.img.map((src, i) => `<figure><img src="${esc(src)}" alt="${esc(q.cap[i])}" referrerpolicy="no-referrer"><figcaption lang="en">${'AB'[i]}: ${esc(q.cap[i])}</figcaption></figure>`).join('')}</div>` : ''}
    <h2 class="quiz-q sp-q${title.length > 90 ? ' long' : ''}" lang="en" tabindex="-1">${esc(title)}</h2>
    ${points.length ? `<ol class="sp-points" lang="en">${points.map(p => `<li>${esc(p.replace(/^\d+\.\s*/, ''))}</li>`).join('')}</ol>` : ''}
    ${q.for ? `<div class="sp-sides" lang="en"><div><b>For</b><ul>${q.for.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b>Against</b><ul>${q.against.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>` : ''}
    ${q.uz ? q.sec ? `<details class="sp-more"><summary>Tarjimasi</summary><p>${esc(q.uz).replace(/\n/g, '<br>')}</p></details>` : `<p class="sp-uz">${esc(q.uz)}</p>` : ''}
    <div class="sp-row">${button('hear', q.repeat ? 'Gapni tinglash' : 'Savolni tinglash', 'sound')}</div>
    ${say.length && !q.repeat ? `<details class="sp-more"><summary>Yordam beradigan iboralar</summary><ul class="sp-say" lang="en">${say.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    <div class="sp-stage" id="spStage"></div><div id="spSample" class="sp-sample" hidden></div>
    <div class="quiz-say"><span id="spNote" role="status"></span><div class="sp-foot">${q.repeat ? '' : button('sample', 'Namunani ko‘rish', 'reading', 'ghost')}<button type="button" class="action" data-do="next">${at + 1 < items.length ? 'Keyingisi' : after}</button></div></div>`;
    ready();
    if (at || count) box.querySelector('h2').focus({preventScroll: true});
    if (at && (box.getBoundingClientRect().top < 64 || box.getBoundingClientRect().top > innerHeight * .5)) box.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
  const stage = html => { const s = $('spStage'); if (s) s.innerHTML = html; };
  const note = t => { const s = $('spNote'); if (s) s.textContent = t; };
  function ready() {
    const q = items[at];
    stage(`${q.sec ? `<div class="sp-times" role="group" aria-label="Gapirish vaqti">${TIMES.map(([s, t]) => `<button type="button" data-sec="${s}" aria-pressed="${s === sec}">${t}</button>`).join('')}</div>` : ''}
    ${q.prep ? `<label class="sp-prep"><input type="checkbox" id="spPrep"${prepOn ? ' checked' : ''}> Avval ${q.prep >= 60 ? '1 daqiqa' : q.prep + ' soniya'} tayyorlanaman</label>` : ''}
    <button type="button" class="sp-mic" data-do="start">${icon('speaking')}<span>${url ? 'Qayta gapirish' : q.repeat ? 'Takrorlash' : 'Gapirishni boshlash'}</span></button>
    ${url ? `<div class="sp-row">${button('own', 'O‘zimni eshitish', 'play', 'sun')}${q.repeat ? button('hear', 'Namuna bilan solishtirish', 'sound') : ''}</div>` : ''}`);
  }
  const ring = (label, total, action, text, live) => stage(`<div class="sp-ring${live ? ' live' : ''}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="fill" id="spFill" cx="60" cy="60" r="54" pathLength="100"/></svg><b id="spLeft" role="timer">${spClock(total)}</b></div><p class="sp-state">${label}</p><button type="button" class="sp-btn sun big" data-do="${action}">${text}</button>`);
  // Vaqtni soat bo'yicha hisoblaymiz: sahifa sekinlashsa ham taymer to'g'ri qoladi
  function countdown(total, up, done) {
    const s = $('spStage').getBoundingClientRect();
    if (s.top < 70 || s.bottom > innerHeight) $('spStage').scrollIntoView({behavior: 'smooth', block: 'center'});
    const mine = run, start = performance.now();
    let last = -1;
    const step = () => {
      if (mine !== run || !box.isConnected) return clearInterval(tick);
      const gone = (performance.now() - start) / 1000, left = Math.max(0, Math.ceil(total - gone));
      $('spFill').style.strokeDashoffset = Math.min(100, gone / total * 100);
      if (left !== last) { last = left; $('spLeft').textContent = spClock(up ? Math.min(total, Math.floor(gone)) : left); box.querySelector('.sp-ring').classList.toggle('hurry', !up && left <= 5); }
      if (gone >= total) { clearInterval(tick); done(); }
    };
    clearInterval(tick);
    tick = setInterval(step, 100);
    step();
  }
  async function start() {
    const q = items[at];
    if ($('spPrep')) prepOn = $('spPrep').checked;
    halt();
    pause();
    note('');
    const mine = run;
    beep(1, 0);
    stage('<p class="sp-state">Mikrofonga ruxsat bering…</p>');
    let got = null;
    try { got = await navigator.mediaDevices.getUserMedia({audio: true}); } catch {}
    if (mine !== run || !box.isConnected) { got?.getTracks().forEach(t => t.stop()); return; }
    stream = got && window.MediaRecorder ? got : null;
    if (!stream) note('Mikrofon ochilmadi, ovozingiz yozilmaydi. Shunday ham gapirib mashq qilavering.');
    if (q.prep && prepOn) { ring('Tayyorlaning', q.prep, 'talk', 'Hozir gapiraman'); countdown(q.prep, false, talk); } else talk();
  }
  function talk() {
    const q = items[at], total = sec || (q.repeat ? 15 : 60), chunks = [];
    clearInterval(tick);
    if (stream) {
      try {
        rec = new MediaRecorder(stream);
        rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          if (chunks.length) { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(chunks, {type: chunks[0].type || rec?.mimeType})); }
          halt();
          ready();
        };
        rec.start();
      } catch { rec = null; note('Ovoz yozilmadi, lekin mashqni davom ettiravering.'); }
    }
    beep(880);
    ring(rec ? 'Yozilyapti, gapiring!' : 'Gapiring!', total, 'stop', 'Tugatdim', true);
    if (!sec) $('spLeft').textContent = '0:00';
    countdown(total, !sec, () => { beep(520, 2); if (navigator.vibrate) navigator.vibrate(200); stop(true); });
  }
  function stop(over) {
    clearInterval(tick);
    const q = items[at];
    count++;
    q.said = true;
    spoken[id || q.id] = 1;
    store('zea-student-spoken', spoken);
    note(over && sec ? 'Vaqt tugadi. Barakalla!' : 'Barakalla!');
    if (!q.repeat) sample(true);
    if (rec && rec.state !== 'inactive') rec.stop(); else { halt(); ready(); }
  }
  function sample(open) {
    const s = $('spSample'), q = items[at], b = box.querySelector('[data-do=sample]');
    s.hidden = !open;
    b.querySelector('span').textContent = b.dataset.label = open ? 'Namunani yashirish' : 'Namunani ko‘rish';
    if (open && !s.innerHTML) s.innerHTML = `<div class="sp-sample-top"><b>Namuna javob</b>${button('read', 'Tinglash', 'sound')}</div><div lang="en">${q.sample.map(p => `<p>${esc(p)}</p>`).join('')}</div>${q.sec ? '<small>Yodlamang: fikrini oling va o‘z hayotingizdan gapiring.</small>' : ''}`;
  }
  box.onclick = e => {
    const time = e.target.closest('[data-sec]'), b = e.target.closest('[data-do]'), q = items[at];
    if (time) { sec = +time.dataset.sec; box.querySelectorAll('[data-sec]').forEach(x => x.setAttribute('aria-pressed', String(x === time))); return; }
    if (!b) return;
    const what = b.dataset.do;
    if (what === 'start') start();
    else if (what === 'talk') talk();
    else if (what === 'stop') stop();
    else if (what === 'hear') { if (rec || stream) return; listen(b, done => sayAloud(q.en.includes('\n') ? `${q.title}. ${q.en.split('\n').slice(1).map(x => x.replace(/^\d+\.\s*/, '')).join('. ')}` : q.en, done)); }
    else if (what === 'read') { if (rec || stream) return; listen(b, done => sayAloud(q.sample.join(' '), done)); }
    else if (what === 'own') listen(b, done => { own = new Audio(url); own.onended = own.onerror = done; own.play().catch(done); });
    else if (what === 'sample') sample($('spSample').hidden);
    else if (what === 'next') { close(); if (at + 1 < items.length) { at++; ask(); } else finish(count); }
  };
  return {begin: () => { at = 0; count = 0; items.forEach(q => delete q.said); ask(); }, close};
}

// Video ostidagi gapirish mashqi
function makeSpeaking(v, pause) {
  const box = $('quiz'), {rule, say, items} = parseSpeaking(v.id), timed = items.some(q => q.sec);
  const speaker = makeSpeaker(box, items, {say, pause, id: v.id, after: 'Tugatish', finish: n => {
    box.className = 'quiz result';
    box.innerHTML = `${ZA_FULL.button}<span class="quiz-ico sp-big">${icon('speaking')}</span><h2 tabindex="-1">${n ? 'Barakalla!' : 'Endi ovoz chiqarib ko‘ring!'}</h2><p class="quiz-score">${n ? `${items.length} ta mashqdan <b>${items.filter(q => q.said).length}</b> tasida gapirdingiz.` : 'Gapirish faqat gapirib o‘rganiladi. Uyalmang, sizni hech kim eshitmaydi.'}</p><p class="quiz-rule"><b>Eslab qoling:</b> ${esc(rule)}</p><div class="actions"><button type="button" class="action sun" id="spAgain">Yana gapirish</button></div>`;
    $('spAgain').onclick = speaker.begin;
    box.querySelector('h2').focus({preventScroll: true});
    box.scrollIntoView({behavior: 'smooth', block: 'center'});
    if (n) confetti(box);
  }});
  closeSpeaker = speaker.close;
  return {intro() {
    speaker.close();
    box.className = 'quiz';
    if (!watched[v.id] && !spoken[v.id]) {
      box.classList.add('locked');
      box.innerHTML = `<span class="quiz-ico">${icon('lock')}</span><div class="grow"><h2>${items.length} ta gapirish mashqi</h2><p>Videoni oxirigacha ko‘ring, mashqlar o‘zi ochiladi.</p></div><button type="button" class="action secondary" data-unlock>Ko‘rib bo‘ldim</button>`;
      return;
    }
    box.innerHTML = `<span class="quiz-ico">${icon('speaking')}</span><div class="grow"><h2>Endi gapirib ko‘ramiz!</h2><p>${timed ? 'Taymerni tanlab gapiring, ovozingizni eshiting va namuna bilan solishtiring.' : 'Tinglang, takrorlang va sodda savollarga javob bering.'} Ovozingiz faqat shu qurilmada qoladi.</p></div><button type="button" class="action sun" id="spStart">${spoken[v.id] ? 'Yana gapirish' : 'Boshlash'}</button>${ZA_FULL.button}`;
    $('spStart').onclick = speaker.begin;
  }};
}

/* ---------- Multilevel: Writing, Speaking, Listening, Reading ---------- */
const PARTS = {
  '1.1': ['Part 1.1', 'Shaxsiy savollar', '30 soniya', 'O‘zingiz haqingizda qisqa savollar. Javob, sabab va kichik misol yetadi.', ['It depends, really.', 'To be honest, …', 'I’d say …', 'Mostly because …', 'For example, …', 'I used to …, but now …']],
  '1.2': ['Part 1.2', 'Rasmlarni solishtirish', '45 va 30 soniya', 'Ikki rasmni solishtirasiz, keyin shu mavzuda ikki savolga javob berasiz.', ['In the first picture, …, while in the second one …', 'It looks like …', 'They might be …', 'The main difference is …', 'On the other hand, …', 'Personally, I’d choose …']],
  '2': ['Part 2', 'Mavzu bo‘yicha gapirish', '2 daqiqa', '1 daqiqa tayyorlanib, uchta savol bo‘yicha 2 daqiqa gapirasiz.', ['I’d like to talk about …', 'What I remember most is …', 'It taught me that …', 'Looking back, …', 'As for society, …', 'I think that’s why …']],
  '3': ['Part 3', 'Bahs: yoqlash va qarshi chiqish', '2 daqiqa', 'Fikrning ikki tomonini aytib, oxirida o‘z xulosangizni bildirasiz.', ['Let me start with the good side.', 'The best argument for it is …', 'On the other hand, …', 'But it isn’t that simple.', 'So I only partly agree.', 'What I’d suggest is …']]
};
const partOf = id => Object.keys(PARTS).find(p => (MULTI[p] || []).some(x => x.id === id));
const CERT = `<svg class="ml-cert" viewBox="0 0 420 300" aria-hidden="true">
<g class="ml-paper"><rect x="96" y="26" width="290" height="206" rx="18" fill="#fff8e6"/><rect x="108" y="38" width="266" height="182" rx="11" fill="none" stroke="#e0ab35" stroke-width="2.500"/>
<path d="M241 56l22 8v14c0 13-9 21-22 26-13-5-22-13-22-26V64z" fill="#2a1a6b"/><path d="m232 79 7 7 13-14" fill="none" stroke="#ffc933" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<text x="241" y="134" text-anchor="middle" font-size="25" font-weight="700" fill="#2a1a6b">Multilevel</text><path d="M176 152h130M192 168h98" stroke="#d9c79a" stroke-width="6" stroke-linecap="round"/><path d="M134 199c12-14 17 9 27-3s13 6 24-2" fill="none" stroke="#2a1a6b" stroke-width="2.500" stroke-linecap="round"/></g>
<path d="m318 214-14 58 27-15 22 20 5-60z" fill="#d5293f"/><circle cx="338" cy="196" r="43" fill="#ffc933"/><circle cx="338" cy="196" r="33" fill="none" stroke="#a86f00" stroke-width="2.500" stroke-dasharray="3 5"/><text x="338" y="207" text-anchor="middle" font-size="31" font-weight="700" fill="#5b3a00">C1</text>
<rect x="14" y="238" width="78" height="62" rx="12" fill="#6d35ea"/><rect x="98" y="206" width="78" height="94" rx="12" fill="#c81d96"/><text x="53" y="278" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">B1</text><text x="137" y="262" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">B2</text></svg>`;
const mlBanner = (key, sub, extra = '') => banner(key, sub, extra).replace(/^<a.*?<\/a>/, '<a class="backlink" href="#multilevel">← Multilevel</a>');
const ORDER = ['1.1', '1.2', '2', '3'];
// Writing: bitta xat asosida Part 1.1 va 1.2, keyin Task 2 blog post (savollar multi-writing.js da)
const MW = window.ZA_MULTI_WRITING || [], MW_HELP = window.ZA_MULTI_HELP || {};
const MW_KINDS = [['both', 'Discuss both views', 'Ikki tomonlama fikr'], ['better', 'Is it better … or …?', 'Qaysi biri yaxshiroq'], ['should', 'Should …?', 'Shunday bo‘lishi kerakmi'], ['pros', 'Advantages and disadvantages', 'Afzallik va kamchiliklar']];
const helpHtml = k => MW_HELP[k] ? `<ol class="mw-help">${MW_HELP[k][1].map(([uz, en]) => `<li><b>${esc(uz)}</b><span lang="en">${esc(en)}</span></li>`).join('')}</ol>` : '';
// Yozishni o'rgatadigan darslar (multi-learn.js): tushuntirish, namuna bo'laklari tarjimasi bilan, mashq
const LEARN = window.ZA_MULTI_LEARN || [];
const learnRow = (x, i) => `<a class="lesson-row" href="#multilevel/writing/${x.id}"><span class="lesson-num${tests[x.id] >= PASS ? ' done' : ''}">${tests[x.id] >= PASS ? icon('check') : i + 1}</span><span class="grow"><b>${esc(x.t)}</b><small>${esc(x.uz)}</small></span><span class="row-go">${x.id in tests ? tests[x.id] + '%' : 'Ochish'}</span></a>`;
function learnPage(x) {
  const i = LEARN.indexOf(x), prev = LEARN[i - 1], next = LEARN[i + 1], two = (en, uz) => `<span lang="en">${esc(en)}</span><em>${esc(uz)}</em>`, set = MW.find(m => m.id === x.go), b = x.build;
  return `<a class="backlink" href="#multilevel/writing">← Multilevel · Writing</a><article class="guide k-writing">
  <div class="page-head"><div><h1>${i + 1}-dars. ${esc(x.t)}</h1><p>${esc(x.uz)}</p></div></div>
  <p class="guide-about">${esc(x.about)}</p>
  ${x.time ? `<h2 class="section-title">60 daqiqani qanday taqsimlaymiz</h2><div class="mw-time">${x.time.map(([t, m, d]) => `<div style="flex:${parseInt(m)}"><b>${esc(t)}</b><strong>${esc(m)}</strong></div>`).join('')}</div><ul class="mw-time-list">${x.time.map(([t, m, d]) => `<li><b>${esc(t)}:</b> ${esc(d)}</li>`).join('')}</ul><p class="muted small">Bu tavsiya. Mashq qilib, o‘zingizga qulay taqsimotni toping, lekin jami 60 daqiqadan oshmang.</p>` : ''}
  <h2 class="section-title">Qanday yoziladi</h2><ol class="guide-steps">${x.steps.map(([t, p]) => `<li><b>${esc(t)}</b><p>${esc(p)}</p></li>`).join('')}</ol>
  <h2 class="section-title">${esc(x.buildTitle)}</h2>${b.q ? `<div class="mw-q"><p lang="en">${esc(b.q)}</p><em>${esc(b.uz)}</em></div>` : ''}<div class="mw-build">${b.parts.map(([l, en, uz]) => `<div><b>${esc(l)}</b><p>${two(en, uz)}</p></div>`).join('')}</div>
  <p class="guide-why"><b>E’tibor bering:</b> ${esc(x.why)}</p>
  <h2 class="section-title">Foydali iboralar</h2><div class="mw-say">${x.say.map(([t, ...xs]) => `<div><h3>${esc(t)}</h3>${xs.map(([en, uz]) => `<p>${two(en, uz)}</p>`).join('')}</div>`).join('')}</div>
  <h2 class="section-title">Bunday emas, bunday yozing</h2><div class="guide-avoid">${x.avoid.map(([no, yes, why]) => `<div><p class="no">${esc(no)}</p><p class="yes">${esc(yes)}</p><small>${esc(why)}</small></div>`).join('')}</div>
  <h2 class="section-title">Tushunganingizni tekshiring</h2><section class="quiz" id="quiz" aria-label="Dars mashqi"></section>
  <div class="mw-go"><span><b>Endi o‘zingiz yozing</b><small>${set.no}-variant: ${esc(set.uz)}</small></span><a class="action sun" href="#multilevel/writing/${set.id}">${icon('writing')} Yozishni boshlash</a></div></article>
  <div class="watch-nav">${prev ? `<a class="action secondary" href="#multilevel/writing/${prev.id}">← Oldingi dars</a>` : '<span></span>'}${next ? `<a class="action secondary" id="nextLesson" href="#multilevel/writing/${next.id}">Keyingi dars →</a>` : '<a class="action secondary" href="#multilevel/writing">Hamma variantlar</a>'}</div>`;
}
function bindLearn(id) {
  const x = LEARN.find(x => x.id === id);
  if (x && $('quiz')) makeQuiz({id: x.id, t: x.t, open: true}, () => {}, () => {}).intro();
}
function multiWriting() {
  const next = MW.find(x => !x.tasks.some(t => writings[t.id])) || MW[0], fresh = LEARN.find(x => !(tests[x.id] >= PASS)), part = (no, title, what, time) => `<div class="mw-part"><b class="ml-num">${no}</b><span><strong>${title}</strong><em>${what}</em><small>${time}</small></span></div>`;
  return mlBanner('writing', 'Uchta topshiriq, jami 1 soat: ikkita email va bitta blog post.', `<span class="actions">${fresh ? `<a class="action sun" href="#multilevel/writing/${fresh.id}">${fresh === LEARN[0] ? 'O‘rganishdan boshlash' : 'Darsni davom ettirish'}</a>` : ''}<a class="action ${fresh ? 'secondary' : 'sun'}" href="#multilevel/writing/${next.id}">${next.no}-variantni yozish</a></span>`)
    + `<div class="mw-parts k-writing">${part('1.1', 'Do‘stga email', 'His-tuyg‘u va taklif, norasmiy uslubda', 'taxminan 50 so‘z · 10 daqiqa')}${part('1.2', 'Rahbariyatga email', 'O‘sha vaziyat, rasmiy uslubda', '120–150 so‘z · 20 daqiqa')}${part('2', 'Blog post', 'Fikr, sabab va misollar', '180–200 so‘z · 30 daqiqa')}</div>
    <h2 class="section-title">Avval o‘rganing</h2><div class="lesson-list">${LEARN.map(learnRow).join('')}</div>
    <h2 class="section-title">Andozalar</h2><div class="mw-helps">${Object.keys(MW_HELP).sort((a, b) => /^\d/.test(b) - /^\d/.test(a)).map(k => `<details class="mw-box"><summary>${esc(MW_HELP[k][0])}</summary>${helpHtml(k)}</details>`).join('')}</div>`
    + MW_KINDS.map(([k, en, uz]) => `<h2 class="section-title">Task 2: <span lang="en">${en}</span> <small class="mw-uz">${uz}</small></h2><div class="lesson-list">${MW.filter(x => x.kind === k).map(x => { const n = x.tasks.filter(t => writings[t.id]).length; return `<a class="lesson-row" href="#multilevel/writing/${x.id}"><span class="lesson-num${n === 3 ? ' done' : ''}">${n === 3 ? icon('check') : x.no}</span><span class="grow"><b lang="en">${esc(x.t)} <span class="mw-plus">+</span> ${esc(x.topic)}</b><small>${esc(x.uz)} haqidagi xat va blog post${n ? ` · ${n} / 3 yozildi` : ''}</small></span><span class="row-go">Ochish</span></a>`; }).join('')}</div>`).join('');
}
const ML = {
  writing: () => [MW, MW.filter(x => x.tasks.some(t => writings[t.id])).length, 'imtihon varianti', 'yozildi'],
  listening: () => { const xs = VIDEOS.filter(v => v.s === 'listening' && ['B1', 'B2', 'C1'].includes(v.l) && QUIZZES[v.id]); return [xs, xs.filter(v => tests[v.id] >= PASS).length, 'testli dars', 'topshirildi']; },
  reading: () => { const xs = READING.filter(r => ['B1', 'B2', 'C1'].includes(r.l)); return [xs, xs.filter(r => tests[r.id] >= PASS).length, 'matn va mashq', 'topshirildi']; }
};
const saidIn = p => MULTI[p].filter(x => spoken[x.id]).length;
const partRow = (p, full) => { const [t, uz, time, about] = PARTS[p], n = saidIn(p); return `<a class="ml-part" href="#multilevel/speaking/${p}"><b class="ml-num">${p}</b><span class="grow"><strong>${esc(uz)}</strong>${full ? `<em>${esc(about)}</em>` : ''}<small>${time}${full || n ? ` · ${n ? `${n} / ` : ''}${MULTI[p].length} ta mavzu${n ? ' aytildi' : ''}` : ` · ${MULTI[p].length} ta mavzu`}</small></span>${icon('play')}</a>`; };
function multiHome() {
  const all = ORDER.flatMap(p => MULTI[p]), next = all.find(x => !spoken[x.id]) || all[0], began = all.some(x => spoken[x.id]);
  const about = {writing: 'Yangi format: Part 1.1, Part 1.2 va blog post. Namuna va o‘qituvchi bahosi bilan.', listening: 'Suhbat, intervyu va ma’ruzalarni tinglab, tushunganingizni tekshiring.', reading: 'Har bir savol turi uchun strategiya, yangi matn va mashq.'};
  return hero('multilevel', 'Multilevel', 'Milliy sertifikat imtihoniga to‘rt ko‘nikma bo‘yicha tayyorlaning: gapiring, yozing, tinglang, o‘qing.', `<a class="action sun" href="#multilevel/speaking/${next.id}">${icon('speaking')} ${began ? 'Gapirishni davom ettirish' : 'Gapirishdan boshlash'}</a>`, CERT) + `
  <div class="ml-grid"><section class="ml-speaking k-speaking"><a class="ml-top" href="#multilevel/speaking"><span><h2>Speaking</h2><p>121 ta savol. Taymer bilan gapiring, ovozingizni eshiting, namuna bilan solishtiring.</p></span>${art('speaking')}</a><div class="ml-parts">${ORDER.map(p => partRow(p)).join('')}</div></section>
  <div class="ml-side">${['writing', 'listening', 'reading'].map(k => { const [xs, n, what, did] = ML[k](); return tile({href: '#multilevel/' + k, k: 'k-' + k, pic: art(k), title: SKILLS[k][0], p: about[k], left: `${xs.length} ta ${what}`, right: n ? `${n} tasi ${did}` : '', pct: percent(n, xs.length)}); }).join('')}</div></div><h2 class="section-title">Imtihon sinovi</h2>${examTiles('multilevel')}`;
}
function multiPage(a, b) {
  const basics = id => { const l = LESSONS.filter(x => x.id === id); return l.length ? `<h2 class="section-title">Boshlang‘ich dars</h2>${list(l)}` : ''; };
  const rows = (title, xs) => xs.length ? `<h2 class="section-title">${title}</h2><div class="lesson-list">${xs.join('')}</div>` : '';
  const row = (url, t, sub, done, n) => `<a class="lesson-row" href="${url}"><span class="lesson-num${done ? ' done' : ''}">${done ? icon('check') : n}</span><span class="grow"><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="row-go">Ochish</span></a>`;
  if (a === 'speaking') {
    const part = PARTS[b] ? b : partOf(b), x = part && MULTI[part].find(x => x.id === b);
    if (x) {
      const i = MULTI[part].indexOf(x), prev = MULTI[part][i - 1], next = MULTI[part][i + 1];
      return `<a class="backlink" href="#multilevel/speaking/${part}">← Multilevel Speaking · ${PARTS[part][0]}</a><div class="page-head"><div><h1>${part === '1.1' ? `${i + 1}-savol` : `<span lang="en">${esc(x.t)}</span>`}</h1><p>${esc(part === '1.1' ? PARTS[part][1] : x.uz)}</p></div></div><section class="quiz" id="quiz" aria-label="Gapirish mashqi"></section>
      <div class="watch-nav">${prev ? `<a class="action secondary" href="#multilevel/speaking/${prev.id}">← Oldingi</a>` : '<span></span>'}${next ? `<a class="action secondary" href="#multilevel/speaking/${next.id}">Keyingi →</a>` : `<a class="action secondary" href="#multilevel/speaking">Qismlarga qaytish</a>`}</div>${x.img ? '<p class="muted small">Rasmlar: Unsplash.</p>' : ''}`;
    }
    if (part) {
      const [t, uz, time, about] = PARTS[part];
      return head(`${t}: ${uz}`, about, '#multilevel/speaking', `<a class="action sun" href="#multilevel/speaking/${MULTI[part][Math.floor(Math.random() * MULTI[part].length)].id}">Tasodifiy savol</a>`) + `<div class="lesson-list">${MULTI[part].map((x, i) => row('#multilevel/speaking/' + x.id, x.t, `${part === '1.1' ? x.q[0][2] : x.uz} · ${time}`, spoken[x.id], i + 1)).join('')}</div>`;
    }
    return mlBanner('speaking', 'Imtihondagi to‘rt qism: savol, taymer, ovoz yozish va tabiiy namuna javob.') + basics('multi29') + `<h2 class="section-title">Imtihon qismlari</h2><div class="ml-parts wide k-speaking">${ORDER.map(p => partRow(p, true)).join('')}</div>`;
  }
  if (a === 'writing') { const x = LEARN.find(x => x.id === b); return x ? learnPage(x) : multiWriting(); }
  if (a === 'listening') return mlBanner('listening', 'Tinglab tushunish: B1 dan C1 gacha.') + basics('multi26') + `<h2 class="section-title">Testli videodarslar</h2><div class="video-grid">${ML.listening()[0].map((v, i) => videoCard(v, i + 1)).join('')}</div>`;
  if (a === 'reading') return mlBanner('reading', 'O‘qib tushunish: strategiya, matn va mashqlar, B1 dan C1 gacha.') + basics('multi27') + rows('Darslar', ML.reading()[0].map((r, i) => row('#reading/' + r.id, r.s, `${r.l} · ${r.t}`, tests[r.id] >= PASS, i + 1)));
  return multiHome();
}
function bindMulti(id) {
  const part = partOf(id), x = part && MULTI[part].find(x => x.id === id);
  if (!x || !$('quiz')) return;
  const all = MULTI[part], next = all[all.indexOf(x) + 1];
  const items = x.q.map(([sec, en, uz, sample]) => ({id: x.id, title: x.t, en, uz, sec, sample, prep: {'1.1': 5, '1.2': 0}[part] ?? 60, kind: `${PARTS[part][0]} · ${PARTS[part][1]}`, img: x.img, cap: x.cap, for: x.for, against: x.against}));
  const speaker = makeSpeaker($('quiz'), items, {say: PARTS[part][4], after: next ? 'Keyingi mavzu' : 'Tugatish', finish: () => { location.hash = '#multilevel/speaking/' + (next ? next.id : part); }});
  closeSpeaker = speaker.close;
  speaker.begin();
}

/* ---------- Boshqa bo'limlar ---------- */
const BOOKS = [['Primary Grade 1', '/primary-grade1/'], ['Primary Grade 2', '/primary-grade2/'], ['Primary Grade 3', '/primary-grade3/'], ['Primary Grade 4', '/primary-grade4/'], ['Primary Grade 5', '/primary-grade5/'], ['Smart Textbook 5', '/smart-textbook-grade5/'], ['Smart Textbook 6', '/smart-textbook-grade6/'], ['Smart Textbook 7', '/smart-textbook-grade7/'], ['Smart Textbook 8', '/smart-audio-textbook/'], ['Smart Textbook 9', '/smart-textbook-grade9/'], ['Smart Textbook 10', '/smart-textbook-grade10/'], ['Smart Textbook 11', '/smart-textbook-grade11/'], ['Smart Club', '/smart-club/'], ['Smart Club 5–6', '/smart-club-56/']];
const CAMBRIDGE = [['A1', 'Beginner Listening', ''], ['A2', 'KET · A2 Key', 'key'], ['B1', 'PET · B1 Preliminary', 'preliminary'], ['B2', 'FCE · B2 First', 'first'], ['C1', 'CAE · C1 Advanced', 'advanced']];
const LISTENING_LINKS = {B2: 'https://engexam.info/fce-listening-practice-tests/', C1: 'https://engexam.info/cae-listening-practice-tests/'};
// KET va PET testlari tashqi saytda ochiladi (ko‘chirilmagan). Shu qurilmada ochilgan testlar belgilab boriladi.
const EXTERNAL = {A2: ['ket', 'KET', 44], B1: ['pet', 'PET', 36]};
const externalUrl = (level, n) => `https://englishpracticetest.net/practice-${EXTERNAL[level][0]}-${level.toLowerCase()}-listening-test-${String(n).padStart(2, '0')}-with-answers-and-audioscripts/`;
let opened = read('zea-student-opened', []);
function externalList(level) {
  const [key, name, count] = EXTERNAL[level], rows = Array.from({length: count}, (_, i) => i + 1);
  const seen = n => opened.includes(`${key}-${n}`), next = rows.find(n => !seen(n));
  return `<div class="panel-student"><h2>${count} ta ${name} testi</h2><p>Testni bosing, u yangi oynada ochiladi. Audio, 25 ta savol va javoblar o‘sha sahifada. Ishlab bo‘lgach, shu yerga qaytib, keyingisini oching.</p>${next ? `<a class="action sun" data-ext="${key}-${next}" href="${externalUrl(level, next)}" target="_blank" rel="noopener noreferrer">${next}-testni ochish ↗</a>` : ''}</div>
  <div class="ext-grid">${rows.map(n => `<a class="lesson-row" data-ext="${key}-${n}" href="${externalUrl(level, n)}" target="_blank" rel="noopener noreferrer"><span class="lesson-num${seen(n) ? ' done' : ''}">${seen(n) ? icon('check') : n}</span><span class="grow"><b>${name} test ${n}</b><small>${seen(n) ? 'Ochilgan' : '25 savol'}</small></span><span class="row-go">↗</span></a>`).join('')}</div>
  <p class="muted small">Testlar manbasi: <a href="https://englishpracticetest.net/" target="_blank" rel="noopener noreferrer">englishpracticetest.net</a>. Cambridge’ning rasmiy namunalari pastda.</p>`;
}
const markOpened = e => {
  const a = e.target.closest('[data-ext]');
  if (!a || (e.type === 'auxclick' && e.button !== 1) || opened.includes(a.dataset.ext)) return;
  opened.push(a.dataset.ext);
  store('zea-student-opened', opened);
  // Havola avval ochilsin, keyin ro‘yxat yangilanadi
  setTimeout(() => { if (['listening', 'general'].includes(route()[0])) { const y = scrollY; render(); scrollTo({top: y, behavior: 'instant'}); } }, 0);
};
main.addEventListener('click', markOpened);
main.addEventListener('click', e => { const b = e.target.closest('[data-jump]'); if (b) $(b.dataset.jump)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
main.addEventListener('auxclick', markOpened);

// Darajalar xaritasi: har bir orol General English'ning shu darajasini ochadi
const STOPS = [[8, 58], [25, 40], [42, 60], [59, 34], [76, 50], [92, 18]];
// Har darajada qancha dars bajarilgan (video va matnli darslar), 0 dan 1 gacha. Daraja testi yuqoriroq daraja bergan bo'lsa, pastdagilari ham o'tilgan
const levelShare = l => { const vs = VIDEOS.filter(v => v.l === l), ts = TEXTS.filter(x => x.l === l); return (vs.filter(v => watched[v.id]).length + ts.filter(textDone).length) / (vs.length + ts.length); };
const levelPassed = l => levelShare(l) >= .8 || !!placement && LEVELS.indexOf(l) < LEVELS.indexOf(placement.study);
const levelNow = () => LEVELS.find(l => !levelPassed(l)) || 'C1';
function bindMap() {
  const nav = main.querySelector('.map');
  if (!nav || !window.ZA_3D) return;
  const css = i => getComputedStyle(nav.querySelector('.lv' + i)).getPropertyValue('--c').trim();
  try { ZA_3D.levelMap(nav, LEVELS.map((l, i) => ({share: levelShare(l), lit: levelPassed(l), color: css(i)})), LEVELS.indexOf(levelNow())); } catch { nav.classList.remove('three'); }
}
function levelMap() {
  const d = STOPS.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = STOPS[i - 1], m = (px + x) / 2; return `C${m} ${py} ${m} ${y} ${x} ${y}`; }).join('');
  const current = levelNow();
  return `<nav class="map" aria-label="Darajalar xaritasi"><svg class="map-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i>
  <svg class="balloon" viewBox="0 0 80 110" aria-hidden="true"><path d="M40 4c22 0 34 15 34 33 0 17-16 29-25 41H31C22 66 6 54 6 37 6 19 18 4 40 4z" fill="#ff4f9a"/><path d="M40 4c10 0 15 15 15 33 0 17-6 29-10 41H35c-4-12-10-24-10-41C25 19 30 4 40 4z" fill="#ffd23f"/><path d="M33 80v10M47 80v10" stroke="#fff" stroke-width="2"/><rect x="29" y="89" width="22" height="16" rx="4" fill="#a4501b"/></svg>
  ${STOPS.map(([x, y], i) => { const l = LEVELS[i], vs = VIDEOS.filter(v => v.l === l), n = vs.filter(v => watched[v.id]).length, done = Math.round(levelShare(l) * 100); return `<a class="stop lv${i}${l === current ? ' here' : ''}" style="left:${x}%;top:${y}%" href="#general/${l}" aria-label="${l}, ${LEVEL_NAMES[i]}: ${vs.length} video, ${n} ko‘rildi"><span class="coin">${l}</span><span class="stop-name">${LEVEL_NAMES[i]}${done ? ` · ${done}%` : ''}</span></a>`; }).join('')}<span class="map-turn"><button type="button" data-turn="-1" aria-label="Xaritani chapga aylantirish">‹</button><button type="button" data-turn="1" aria-label="Xaritani o‘ngga aylantirish">›</button></span></nav>`;
}

// Top 5: tepadagi tugma bosilganda oynada ochiladi, ro'yxat serverdan keladi
let topList = null, topAt = 0;
const TOP_LABEL = `<svg viewBox="40 6 124 108" aria-hidden="true">${ART.olympiad}</svg><span>Top 5 Students</span>`;
function topHtml(failed) {
  const rows = topList?.length ? `<ol class="top-list">${topList.map((s, i) => `<li class="t${i + 1}"><span class="top-no${i < 3 ? ' medal' : ''}">${i + 1}</span><b>${esc(s.name)}</b><span class="top-xp"><b>${s.xp}</b> ball</span></li>`).join('')}</ol>`
    : `<p class="top-wait" role="status">${failed ? 'Ro‘yxatni hozir ochib bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.' : topList ? 'Hali hech kim ball yig‘magan. Birinchi bo‘ling!' : 'Ro‘yxat yuklanmoqda…'}</p>`;
  return `<div class="top-box"><button type="button" class="top-close" id="topClose" aria-label="Yopish">×</button><div class="top-stage" id="topStage" hidden><i>1</i><i>2</i><i>3</i></div><div class="top-head"><svg viewBox="40 6 124 108" aria-hidden="true">${ART.olympiad}</svg><div><h2>Top 5 Students</h2><p>Eng ko‘p ball yig‘gan o‘quvchilar</p></div></div>
  ${rows}
  <p class="top-foot">${user ? `Sizning ballingiz: <b>${xp()}</b>. ` : ''}Test 15, mashq 10, videodars 5 ball beradi. ${user ? '' : '<button type="button" id="topJoin">Ism bilan kiring</button> va reytingga qo‘shiling.'}</p></div>`;
}
function openTop() {
  const d = $('login');
  const draw = failed => {
    d.innerHTML = topHtml(failed);
    $('topClose').onclick = () => d.close();
    try { if (window.ZA_3D?.trophies($('topStage'))) { $('topStage').hidden = false; d.querySelector('.top-box').classList.add('three'); } } catch {}
    if ($('topJoin')) $('topJoin').onclick = askName;
  };
  draw();
  if (!d.open) d.showModal();
  if (Date.now() - topAt < 60000) return;
  // Ro'yxat kelguncha oyna yopilgan yoki unda kirish oynasi ochilgan bo'lishi mumkin
  const redraw = failed => { if (d.open && d.querySelector('.top-box')) draw(failed); };
  fetch('/api/top').then(r => r.ok ? r.json() : Promise.reject()).then(x => { topList = x.top; topAt = Date.now(); redraw(); }).catch(() => redraw(true));
}


function homePage() {
  const video = VIDEOS.find(v => v.id === lastVideo);
  const lesson = LESSONS.find(l => l.id === last);
  const resume = video ? ['#video/' + video.id, video.t] : lesson ? ['#lesson/' + lesson.id, lesson.title] : null;
  return `<section class="hero-student"><div class="hero-text"><h1>Ingliz tili sayohatiga chiqamiz!</h1><p>${VIDEOS.length} ta videodars, o‘yin-testlar va yulduzlar. Darajangizni xaritadan tanlang.</p><div class="actions"><a class="action sun" href="${resume ? resume[0] : '#general/A0'}">${icon('play')} ${resume ? 'Davom ettirish: ' + esc(resume[1]) : 'Noldan boshlash'}</a><a class="action ghost" href="#placement">${placement ? 'O‘qish rejam' : 'Darajamni aniqlash'}</a></div></div>${levelMap()}</section><button type="button" class="top-open wide" data-top>${TOP_LABEL}</button>${placementCard()}${doneVideos() ? '' : '<a class="help-strip" href="#help"><span>' + icon('help') + '<b>Saytda birinchi martamisiz?</b> Video ko‘rishdan testgacha hammasi 7 qadamda tushuntirilgan.</span><span class="row-go">Qo‘llanmani ochish</span></a>'}${stats()}
  <h2 class="section-title">Bugun nimani o‘rganamiz?</h2>${skillGrid()}
  <h2 class="section-title">Imtihon va qo‘shimcha materiallar</h2>${tiles([
    {href: '#ielts', k: 'k-reading', pic: art('ielts'), title: 'IELTS', p: 'Olti ko‘nikma bo‘yicha imtihonga tayyorgarlik.'},
    {href: '#multilevel', k: 'k-grammar', pic: CERT, title: 'Multilevel', p: 'Milliy sertifikatga to‘rt ko‘nikma bo‘yicha tayyorlanish.'},
    {href: '#olympiad', k: 'k-speaking', pic: art('olympiad'), title: 'Olympiad & Competition', p: 'Tuman va viloyat testlari, xalqaro tanlovlar.'},
    {href: '#sat', k: 'k-vocabulary', pic: art('sat'), title: 'SAT Preparation', p: 'Reading, Grammar, Vocabulary, savollar banki va mock test.'},
    {href: '#listening', k: 'k-listening', pic: art('listening'), title: 'Listening Library', p: 'Beginner, KET, PET, FCE va CAE testlari.'},
    {href: '#textbooks', k: 'k-writing', pic: art('textbooks'), title: 'Smart Textbook', p: `${BOOKS.length} ta interaktiv maktab darsligi.`},
    {href: '#tests', k: 'k-red', pic: art('tests'), title: 'Interactive Tests', p: '31 ta test to‘plami, taymer va javoblar tahlili.'}], 'three')}`;
}

// IELTS: olti ko'nikma. Darslar umumiy ro'yxatdan imtihonga mos (B2–C1) qilib saralanadi.
const IELTS = {
  grammar: ['Fikrni aniq va murakkab gaplar bilan aytish uchun B2–C1 grammatikasi.'],
  vocabulary: ['Akademik so‘zlar, birikmalar va imtihonda ko‘p uchraydigan mavzular.'],
  listening: ['Tez nutq, turli aksentlar, ma’ruza va suhbatlarni tushunish.', 'ielts22'],
  reading: ['Har bir savol turi uchun strategiya: headings, True / False / Not Given, summary.', 'ielts23'],
  speaking: ['Part 1, 2 va 3: taymer bilan gapiring, ovozingizni eshiting.', 'ielts25'],
  writing: ['Task 1 va Task 2: tuzilishi, akademik uslub va tabiiy namunalar.', 'ielts24']
};
const ieltsItems = k => {
  if (k === 'reading') return READING.filter(r => ['B1', 'B2', 'C1'].includes(r.l));
  const skip = /fce|cae|cv-and|writing-a-re|job-interview/;
  return videosOf(k).filter(v => ['B2', 'C1'].includes(v.l) && !skip.test(v.id)).sort((a, b) => /ielts/.test(b.id) - /ielts/.test(a.id));
};
// Ko'nikmadagi matnli material: soni, nomi, natija kalitlari, "Boshlash" ochadigan sahifa
const IELTS_TEXTS = {
  grammar: [40, 'mavzu', ['ig', 'gm2'], '/ielts-grammar/'],
  vocabulary: [60, 'mavzu', ['iv', 'vm2', 'vm3'], '/ielts-vocabulary/'],
  listening: [PACKS.il?.t.length || 0, 'to‘liq test', ['il'], '/ielts-tests/listening-1.html'],
  reading: [48 + ['rp1', 'rp2', 'rp3'].reduce((n, id) => n + (PACKS[id]?.t.length || 0), 0), 'passage testi', ['ir1', 'ir2', 'rp1', 'rp2', 'rp3']],
  speaking: [20, 'mavzu', [], '/ielts-tests/speaking-topics.html'],
  writing: [PACKS.iw?.t.length || 0, 'to‘liq test', ['iw'], '/ielts-tests/writing-task-2.html']
};
const ieltsGuides = () => ['guide-ielts-both-views', 'guide-problem-solution', 'guide-opinion-essay', 'guide-for-and-against'].map(id => GUIDES.find(g => g.id === id)).filter(Boolean);
function examPage(k) {
  const done = x => x.q ? readDone(x) : watched[x.id];
  if (!SKILLS[k]) return hero('ielts', 'IELTS', 'Olti ko‘nikma bo‘yicha tayyorgarlik. Eng qiynalgan ko‘nikmangizdan boshlang.')
    + tiles(Object.keys(IELTS).map(s => { const xs = ieltsItems(s), [count, what, ids] = IELTS_TEXTS[s], n = xs.filter(done).length + ids.reduce((sum, id) => sum + didOf(id), 0); return {href: '#ielts/' + s, k: 'k-' + s, pic: art(s), title: SKILLS[s][0], p: IELTS[s][0], left: `${count} ${what} · ${xs.length} ${s === 'reading' ? 'dars' : 'video'}`, right: n ? `${n} bajarildi` : '', pct: percent(n, xs.length + (ids.length ? count : 0))}; })) + '<h2 class="section-title">Imtihon sinovi</h2>' + examTiles('ielts');
  const xs = ieltsItems(k), next = xs.find(x => !done(x)) || xs[0], first = LESSONS.filter(l => l.id === IELTS[k][1]);
  const block = (title, html) => `<h2 class="section-title">${title}</h2>${html}`;
  return banner(k, IELTS[k][0], k === 'reading' ? `<a class="action sun" href="#reading/${next.id}">${xs.some(done) ? 'Davom ettirish' : 'Boshlash'}</a>` : `<span class="actions"><a class="action sun" href="${IELTS_TEXTS[k][3]}">Boshlash</a>${toVideos}</span>`).replace(/^<a.*?<\/a>/, '<a class="backlink" href="#ielts">← IELTS</a>')
    // 1. O'rganish
    + (IELTS_MASTERS[k] ? block('Mavzular to‘plami', `<div class="${IELTS_MASTERS[k].length > 1 ? 'masters' : ''}">${IELTS_MASTERS[k].map(m => masterCard(k, m)).join('')}</div>`) : '')
    + (k === 'reading' ? block('Strategiya va mashqlar', `<div class="lesson-list">${xs.map((r, i) => readRow(r, i + 1)).join('')}</div>`) : '')
    + (k === 'reading' ? block("Reading qo‘llanmasi", tiles([{href: "/ielts-tests/reading-maximiser.html", k: "k-reading", pic: cover("RM"), title: "Reading Maximiser", p: "O‘qish strategiyalari, 100 ta mashq va namuna matnlar — o‘zbekcha izoh bilan."}], "pair")) : '')
    + (k === 'speaking' ? block('Mavzular bo‘yicha gapirish', tiles([{href: '/ielts-tests/speaking-topics.html', k: 'k-speaking', pic: cover('20'), title: 'IELTS Speaking Topics', p: '20 ta mavzu: Part 1, 2, 3 savollari, tayyor iboralar, namuna javob va ovoz yozish.'}], 'pair')) : '')
    + (k === 'writing' ? block('Yozishni o‘rgatadigan qo‘llanmalar', tiles([
      {href: '/ielts-tests/writing-task-1.html', k: 'k-listening', pic: cover('T1'), title: 'Task 1 Masterclass', p: 'Grafik, jadval, xarita va jarayon: tuzilish, lug‘at, namunalar.'},
      {href: '/ielts-tests/writing-task-2.html', k: 'k-vocabulary', pic: cover('T2'), title: 'Task 2 Masterclass', p: 'Insho turlari, lug‘at, grammatika va namunaviy insholar.'},
      {href: '/ielts-tests/writing-masterclass.html', k: 'k-reading', pic: cover('IW'), title: 'Writing Masterclass', p: 'Bosqichma-bosqich darslar va yozish mashqlari.'},
      {href: '/ielts-tests/writing-workbook.html', k: 'k-speaking', pic: cover('WB'), title: 'Writing Skills Workbook', p: 'Interaktiv ish daftari: mashqlar, yozuvlar va javoblar.'}], 'pair two')) : '')
    + (k === 'writing' ? block('Insho qo‘llanmalari', `<div class="lesson-list">${ieltsGuides().map(guideRow).join('')}</div>`) : '')
    + (first.length && k !== 'reading' ? block('Qisqa kirish darsi', list(first)) : '')
    + (k === 'writing' ? block('Qo‘shimcha', tiles([{href: '/books/ielts-writing-task2.pdf', k: 'k-writing', pic: cover('PDF'), title: 'Writing Task 2', p: 'Insho yozish qo‘llanmasi.'}])) : '')
    // 2. Testlar
    + (k === 'reading' ? block('Passage testlari', tiles([1, 2].map(n => { const did = Object.keys(tests).filter(t => t.startsWith(`ir${n}-`)).length; return {href: `/ielts-passage-${n}/`, k: n === 1 ? 'k-listening' : 'k-grammar', pic: `<b class="cover">P${n}</b>`, title: `Reading Passage ${n}`, p: 'Har biri 20 daqiqa: matn, savollar, o‘zbekcha izoh va lug‘at.', left: '24 ta test', right: did ? `${did} bajarildi` : '', pct: percent(did, 24)}; }), 'pair')) : '')
    + (k === 'reading' ? '<div class="pack-boxes">' + [['rp1', 'Passage 1'], ['rp2', 'Passage 2'], ['rp3', 'Passage 3']].map(([id, t]) => packBox(`${t} · yangi matnlar`, `${PACKS[id].t.length} ta test${didOf(id) ? ` · ${didOf(id)} bajarildi` : ''}`, pack(id, '20 daqiqa · matn va savollar yonma-yon'))).join('') + '</div>' : '')
    + (k === 'listening' ? block('To‘liq Listening testlari', '<p class="note">Har birida 4 qism, 40 ga yaqin savol va audio bor. Quloqchin taqing, audio bir marta eshitiladi deb ishlang.</p>' + pack('il', 'Audio · 4 qism · javoblar tahlili')) : '')
    + (k === 'writing' ? block('To‘liq Writing testlari', '<p class="note">Task 1 va Task 2 birga, 60 daqiqa. Matningizni o‘zingizda saqlab oling, keyin reja va namuna bilan solishtiring.</p>' + pack('iw', 'Task 1 + Task 2 · 60 daqiqa · namuna javob')) : '')
    + (['listening', 'reading'].includes(k) ? block('Ikki ko‘nikma birga', packGrid([['/ielts-tests/full-1.html', 'Listening + Reading Full Test', '80 savol · audio 38 daqiqa, Reading 60 daqiqa', 'if-1', icon('tests')]])) : '')
    // 3. Videolar
    + (k === 'reading' ? '' : '<div id="videos">' + block('Videodarslar', `<div class="video-grid">${xs.map((v, i) => videoCard(v, i + 1)).join('')}</div>`) + '</div>')
    + packVideos(k);
}

/* ---------- Olimpiada va SAT ---------- */
const OLYMP_VIDEO = {9: 'g1a_TsEisIE', 10: 'pjlHjANzJdA', 11: 'yvPkQnuGhGQ'};
const YEARS = {t: [2026, 2025, 2024, 2023, 2022, 2021], v: [2025, 2024, 2023, 2022]};
// Xalqaro tanlovlar: nomi, nima haqida, rasmiy sayt
const CONTESTS = [
  ['HIPPO English Olympiad', 'Ingliz tili ko‘nikmalari bo‘yicha xalqaro olimpiada', 'https://hippo-thecontest.org/'],
  ['Spelling Bee International', 'So‘zlarni to‘g‘ri yozish va lug‘at', 'https://spellingbeeinternational.com/'],
  ['English Olympiad (ELO)', 'Xalqaro ingliz tili tanlovi', 'https://www.englisholympiad.net/'],
  ['KGL English Olympiad', 'CEFR darajalari asosidagi tanlov', 'https://www.kglcontest.org/'],
  ['TeenEagle', 'Ingliz tili va tanqidiy fikrlash', 'https://teeneagle.org/english-online'],
  ['World Scholar’s Cup', 'Debat, yozish va jamoaviy bellashuv', 'https://scholarscup.org/'],
  ['Jane Austen English Olympiad', 'Umumiy ingliz tili bilimi', 'https://janeaustenolympiad.com/'],
  ['ESOLIO', 'Ingliz tili ona tili bo‘lmaganlar uchun', 'https://esolio.org/'],
  ['IELO', 'Xalqaro ingliz tili olimpiadasi', 'https://ienglo.com/'],
  ['Scripps Spelling Bee', 'Spelling uchun tayyor mashqlar', 'https://www.spellingbee.com/']
];
function olympiadPage(a) {
  const did = g => didOf('ol' + g);
  if (['9', '10', '11'].includes(a)) {
    const row = (kind, name, meta) => YEARS[kind].map((y, i) => [`/olympiad/${a}-${name}-${y}.html`, `${y}-yil`, meta, `ol${a}-${kind}${y}`, String(y).slice(2)]);
    return head(`${a}-sinf olimpiadasi`, 'Yilni tanlang, vaqt belgilab ishlang, oxirida har bir javob izohini o‘qing.', '#olympiad')
      + '<h2 class="section-title">Tuman bosqichi</h2>' + packGrid(row('t', 'tuman', '30 savol · o‘zbekcha izoh'))
      + '<h2 class="section-title">Viloyat bosqichi</h2>' + packGrid(row('v', 'viloyat', 'Reading, Grammar & Vocabulary'))
      + '<h2 class="section-title">Viloyat 2026</h2>' + packGrid([[`/olympiad/${a}-viloyat-2026.pdf`, 'Test va javoblari', 'PDF kitobcha', '', icon('file')], ['https://www.youtube.com/watch?v=' + OLYMP_VIDEO[a], 'Video yechim', 'Fan olimpiadalari markazi, YouTube', '', icon('play')]])
      + '<p class="note">Javob kalitlari mustaqil tahlil asosida tuzilgan, rasmiy kalit emas.</p>';
  }
  if (a === 'prep') return head('Olimpiadaga tayyorgarlik', 'Avval mavzularni takrorlang, keyin aralash testlarni ishlang.', '#olympiad')
    + '<h2 class="section-title">Destination: mavzular va testlar</h2>' + packGrid(DEST.map(([id, t, n], i) => { const d = didOf('od-' + id); return [`/olympiad/destination-${id}.html`, t, `${n} ta bo‘lim · qoida, mashq va testlar${d ? ` · ${d} bajarildi` : ''}`, '', t.split(' ')[1]]; }))
    + '<h2 class="section-title">Aralash olimpiada testlari</h2>' + pack('op');
  if (a === 'world') return head('Xalqaro tanlovlar', 'Qatnashishdan oldin yosh, to‘lov va O‘zbekistondan ishtirok shartlarini rasmiy saytdan tekshiring.', '#olympiad')
    + packGrid(CONTESTS.map(([t, p, u], i) => [u, t, p, '', i + 1]));
  return hero('olympiad', 'Olympiad & Competition', 'Tuman va viloyat bosqichlari testlari, tayyorgarlik mashqlari va xalqaro tanlovlar.')
    + tiles([9, 10, 11].map((g, i) => ({href: '#olympiad/' + g, k: ['k-reading', 'k-vocabulary', 'k-speaking'][i], pic: cover(g), title: `${g}-sinf`, p: 'Tuman 2021–2026 va Viloyat 2022–2026.', left: '10 ta test, PDF va video', right: did(g) ? `${did(g)} bajarildi` : '', pct: percent(did(g), 10)})), 'three')
    + '<h2 class="section-title">Tayyorgarlik</h2>' + tiles([
      {href: '#olympiad/prep', k: 'k-grammar', pic: art('grammar'), title: 'Mashq testlari', p: 'Aralash olimpiada testlari va Destination mavzulari.', left: `${PACKS.op.t.length + DEST.length} ta to‘plam`},
      {href: '#olympiad/world', k: 'k-writing', pic: art('olympiad'), title: 'Xalqaro tanlovlar', p: 'HIPPO, Spelling Bee, TeenEagle va boshqalar.', left: `${CONTESTS.length} ta tanlov`}], 'pair');
}
const SAT = [
  ['/sat/reading.html', 'k-reading', 'reading', 'SAT Reading', '10 bob: ikki tilda dars va har birida 30 ta test.', 'sr', 10, 'bob'],
  ['/sat/grammar.html', 'k-grammar', 'grammar', 'SAT Grammar', '12 bob: qoida, misol, o‘zbekcha izoh va 30 talik testlar.', 'sg', 12, 'bob'],
  ['/sat/vocabulary.html', 'k-vocabulary', 'vocabulary', 'SAT Power Vocab', 'So‘zlar o‘zbekcha ma’nosi bilan, kartochkalar va 300 ta savol.', 'sv', 10, 'bob'],
  ['/sat/question-bank.html', 'k-listening', 'tests', 'SAT Question Bank', '938 ta Reading & Writing savoli: mavzu va qiyinlik bo‘yicha.', 'sb', 10, 'mavzu']
];
function satPage() {
  const mock = tests['sm-1'];
  return hero('sat', 'SAT Preparation', 'Digital SAT Reading & Writing: avval darslar, keyin savollar banki, oxirida mock test.')
    + tiles(SAT.map(([href, k, pic, title, p, id, n, w]) => ({href, k, pic: art(pic), title, p, left: `${n} ta ${w}`, right: didOf(id) ? `${didOf(id)} bajarildi` : '', pct: percent(didOf(id), n)})), 'pair two')
    + '<h2 class="section-title">Imtihon sinovi</h2>' + tiles([{href: '/sat/mock-1.html', k: 'k-red', pic: cover('800'), title: 'SAT Mock Test 1', p: 'Ikki modul, 54 savol, 64 daqiqa. Oxirida ball va javoblar tahlili.', left: mock === undefined ? 'Reading & Writing' : 'Eng yaxshi natija', right: mock === undefined ? '' : mock + '%', pct: mock ?? 0}], 'pair')
    + '<p class="note">Bu mustaqil tayyorgarlik materiallari, College Board bilan rasmiy aloqasi yo‘q. Rasmiy bepul testlar: <a href="https://bluebook.collegeboard.org/" target="_blank" rel="noopener noreferrer">Bluebook ↗</a></p>';
}

function listeningPage(level) {
  if (!level) return hero('listening', 'Listening Library', 'Darajangizni tanlang: qisqa audiolardan Cambridge imtihon testlarigacha.')
    + tiles(CAMBRIDGE.map(([l, t]) => { const n = EXTERNAL[l]?.[2], did = n ? opened.filter(x => x.startsWith(EXTERNAL[l][0] + '-')).length : 0; return {href: LISTENING_LINKS[l] || '#listening/' + l, k: 'lv' + LEVELS.indexOf(l), pic: cover(l), title: t.replace(/ · .*/, ''), uz: t.split(' · ')[1] || '', p: n ? 'Audio, savollar va javoblar.' : LISTENING_LINKS[l] ? 'Audio, testlar va javoblar. Tashqi saytda ochiladi.' : 'Qisqa audio mashqlar.', left: n ? `${n} ta test` : '', right: did ? `${did} ochildi` : '', pct: n ? percent(did, n) : null}; }), 'three');
  const v = CAMBRIDGE.find(x => x[0] === level), link = LISTENING_LINKS[level];
  return head(v?.[1] || 'Listening', 'Savollarni o‘qing, tinglang, keyin javoblarni tekshiring.', '#listening')
    + (link ? `<div class="panel-student"><h2>${esc(v?.[1] || 'Listening')} practice</h2><p>Audio, savollar va javoblar tashqi saytda ochiladi.</p><a class="action" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Listening testlari ↗</a></div>` : '')
    + (EXTERNAL[level] ? externalList(level) : '')
    + list(LESSONS.filter(l => l.skill === 'listening' && l.level === level))
    + (v?.[2] ? `<h2 class="section-title">Cambridge rasmiy tayyorlov</h2><div class="panel-student"><p>Rasmiy namunaviy testlar va audiolar manbasi. Materiallar Cambridge saytida ochiladi.</p><a class="action" href="https://www.cambridgeenglish.org/exams-and-tests/qualifications/${v[2]}/preparation/" target="_blank" rel="noopener noreferrer">Rasmiy materiallar ↗</a></div>` : '');
}

function lessonPage(l) {
  const back = l.skill === 'listening' ? '#listening/' + l.level : l.skill === 'ielts' ? '#ielts/' + ({ielts22: 'listening', ielts23: 'reading', ielts24: 'writing', ielts25: 'speaking'}[l.id] || '') : l.skill === 'multi' ? '#multilevel' : `#general/${l.skill}/${l.level}`;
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
  return hero('progress', 'Natijalarim', user ? `${user.first} ${user.last}. Natijalaringiz hisobingizda saqlanadi.` : 'Natijalar hozir faqat shu qurilmada. Saqlab qolish uchun ism va familiya bilan kiring.') + stats() + placementCard()
    + `<h2 class="section-title">Ko‘nikmalar bo‘yicha</h2><div class="panel-student">${Object.keys(SKILLS).filter(k => videosOf(k).length).map(k => { const vs = videosOf(k), n = vs.filter(v => watched[v.id]).length; return `<a class="skill-line" href="#general/${k}"><b>${SKILLS[k][0]}</b>${meter(percent(n, vs.length))}<span>${n} / ${vs.length}</span></a>`; }).join('')}<a class="skill-line" href="#general/reading"><b>Reading</b>${meter(percent(READING.filter(readDone).length, READING.length))}<span>${READING.filter(readDone).length} / ${READING.length}</span></a></div>`
    + (seen.length ? `<h2 class="section-title">Ko‘rilgan videolar</h2><div class="video-grid">${seen.map(v => videoCard(v, 0)).join('')}</div>` : '')
    + (writingRows() ? `<h2 class="section-title">Yozma ishlarim</h2><div class="lesson-list">${writingRows()}</div>` : '')
    + `<h2 class="section-title">Ishlangan darslar</h2>${LESSONS.some(l => progress[l.id]) ? list(LESSONS.filter(l => progress[l.id])) : '<p class="note">Hali dars ishlanmagan.</p>'}`;
}

/* ---------- Sahifani chizish ---------- */
function updateSide() {
  const n = doneLessons() + doneVideos() + READING.filter(readDone).length;
  $('sideProgress').textContent = n;
  $('sideBar').style.width = percent(n, allLessons() + VIDEOS.length + READING.length) + '%';
}

let hub = null;
/* Asoschi haqida: matn va rasm zuxriddin-academy.uz saytidan */
function founderPage() {
  const facts = [['13 years', 'Teaching experience', '13 yillik o‘qituvchilik tajribasi'], ['International', 'English language certificate', 'Xalqaro ingliz tili sertifikati'], ['National', 'English language certificate', 'Milliy ingliz tili sertifikati'], ['70%', 'Salary supplement certificate', '70% ustama sertifikati'], ['Highest', 'Teaching qualification category', 'Oliy malaka toifasi']];
  const goals = [['play', 'Make lessons interactive', 'Darslarni interaktiv qilish'], ['check', 'Simplify teachers’ work', 'O‘qituvchilar ishini yengillashtirish'], ['star', 'Inspire student motivation', 'O‘quvchilarni ilhomlantirish']];
  const both = ([en, uz]) => `<span lang="en">${en}</span><small lang="uz">${uz}</small>`;
  return `<section class="founder"><img src="/assets/founder.jpg" alt="Meliboyev Zuxriddin" width="640" height="640"><div>
    <h1>Meliboyev Zuxriddin</h1>
    <p class="founder-role" lang="en">English Teacher &amp; Founder of Zuxriddin English Academy</p>
    <p class="founder-place" lang="en">Namangan District Specialised School · Uzbekistan</p>
    <p lang="en">With 13 years of teaching experience, I am passionate about making English lessons more interactive, supporting teachers with practical digital resources, and helping students become confident, motivated learners.</p>
    <p lang="uz">13 yildan beri ingliz tilidan dars beraman. Maqsadim: darslarni qiziqarli va interaktiv qilish, o‘qituvchilarga tayyor raqamli materiallar berish, o‘quvchilarda esa ishonch va ishtiyoq uyg‘otish.</p>
    <div class="actions"><a class="action sun" href="https://t.me/englishzuxriddin" target="_blank" rel="noopener">Telegram kanal</a><a class="action founder-chat" href="https://t.me/Zuxridddin1991" target="_blank" rel="noopener">Menga yozish</a></div>
  </div></section>
  <h2 class="section-title">Professional credentials</h2><div class="founder-facts">${facts.map(([n, ...t]) => `<div><b lang="en">${n}</b>${both(t)}</div>`).join('')}</div>
  <section class="founder-mission"><div><h2 lang="en">Better lessons. Brighter futures.</h2><p lang="en">I aim to make English education more engaging and effective by bringing interactive technology into the classroom, easing teachers’ daily workload and inspiring students to enjoy learning.</p></div><ul>${goals.map(([i, ...t]) => `<li>${icon(i)}<div>${both(t)}</div></li>`).join('')}</ul></section>`;
}

/* Qo'llanma: saytdan foydalanish tartibi. Darslar ishlashi o'zgarsa, shu matn ham yangilansin */
const HELP = [
  ['Ism va familiya bilan kiring', ['Tepadagi sariq “Kirish” tugmasini bosib, ism va familiyangizni yozing. Parol kerak emas.', 'Har safar bir xil yozing. Shunda telefonda boshlagan darsni kompyuterda davom ettirasiz.']],
  ['Darajangizni aniqlang', ['“Darajamni aniqlash” testini ishlang, 5–10 daqiqa ketadi. Bilmagan savolga taxmin qilmang, “Bilmayman”ni bosing.', 'Oxirida darajangiz va qaysi darslardan boshlash kerakligi chiqadi. Ingliz tilini endi boshlayotgan bo‘lsangiz, testsiz A0 dan boshlang.'], ['#placement', 'Darajamni aniqlash']],
  ['Bo‘lim va mavzuni tanlang', ['“General English”ni oching, darajangizni belgilang va ko‘nikmani tanlang: Grammar, Vocabulary, Listening, Reading, Speaking yoki Writing.', 'Mavzular osondan qiyinga joylashgan, shuning uchun 1-darsdan boshlab ketma-ket boring.', 'Har bo‘limda matnli darslar va testlar tepada, videolar pastda turadi.'], ['#general', 'General English']],
  ['Videoni oxirigacha ko‘ring', ['Dars sahifasida video tepada turadi. Uni bosib ishga tushiring, daftar oling va qoida hamda misollarni yozib boring.', 'Tushunmagan joyda to‘xtating, orqaga qaytarib yana ko‘ring. Tez gapirsa, videodagi sozlamalardan tezlikni 0.75 qiling.', 'Ba’zi darslarda “O‘zbekcha tushuntirish” tugmasi bor. Avval o‘zbekchasini, keyin inglizchasini ko‘rsangiz osonroq bo‘ladi.', 'Video tugasa, dars “Ko‘rildi” deb belgilanadi va test ochiladi. O‘zi belgilanmasa, “Ko‘rdim deb belgilash” tugmasini bosing.']],
  ['Video tagidagi tushuntirishni o‘qing', ['Grammar darsida qoida o‘zbekcha tushuntirilgan, tagida mashqlar bor. Testdan oldin shularni ishlang.', 'Vocabulary darsida so‘zlar ro‘yxati bor. Karnay belgisini bosib talaffuzini eshiting, “Tarjimani yashirish” bilan o‘zingizni tekshiring.']],
  ['Testni ishlang', ['“Testni boshlash”ni bosing. Savol tagidagi javoblardan bittasini tanlang, to‘g‘ri yoki xatoligi darrov ko‘rinadi. “Keyingi savol” bilan davom eting.', 'Oxirida foiz va yulduzlar chiqadi. 70% va undan yuqori bo‘lsa, mavzu o‘zlashtirilgan hisoblanadi.', '70% dan past bo‘lsa, xavotir olmang: “Xatolar ustida ishlash”ni o‘qing, videoning kerakli joyini qayta ko‘ring va testni yana ishlang. Eng yaxshi natijangiz saqlanadi.', '“To‘liq ekran” tugmasi testni butun ekranga ochadi.']],
  ['Keyingi darsga o‘ting', ['Sahifa pastidagi “Keyingi dars” tugmasini bosing. Qayerda to‘xtaganingizni sayt eslab qoladi, bosh sahifada “Davom ettirish” chiqadi.', 'Yutuqlaringizni “Natijalarim” bo‘limida ko‘ring.'], ['#progress', 'Natijalarim']]
];
const HELP_SKILLS = [
  ['listening', 'Avval videoni matnsiz tinglang, keyin testni ishlang. Xato qilgan savolda “Shu joyni qayta tinglash”ni bosing.'],
  ['reading', 'Strategiyani o‘qing, “Mashqni boshlash”ni bosing. Chapda matn, o‘ngda savollar turadi. Oxirida “Matnda ko‘rsatish” javob qayerdaligini belgilaydi.'],
  ['speaking', 'Mikrofonga ruxsat bering, taymer bilan gapiring. Keyin o‘z ovozingizni eshitib, namuna bilan solishtiring.'],
  ['writing', 'Mashqlardan keyin matningizni yozib yuboring. O‘qituvchi tekshirsa, bahosi va izohi “Natijalarim” ichida, “Yozma ishlarim”da chiqadi.']
];
const HELP_ASK = [
  ['Test ochilmayapti', 'Video oxirigacha ko‘rilmagan bo‘lishi mumkin. Ko‘rgan bo‘lsangiz, test yonidagi “Ko‘rib bo‘ldim” tugmasini bosing.'],
  ['Video ochilmayapti', 'Internetni tekshirib, sahifani yangilang. Bo‘lmasa, sahifa pastidagi “YouTube’da ko‘ring” havolasini bosing.'],
  ['Natijalarim yo‘qolib qoldi', 'Kirganingizni tekshiring. Ism va familiyani avvalgidek, xuddi o‘sha harflar bilan yozing.'],
  ['Ovoz eshitilmayapti', 'Saytni Chrome yoki Edge brauzerida oching va qurilma ovozini balandlating. Mikrofon uchun so‘rov chiqsa, ruxsat bering.'],
  ['Top 5 ga qanday kiraman?', 'Ism va familiya bilan kiring va ball yig‘ing: 70% dan yuqori ishlangan test 15, mashq 10, ko‘rilgan videodars 5 ball beradi. Ro‘yxat tepadagi “Top 5 Students” tugmasida. Unda ism va familiyaning bosh harfi ko‘rinadi, ro‘yxat bir necha daqiqada yangilanadi.'],
  ['Imtihonga qanday tayyorlanaman?', 'IELTS yoki Multilevel bo‘limini oching. Avval ko‘nikmalarni, keyin Practice tests’ni, oxirida taymer bilan Mock testni ishlang.']
];
function helpPage() {
  return `<div class="page-head"><div><h1>Saytdan qanday foydalaniladi</h1><p>Video ko‘rishdan testgacha, 7 qadamda.</p></div></div>
  <ol class="help">${HELP.map(([t, xs, go]) => `<li><h2>${t}</h2><ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul>${go ? `<a class="action secondary" href="${go[0]}">${go[1]}</a>` : ''}</li>`).join('')}</ol>
  <h2 class="section-title">Boshqa ko‘nikmalarda</h2><div class="help-skills">${HELP_SKILLS.map(([k, t]) => `<a class="k-${k}" href="#general/${k}">${icon(k)}<b>${SKILLS[k][0]}</b><span>${t}</span></a>`).join('')}</div>
  <section class="help-day"><h2>Kuniga 30–40 daqiqalik reja</h2><ol><li><b>5 daqiqa</b> kechagi mavzuni takrorlang</li><li><b>15 daqiqa</b> yangi videoni ko‘rib, yozib oling</li><li><b>10 daqiqa</b> tushuntirish va testni ishlang</li><li><b>5 daqiqa</b> xatolaringizni ko‘rib chiqing</li></ol></section>
  <h2 class="section-title">Savol tug‘ilsa</h2><div class="help-ask">${HELP_ASK.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  <div class="rules-ask"><p>Javob topmadingizmi?</p><a class="action sun" href="https://t.me/Zuxridddin1991" target="_blank" rel="noopener">Telegram orqali yozish</a></div>`;
}

/* Foydalanish qoidalari: sayt nimani saqlashi o'zgarsa, shu matn ham yangilansin */
const RULES = [
  ['general', 'Platforma nima uchun', ['Bu sayt ingliz tilini A0 dan C1 gacha mustaqil o‘rganish uchun.', 'Hozir undan foydalanish bepul. Pullik darslar qo‘shilsa, oldindan aytiladi, ruxsatingizsiz pul olinmaydi.']],
  ['lock', 'Kirish', ['Kirish uchun o‘zingizning haqiqiy ism va familiyangizni yozing. Har safar bir xil yozing, shunda natijalaringiz topiladi.', 'Parol yo‘q, shuning uchun ism va familiyangizni bilgan odam hisobingizga kira oladi. Boshqa odamning nomidan kirmang.', 'Yosh o‘quvchilar ota-onasi yoki o‘qituvchisi bilan birga kirsin.', 'Kirmasdan ham ishlash mumkin. Unda natijalar faqat shu qurilmada turadi.']],
  ['writing', 'Halol ishlash', ['Testni o‘zingiz ishlang. Maqsad ball emas, bilim.', 'Writing matnini o‘zingiz yozing. Ko‘chirilgan yoki tayyor yozdirilgan matn darajangizni ko‘rsatmaydi.', 'Yozma ishlarda haqorat, birovning shaxsiy ma’lumoti yoki mavzuga aloqasiz narsalar bo‘lmasin.']],
  ['file', 'Qanday ma’lumot saqlanadi', ['Kirganingizda ism va familiyangiz, test va dars natijalaringiz, ko‘rgan videolaringiz, yozma ishlaringiz, oxirgi kirgan vaqtingiz va saytdan kuniga qancha foydalanganingiz saqlanadi.', 'Ularni o‘qituvchi ko‘radi va ta’lim uchun ishlatadi. Ma’lumotlar sotilmaydi va reklama uchun berilmaydi.', 'Speaking mashqida yozilgan ovozingiz hech qayerga yuborilmaydi, u faqat qurilmangizda eshitiladi.', 'Parol, telefon raqami va karta ma’lumoti so‘ralmaydi. Kimdir sayt nomidan so‘rasa, bermang.', 'Ma’lumotingizni o‘chirtirmoqchi bo‘lsangiz, Telegram orqali yozing.']],
  ['progress', 'Ball va darajalar', ['Mock test ballari va darajalar taxminiy. Ular rasmiy IELTS yoki Multilevel natijasi emas va sertifikat o‘rnini bosmaydi.', 'Rasmiy imtihonda natija boshqacha chiqishi mumkin.']],
  ['textbooks', 'Materiallar', ['Dars, test va videolarni o‘zingiz o‘rganish uchun va sinfda bepul ishlatishingiz mumkin.', 'Ularni ruxsatsiz sotish, boshqa sayt yoki kanalga o‘z nomingizdan joylash mumkin emas.', 'Videolar va ayrim materiallar o‘z mualliflariga tegishli. Tashqi saytga o‘tsangiz, o‘sha saytning qoidalari amal qiladi.', 'IELTS va Cambridge nomlari o‘z egalariga tegishli. Sayt ular bilan rasman bog‘liq emas.']],
  ['check', 'Sayt ishlashi', ['Saytni buzishga, boshqalarning hisobiga yoki o‘qituvchi sahifasiga kirishga urinmang.', 'Sayt ba’zan yangilanish yoki internet sababli vaqtincha ochilmasligi mumkin.', 'Qoidani buzgan hisob o‘chirilishi mumkin.', 'Qoidalar o‘zgarsa, yangisi shu sahifada chiqadi.']]
];
function rulesPage() {
  return `<div class="page-head"><div><h1>Foydalanish qoidalari</h1><p>Qisqa va oddiy tilda. Oxirgi yangilanish: 2026-yil 25-dekabr.</p></div></div>
  <div class="rules">${RULES.map(([i, t, xs]) => `<section><h2>${icon(i)}${t}</h2><ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}
  <section class="rules-en" lang="en"><h2>In English, briefly</h2><p>Use your own name, do your own work and respect others. When you sign in, we store your name, results and writing, and the teacher sees them. Voice recordings stay on your device. Scores are estimates, not official exam results. Please do not sell or republish the materials.</p></section></div>
  <div class="rules-ask"><p>Savolingiz bormi yoki xato topdingizmi?</p><a class="action sun" href="https://t.me/Zuxridddin1991" target="_blank" rel="noopener">Telegram orqali yozish</a></div>`;
}

function render() {
  clearInterval(timer);
  writePanel = null;
  closeExam();
  closeSpeaker?.();
  closeSpeaker = null;
  document.documentElement.classList.remove('replay');
  if (window.speechSynthesis) speechSynthesis.cancel();
  let [r, a, b] = route();
  // Eski havolalar: #general/A1/grammar -> #general/grammar/A1
  if (r === 'general' && LEVELS.includes(a) && SKILLS[b]) [a, b] = [b, a];
  const lesson = r === 'lesson' && LESSONS.find(x => x.id === a);
  const video = r === 'video' && VIDEOS.find(x => x.id === a);
  const text = r === 'reading' && READING.find(x => x.id === a);
  const lessonText = r === 'text' && TEXTS.find(x => x.id === a);
  const guide = r === 'guide' && GUIDES.find(x => x.id === a);
  const exam = ['ielts', 'multilevel'].includes(r) && ['practice', 'mock'].includes(a) || r === 'ielts' && a === 'real' || r === 'multilevel' && a === 'writing' && MW.some(x => x.id === b);
  const section = lesson ? lesson.skill : ['video', 'reading', 'guide', 'text'].includes(r) ? 'general' : r;
  // Imtihon bo'limidan ochilgan dars o'sha bo'limga qaytaradi
  if (['ielts', 'multilevel'].includes(r)) hub = SKILLS[a] ? [r, a] : null;
  else if (!lesson && !video && !text && !guide) hub = null;
  const active = hub ? hub[0] : ['grammar', 'vocabulary'].includes(section) ? 'general' : section === 'multi' ? 'multilevel' : section;
  $('nav').innerHTML = NAV.map(([id, t]) => `<a class="n-${id}${active === id ? ' active' : ''}" href="#${id}"${active === id ? ' aria-current="page"' : ''}><span class="nav-ico">${icon(id)}</span>${t}</a>`).join('');
  document.body.classList.toggle('at-home', active === 'home');
  if (active === 'home') $('crumb').innerHTML = '<span class="slogan"><span lang="uz"><strong>Mustaqil ta’lim platformasi</strong><span class="motto"><span><i>Ingliz tilini</i> <b class="lv0">A0</b> <i>dan</i></span> <span><b class="lv5">C1</b> <i>gacha o‘rganing</i></span></span></span><span lang="en"><strong>Self-study platform</strong><span class="motto"><span><i>Learn English</i> <b class="lv0">A0</b> <i>to</i></span> <span><b class="lv5">C1</b></span></span></span></span>';
  else $('crumb').textContent = NAV.find(x => x[0] === active)?.[1] || (route()[0] === 'placement' ? 'Daraja testi' : r === 'founder' ? 'About Founder' : r === 'rules' ? 'Foydalanish qoidalari' : 'Dars');
  $('founderLink').toggleAttribute('aria-current', r === 'founder');
  updateSide();
  closeMenu();

  let h = '';
  if (r === 'home') h = homePage();
  else if (r === 'general' && (!a || LEVELS.includes(a))) h = hero('vocabulary', 'General English', a ? `${a} · ${LEVEL_NAMES[LEVELS.indexOf(a)]} daraja. Endi ko‘nikmani tanlang.` : 'Darajani belgilang, keyin ko‘nikmani tanlang.') + `<div class="path-bar">${levelChips('general', a)}</div>` + skillGrid(a) + (!a || a === 'A2' || a === 'B1' ? `<div class="masters">${masterCard('grammar')}${masterCard('vocabulary')}</div>` : '');
  else if (r === 'general' && SKILLS[a]) h = skillPage(a, LEVELS.includes(b) ? b : '');
  else if (video) { h = videoPage(video); lastVideo = video.id; save('zea-student-last-video', lastVideo); }
  else if (r === 'multilevel') h = exam ? examPageHtml(r, a, b) : multiPage(a, b);
  else if (r === 'ielts') h = exam ? examPageHtml(r, a, b) : examPage(a);
  else if (r === 'olympiad') h = olympiadPage(a);
  else if (r === 'sat') h = satPage();
  else if (r === 'listening') h = listeningPage(a);
  else if (r === 'textbooks') h = hero('textbooks', 'Smart Textbook', 'Interaktiv maktab darsliklari. Ayrim audiolar tashqi saytdan ochiladi.') + tiles(BOOKS.map(([t, u], i) => ({href: u, k: ['k-writing', 'k-listening', 'k-reading', 'k-grammar', 'k-vocabulary', 'k-speaking'][i % 6], pic: cover(t.match(/\d+(–\d+)?$/)?.[0] || (/Audio/.test(t) ? 'MP3' : 'Club')), title: t, p: /^Primary/.test(t) ? 'Boshlang‘ich sinf darsligi.' : /Audio/.test(t) ? 'Darslik audiolari.' : /Club/.test(t) ? 'To‘garak uchun mashqlar.' : `${t.match(/\d+/)[0]}-sinf darsligi va mashqlari.`})), 'three');
  else if (r === 'tests') h = hero('tests', 'Interactive Tests', '31 ta test to‘plami. Daraja va ko‘nikmani tanlab ishlang, javoblar tahlilini oxirida ko‘rasiz.', `<a class="action sun" href="/tests.html">${icon('tests')} Testlarni ochish</a>`) + placementCard();
  else if (text) h = readingPage(text);
  else if (guide) h = guidePage(guide);
  else if (lessonText) h = textPage(lessonText);
  else if (r === 'placement') h = placementPage();
  else if (r === 'progress') h = progressPage();
  else if (r === 'founder') h = founderPage();
  else if (r === 'rules') h = rulesPage();
  else if (r === 'help') h = helpPage();
  else if (lesson) { h = lessonPage(lesson); last = lesson.id; save('zea-student-last', last); }

  main.innerHTML = h || head('Sahifa topilmadi', 'Asosiy sahifaga qayting.', '#home');
  const skill = SKILLS[a] ? a : lesson ? lesson.skill : video ? video.s : text ? 'reading' : guide ? 'writing' : lessonText ? lessonText.s : '';
  main.className = 'k-' + (exam ? a : SKILLS[skill] ? skill : hub ? hub[1] : r);
  const back = main.querySelector('.backlink');
  if (hub && back && !['ielts', 'multilevel'].includes(r)) { back.href = '#' + hub.join('/'); back.textContent = `← ${hub[0] === 'ielts' ? 'IELTS' : 'Multilevel'} · ${SKILLS[hub[1]][0]}`; }
  if (r === 'home') bindMap();
  if (video) bindVideo(video);
  if (lessonText) bindText(lessonText);
  if (r === 'multilevel' && a === 'speaking') bindMulti(b);
  if (r === 'multilevel' && a === 'writing') bindLearn(b);
  if (exam) bindExam(r, a, b);
  if (guide) bindWriteTask(guide.id, {min: guide.min});
  if (r === 'placement') bindPlacement();
  if (text) bindReading(text);
  if (lesson) bindLesson(lesson);
  // Faqat filtr o'zgarganda sahifa tepaga sakramasin
  const page = r === 'general' ? r + '/' + (SKILLS[a] ? a : '') : r + '/' + (a || '') + '/' + (b || '');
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

/* ---------- O'quvchi kirishi va natijani serverda saqlash ---------- */
let user = read('zea-student-user', null);
let unseen = read('zea-student-unseen', []);
let syncTimer = null, syncing = null, dirty = false;

async function send(body) {
  const res = await fetch('/api/student', {method: 'POST', keepalive: JSON.stringify(body).length < 60000, headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data.error), {code: data.error});
  return data;
}
const snapshot = who => ({first: who.first, last: who.last, progress, videos: watched, tests, unseen, placement, writings: Object.fromEntries(Object.entries(writings).filter(([, w]) => w.pending).map(([id, w]) => [id, {text: w.text}]))});
function apply(data, removed) {
  // So'rov ketayotganda ishlangan yangi natijalar yo'qolmasin
  const videos = {...data.videos, ...watched};
  removed.forEach(id => { if (!watched[id]) delete videos[id]; });
  unseen = unseen.filter(id => !removed.includes(id));
  unseen.forEach(id => delete videos[id]);
  watched = videos;
  tests = {...data.tests};
  for (const [k, v] of Object.entries(read('zea-student-tests', {}))) tests[k] = Math.max(v, tests[k] || 0);
  if (data.placement && !(placement?.date > data.placement.date)) placement = fixPlacement(data.placement);
  if (data.writings) {
    const fresh = {...data.writings};
    // Server qabul qilmagan (keyinroq yozilgan) matn yo'qolmasin
    for (const [id, w] of Object.entries(writings)) if (w.pending && fresh[id]?.text !== w.text) fresh[id] = w;
    const news = Object.keys(fresh).filter(id => fresh[id].review && writings[id] && fresh[id].review.date !== writings[id].review?.date);
    writings = fresh;
    if (news.length) setTimeout(() => toast(`O‘qituvchi yozma ishingizni baholadi: ${news.map(id => writingTitle(id)?.t).filter(Boolean).join(', ')}. Natijalarim bo‘limida ko‘ring.`), 0);
  }
  const mine = progress;
  progress = {...data.progress};
  for (const [k, v] of Object.entries(mine)) if (v.score > (progress[k]?.score ?? -1)) progress[k] = v;
  keep();
}
const keep = () => { [progress, watched, tests].forEach((v, i) => store(SYNCED[i], v)); store('zea-student-unseen', unseen); store('zea-student-placement', placement); store('zea-student-writings', writings); writePanel?.(); };

function sync() {
  if (!user) return Promise.resolve(true);
  if (syncing) { dirty = true; return syncing; }
  clearTimeout(syncTimer);
  dirty = false;
  const who = user, removed = [...unseen];
  return syncing = send(snapshot(who)).then(data => {
    if (user !== who) return true;
    const before = JSON.stringify([progress, watched, tests, placement, writings]);
    apply(data, removed);
    if (before !== JSON.stringify([progress, watched, tests, placement, writings])) refresh();
    return true;
  }).catch(err => {
    if (err.code === 'unknown' && user === who) { user = null; store('zea-student-user', null); accountButton(); askName(); }
    return false;
  }).finally(() => { syncing = null; if (dirty) later(); });
}
// Alohida sahifadan "orqaga" qaytilganda u yerdagi natija yo'qolmasin
window.addEventListener('pageshow', e => {
  if (!e.persisted) return;
  for (const [k, v] of Object.entries(read('zea-student-tests', {}))) tests[k] = Math.max(v, tests[k] || 0);
  refresh();
  later();
});
const later = () => { if (!user) return; dirty = true; clearTimeout(syncTimer); syncTimer = setTimeout(sync, 1500); };
// Video yoki test ochiq bo'lsa sahifani qayta chizmaymiz: dars uzilib qoladi
function refresh() { if (['video', 'lesson', 'reading', 'guide'].includes(route()[0]) || $('quiz')) updateSide(); else render(); }

function accountButton() {
  const b = $('account');
  b.innerHTML = user ? `<span class="avatar" aria-hidden="true">${esc(user.first[0].toUpperCase())}</span><span class="account-name">${esc(user.first)}</span>` : 'Kirish';
  b.setAttribute('aria-label', user ? `${user.first} ${user.last}, hisob` : 'Kirish');
}
function toast(text) {
  $('toast').textContent = text;
  $('toast').classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => $('toast').classList.remove('show'), 6000);
}

function askName() {
  const d = $('login');
  d.innerHTML = `<form class="login-card"><h2>Xush kelibsiz!</h2><p>Ism va familiyangizni yozing. Natijalaringiz saqlanib boradi.</p><label>Ism<input name="first" autocomplete="given-name" maxlength="30" required></label><label>Familiya<input name="last" autocomplete="family-name" maxlength="30" required></label><details class="login-rules"><summary>Foydalanish qoidalari</summary><ul><li>O‘z ism va familiyangiz bilan kiring.</li><li>Testlarni o‘zingiz, halol ishlang.</li><li>Natija, yozma ishlar va saytdan foydalanish vaqti saqlanadi.</li><li>Ballar taxminiy, rasmiy imtihon natijasi emas.</li></ul><a href="#rules" target="_blank">To‘liq o‘qish</a></details><p class="form-error" role="alert"></p><p class="login-agree">“Kirish”ni bossangiz, qoidalarga rozi bo‘lasiz.</p><button class="action">Kirish</button><button type="button" class="link-button" id="asGuest">Hozircha kirmasdan ko‘rish</button><p class="muted small">Har safar bir xil yozing, shunda natijalaringiz topiladi.</p></form>`;
  const form = d.querySelector('form');
  $('asGuest').onclick = () => { d.close(); offerPlacement(); };
  form.onsubmit = async e => {
    e.preventDefault();
    const b = form.querySelector('.action'), error = form.querySelector('.form-error');
    b.disabled = true;
    error.textContent = '';
    try {
      const removed = [...unseen];
      const data = await send({...snapshot({first: form.first.value, last: form.last.value}), login: true});
      user = {first: data.first, last: data.last};
      store('zea-student-user', user);
      apply(data, removed);
      accountButton();
      d.close();
      refresh();
      toast(data.isNew ? `Salom, ${user.first}! Siz uchun yangi hisob ochildi.` : `Yana ko‘rishganimizdan xursandmiz, ${user.first}! Natijalaringiz joyida.`);
      offerPlacement();
    } catch (err) {
      error.textContent = err.code === 'name' ? 'Ism va familiyani harflar bilan to‘liq yozing.' : 'Hozir ulanib bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.';
    }
    b.disabled = false;
  };
  if (!d.open) d.showModal();
}
function accountView() {
  const d = $('login');
  d.innerHTML = `<div class="login-card"><h2>${esc(user.first)} ${esc(user.last)}</h2><p>Natijalaringiz avtomatik saqlanadi. Boshqa qurilmada ham shu ism va familiya bilan kiring.</p><p class="form-error" role="alert"></p><button type="button" class="action" id="closeAccount">Davom etish</button><button type="button" class="action secondary" id="signOut">Chiqish</button></div>`;
  $('closeAccount').onclick = () => d.close();
  $('signOut').onclick = async () => {
    $('signOut').disabled = true;
    // Keyingi o'quvchiga qolib ketmasligi uchun tozalaymiz, lekin avval serverga saqlaymiz
    if (syncing) await syncing;
    if (!await sync()) { d.querySelector('.form-error').textContent = 'Natijalar hali saqlanmadi. Internetni tekshirib, qayta urinib ko‘ring.'; $('signOut').disabled = false; return; }
    clearTimeout(syncTimer);
    dirty = false;
    user = null; progress = {}; watched = {}; tests = {}; unseen = []; opened = []; placement = null; writings = {}; drafts = {}; spoken = {}; last = ''; lastVideo = '';
    keep();
    ['zea-student-user', 'zea-student-last', 'zea-student-last-video', 'zea-placement-asked', 'zea-student-opened', 'zea-student-drafts', 'zea-student-spoken', 'zea-student-exam'].forEach(k => localStorage.removeItem(k));
    accountButton();
    location.hash = 'home';
    render();
    askName();
  };
  d.showModal();
}
$('topOpen').innerHTML = TOP_LABEL;
document.addEventListener('click', e => { if (e.target.closest('[data-top]')) openTop(); });
$('account').onclick = () => user ? accountView() : askName();
$('login').addEventListener('close', () => { try { sessionStorage.setItem('zea-login-seen', '1'); } catch {} });
document.addEventListener('visibilitychange', () => { if (document.hidden && dirty) sync(); });
/* ---------- Practice tests va Mock test: savollar exam-ielts.js va exam-multi.js da ---------- */
const EXAM = window.ZA_EXAMS || {};
const EXAM_NAME = {ielts: 'IELTS', multilevel: 'Multilevel'};
const EXAM_STEPS = ['listening', 'reading', 'writing', 'speaking'];
const EXAM_RULE = {
  listening: x => `Audio ${x.plays === 1 ? 'faqat bir marta' : 'ikki martagacha'} eshitiladi. Avval savollarni o‘qib oling.`,
  reading: () => 'Matnlarni istalgan tartibda ishlang. Vaqt tugasa, javoblar o‘zi topshiriladi.',
  writing: () => 'Matnlaringiz oxirida o‘qituvchiga yuboriladi.',
  speaking: () => 'Ovozingiz faqat shu qurilmada yoziladi. Har javobdan keyin o‘zingizni eshitib, namuna bilan solishtirasiz.'
};
let examTimer = null, examAudio = null;
const closeExam = () => { clearInterval(examTimer); examAudio?.(); examAudio = null; };
const examKey = (r, id) => id === 'mock' ? `mock-${r}-1` : 'exam-' + id;
const examFind = (r, id) => EXAM[r]?.practice.find(x => x.id === id) || r === 'multilevel' && MW.find(x => x.id === id);
const letterOf = i => String.fromCharCode(65 + i);
const tidyAnswer = s => s.toLowerCase().replace(/[‘’ʻʼ`´′]/g, "'").replace(/[‐‑–—]/g, '-').replace(/^£/, '').replace(/\s+/g, ' ').replace(/[.,;]+$/, '').trim();

// Savollarni o'qish
function examParts(parts) {
  let n = 0;
  return parts.map(p => ({...p, items: p.q.split('\n').map(line => {
    if (line[0] === '>') return {head: line.slice(2)};
    const at = line.lastIndexOf(' # '), [q, answer, ...wrong] = line.slice(2, at).split('|').map(x => x.trim());
    return {type: line[0], q, answer, wrong, why: line.slice(at + 3), n: ++n};
  })}));
}
const examRight = (q, given) => !!given && ('_g'.includes(q.type) ? q.answer.split('/').some(a => tidyAnswer(a) === tidyAnswer(given)) : q.answer === given);
const examQuestions = parts => examParts(parts).flatMap(p => p.items.filter(q => !q.head));
const examScore = (parts, answers) => examQuestions(parts).filter(q => examRight(q, answers[q.n])).length;

// Taxminiy ball: rasmiy jadval har testda biroz farq qiladi
const BANDS = {listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4]], reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4]]};
const ieltsBand = (skill, n) => BANDS[skill].find(([min]) => n >= min)?.[1] || 0;
const multiLevel = (n, total) => { const p = Math.round(n / total * 75); return [p, p >= 65 ? 'C1' : p >= 51 ? 'B2' : p >= 38 ? 'B1' : 'B1 dan past']; };

/* Audio: suhbatdagi har odamga alohida ovoz beriladi */
function examVoices() {
  const vs = (window.speechSynthesis?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang) && (v.localService || navigator.onLine)), best = bestVoice();
  const rank = v => (/natural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (/GB/.test(v.lang) ? 1 : 0);
  const pick = re => vs.filter(v => re.test(v.name)).sort((a, b) => rank(b) - rank(a));
  const female = pick(/female|zira|hazel|susan|libby|sonia|maisie|aria|jenny|samantha|karen|moira|tessa|emma|ava|michelle|ana\b/i).filter(v => !/\bmale/i.test(v.name));
  const male = pick(/\bmale|david|mark|george|ryan|thomas|guy|daniel|alex\b|fred|brian|andrew|christopher|eric|roger|steffan/i);
  const f = female[0] || best, m = male[0] || best;
  return {W: [f, f === m ? 1.15 : 1], M: [m, f === m ? .8 : 1], T: [male[1] || m, male[1] ? 1 : .75], N: [female[1] || f, female[1] ? 1 : .92]};
}
function examPlay(part, done) {
  if (!window.speechSynthesis) { done(false); return () => {}; }
  speechSynthesis.cancel();
  const voices = examVoices(), turns = [];
  let who = 'N', alive = true, started = false, wait = null;
  part.script.split('\n').forEach(line => {
    const m = line.match(/^([WMNT]): (.*)$/), next = m ? m[1] : who, text = m ? m[2] : line;
    (text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)|$)+["”’]*\s*/g) || [text]).forEach((s, i) => { if (s.trim()) turns.push({who: next, text: s.trim(), gap: i ? 0 : m?.[1] === 'N' && turns.length ? (part.gap || 3) * 1000 : m ? 350 : 500}); });
    who = next;
  });
  const end = () => { if (!alive) return; alive = false; clearTimeout(wait); speechSynthesis.cancel(); done(started); };
  const say = i => {
    if (!alive) return;
    if (i >= turns.length) return end();
    const t = turns[i], u = new SpeechSynthesisUtterance(t.text), [voice, pitch] = voices[t.who];
    u.lang = voice?.lang.replace('_', '-') || 'en-GB';
    if (voice) u.voice = voice;
    u.pitch = pitch;
    u.rate = .95;
    let left = false;
    const go = () => { if (left) return; left = true; if (!started && i > 1) return end(); wait = setTimeout(() => say(i + 1), turns[i + 1]?.gap || 0); };
    u.onstart = () => { started = true; };
    u.onend = go;
    u.onerror = e => { if (!alive || ['interrupted', 'canceled'].includes(e.error)) return; started ? go() : end(); };
    queue = [u];
    speechSynthesis.speak(u);
  };
  setTimeout(() => { if (!started && alive) end(); }, 6000);
  say(0);
  return () => { alive = false; clearTimeout(wait); speechSynthesis.cancel(); };
}

const EXAM_MAPS = {
  centre: () => {
    const room = (x, y, w, h, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><text x="${x + w / 2}" y="${y + h / 2 + 9}">${l}</text>`;
    return `<svg class="ex-map" viewBox="0 0 420 390" role="img" aria-label="Plan of the sports centre: pool area G at the top, rooms C, B, A on the left and F, E, D on the right of the corridor, entrance at the bottom">${room(20, 14, 380, 76, 'G')}${room(20, 100, 140, 76, 'C')}${room(20, 186, 140, 76, 'B')}${room(20, 272, 140, 76, 'A')}${room(260, 100, 140, 76, 'F')}${room(260, 186, 140, 76, 'E')}${room(260, 272, 140, 76, 'D')}<text class="s" x="210" y="225">corridor</text><path d="M210 378v-34m-9 10 9-10 9 10"/><text class="s" x="290" y="378">main entrance</text></svg>`;
  }
};

/* Listening va Reading testi. review berilsa, tekshirilgan holatda ochiladi */
function examTest(box, {skill, parts, run, plays = 0, ends = 0, keep = () => {}, finish, review = false, mock = false}) {
  const ps = examParts(parts), qs = ps.flatMap(p => p.items.filter(q => !q.head)), answers = run.answers;
  run.played ||= {};
  // Multilevel Reading Part 1: javob variantdan tanlanmaydi, matn ichidagi bo'sh joyga yoziladi
  const isGap = p => p.items.some(q => q.type === 'g');
  let checked = review;
  const gaps = (html, p) => isGap(p) ? html.replace(/\((\d+)\) _+/g, (_, k) => { const q = p.items.filter(x => x.type === 'g')[k - 1]; return `<span class="gap${checked ? (examRight(q, answers[q.n]) ? ' right' : ' wrong') : ''}" data-gap="${q.n}"><b>${q.n}</b><input type="text" name="ex${q.n}" value="${esc(answers[q.n] || '')}" aria-label="${q.n}-bo‘sh joy" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="30"${checked ? ' disabled' : ''}></span>`; }) : html;
  const passage = (p, quote) => p.text.split('\n').map((t, i) => { const at = quote ? t.indexOf(quote) : -1; return `<p>${p.letters ? `<b class="ex-letter">${letterOf(i)}</b> ` : ''}${gaps(at < 0 ? esc(t) : `${esc(t.slice(0, at))}<mark tabindex="-1">${esc(quote)}</mark>${esc(t.slice(at + quote.length))}`, p)}</p>`; }).join('');
  const field = (q, p) => {
    const id = 'ex' + q.n, off = review ? ' disabled' : '', now = answers[q.n] || '';
    if (q.type === 'g') return '';
    if (q.type === '_') { const [a, b] = esc(q.q).split('___'); return `<p class="rq-text">${a}<input type="text" name="${id}" value="${esc(now)}" aria-label="${q.n}-savol javobi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40"${off}>${b}</p>`; }
    if (q.type === 'm') { const count = p.map ? 7 : p.box?.length || p.text.split('\n').length; return `<div class="ex-match"><label class="rq-text" for="${id}">${esc(q.q)}</label><select name="${id}" id="${id}"${off}><option value="">Harf</option>${Array.from({length: count}, (_, i) => letterOf(i)).map(l => `<option${l === now ? ' selected' : ''}>${l}</option>`).join('')}</select></div>`; }
    const options = q.type === '*' ? shuffle([q.answer, ...q.wrong]) : q.type === 't' ? ['True', 'False', 'Not Given'] : ['Yes', 'No', 'Not Given'];
    return `<p class="rq-text" id="${id}">${esc(q.q)}</p><div class="rq-options${q.type === '*' ? '' : ' short'}" role="radiogroup" aria-labelledby="${id}">${options.map(o => `<label><input type="radio" name="${id}" value="${esc(o)}"${o === now ? ' checked' : ''}${off}><span>${esc(o)}</span></label>`).join('')}</div>`;
  };
  const questions = p => p.items.map((q, i) => q.head ? `<h3 lang="en">${esc(q.head)}</h3>${p.box && p.items[i + 1]?.type === 'm' ? `<ul class="ex-box" lang="en">${p.box.map((b, j) => `<li><b>${letterOf(j)}</b> ${esc(b)}</li>`).join('')}</ul>` : ''}` : `<div class="rq" data-n="${q.n}"><span class="rq-no">${q.n}</span><div class="rq-body" lang="en">${field(q, p)}<div class="rq-note" lang="uz"></div></div></div>`).join('');
  const script = p => `<details class="ex-script"><summary>Audio matni</summary><div lang="en">${p.script.split('\n').map(l => `<p>${esc(l.replace(/^[WMNT]: /, '– '))}</p>`).join('')}</div></details>`;
  const two = skill === 'reading' && ps.some(p => p.text && !isGap(p));
  box.className = `ex-test read-task k-${skill}${two ? ' two-pane' : ''}`;
  if (two) ZA_FULL.open();
  box.innerHTML = `<div class="read-bar">${review ? '<span>Javoblar tahlili</span>' : `<span class="read-time" id="exTime" role="timer"></span>`}<span id="exCount"></span>${ZA_FULL.button}</div>
  ${ps.length > 1 ? `<div class="ex-tabs" role="group" aria-label="Qismlar">${ps.map((p, i) => { const f = p.items.filter(q => !q.head); return `<button type="button" class="chip" data-tab="${i}">Part ${i + 1} <small>${f[0].n}–${f.at(-1).n}</small></button>`; }).join('')}</div>` : ''}
  <form id="exForm" novalidate>${ps.map((p, i) => `<section class="ex-part" data-part="${i}" hidden>${p.script
    ? `<div class="ex-player"><button type="button" class="action sun" data-play="${i}">${icon('play')}<span></span></button><p class="ex-hint" data-hint="${i}" role="status"></p></div>${review ? script(p) : `<div data-script="${i}"></div>`}${p.map ? EXAM_MAPS[p.map]() : ''}<h2 class="ex-title" lang="en">${esc(p.t)}</h2><div class="read-questions ex-list">${questions(p)}</div>`
    : isGap(p) ? `<article class="passage gap-text" lang="en"><h2>${esc(p.t)}</h2><p class="gap-rule">${esc(p.items[0].head)}</p><div data-text="${i}">${passage(p)}</div></article><div class="read-questions gap-notes" hidden>${questions({...p, items: p.items.slice(1)})}</div>`
    : `<div class="read-cols"><article class="passage" lang="en" tabindex="0" aria-label="Matn"><h2>${esc(p.t)}</h2><div data-text="${i}">${passage(p)}</div></article><div class="read-questions">${questions(p)}</div></div>`}</section>`).join('')}
  <p class="read-warn" id="exWarn" role="alert"></p><div class="ex-foot"><button type="button" class="action secondary" id="exNext">Keyingi qism →</button>${review ? '' : `<button class="action" id="exDone">${mock ? 'Bo‘limni topshirish' : 'Javoblarni tekshirish'}</button>`}</div></form>`;
  const form = $('exForm');
  let tab = 0, warned = false, over = false, playing = -1;
  const show = (i, jump) => {
    tab = i;
    form.querySelectorAll('.ex-part').forEach((s, j) => { s.hidden = j !== i; });
    if (two && $('exResult')) { const part = form.querySelector('.ex-part:not([hidden])'); (part.querySelector('.read-cols .read-questions') || part).prepend($('exResult')); }
    box.querySelectorAll('[data-tab]').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    $('exNext').hidden = i === ps.length - 1;
    if (jump) { box.scrollTop = 0; if (box.getBoundingClientRect().top < 60) box.scrollIntoView({behavior: 'smooth', block: 'start'}); }
  };
  const label = () => form.querySelectorAll('[data-play]').forEach(b => {
    const i = +b.dataset.play, n = run.played[i] || 0, gone = plays && n >= plays && !review;
    b.disabled = playing >= 0 ? playing !== i || (mock && !review) : gone;
    b.querySelector('span').textContent = playing === i ? (mock && !review ? 'Eshittirilyapti…' : 'To‘xtatish') : gone ? 'Audio tugadi' : n ? 'Yana tinglash' : 'Tinglash';
  });
  const play = i => {
    examAudio?.();
    if (playing === i) { playing = -1; label(); return; }
    playing = i;
    label();
    examAudio = examPlay(ps[i], started => {
      playing = -1;
      examAudio = null;
      if (!box.isConnected) return;
      if (started) { run.played[i] = (run.played[i] || 0) + 1; keep(); }
      else {
        form.querySelector(`[data-hint="${i}"]`).textContent = 'Qurilmada inglizcha ovoz topilmadi. Saytni Chrome yoki Edge brauzerida oching yoki audio matnini o‘qib ishlang.';
        const s = form.querySelector(`[data-script="${i}"]`);
        if (s) s.innerHTML = script(ps[i]);
      }
      label();
    });
  };
  const count = () => { $('exCount').textContent = `${qs.filter(q => answers[q.n]).length} / ${qs.length} javob`; };
  const mark = () => {
    let right = 0;
    checked = true;
    ps.forEach((p, i) => { if (isGap(p)) form.querySelector(`[data-text="${i}"]`).innerHTML = passage(p); });
    form.querySelectorAll('.gap-notes').forEach(x => { x.hidden = false; });
    qs.forEach(q => {
      const ok = examRight(q, answers[q.n]), row = form.querySelector(`[data-n="${q.n}"]`), own = q.why[0] === '!';
      if (ok) right++;
      row.classList.remove('empty');
      row.classList.add(ok ? 'right' : 'wrong');
      row.querySelector('.rq-note').innerHTML = `<b>${ok ? 'To‘g‘ri' : `To‘g‘ri javob: <span lang="en">${esc('_g'.includes(q.type) ? q.answer.split('/')[0] : q.answer)}</span>`}</b><p>${own ? esc(q.why.slice(1)) : `Dalil: <span lang="en">“${esc(q.why)}”</span>`}</p>${!own && ps.some(p => p.text && p.items.includes(q)) ? `<button type="button" class="chip" data-quote="${q.n}">Matnda ko‘rsatish</button>` : ''}`;
      row.querySelectorAll('input,select').forEach(x => { x.disabled = true; });
    });
    box.querySelectorAll('[data-tab]').forEach((b, i) => { const f = ps[i].items.filter(q => !q.head); b.querySelector('small').textContent = `${f.filter(q => examRight(q, answers[q.n])).length} / ${f.length}`; });
    $('exCount').textContent = `${right} / ${qs.length} to‘g‘ri`;
    return right;
  };
  const submit = () => {
    if (over) return;
    over = true;
    closeExam();
    playing = -1;
    finish(examScore(parts, answers), qs.length, {mark, box, form, two, show: () => show(tab)});
  };
  box.onclick = e => {
    const t = e.target.closest('[data-tab]'), p = e.target.closest('[data-play]'), quote = e.target.closest('[data-quote]');
    if (t) show(+t.dataset.tab, true);
    else if (p) play(+p.dataset.play);
    else if (e.target.closest('#exNext')) show(tab + 1, true);
    else if (quote) {
      const q = qs[quote.dataset.quote - 1], i = ps.findIndex(x => x.items.includes(q)), text = form.querySelector(`[data-text="${i}"]`), pane = text.closest('.passage');
      text.innerHTML = passage(ps[i], q.why);
      const m = text.querySelector('mark');
      if (!m) return;
      if (getComputedStyle(pane).position === 'sticky') pane.scrollTo({top: pane.scrollTop + m.getBoundingClientRect().top - pane.getBoundingClientRect().top - pane.clientHeight / 3, behavior: 'smooth'});
      else {
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'chip back-to-question';
        back.textContent = `${q.n}-savolga qaytish`;
        back.onclick = () => { quote.scrollIntoView({behavior: 'smooth', block: 'center'}); quote.focus({preventScroll: true}); };
        m.closest('p').after(back);
        m.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
      m.focus({preventScroll: true});
    }
  };
  form.addEventListener('input', e => {
    const n = +e.target.name?.slice(2);
    if (!n || over) return;
    answers[n] = e.target.value.trim();
    e.target.closest('.rq, .gap').classList.remove('empty');
    count();
    keep();
  });
  // Bo'sh joyda Enter bosilsa, test bexosdan topshirilib ketmasin
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) e.preventDefault(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (over) return;
    const empty = qs.filter(q => !answers[q.n]);
    if (empty.length && !warned) {
      warned = true;
      empty.forEach(q => (form.querySelector(`[data-gap="${q.n}"]`) || form.querySelector(`[data-n="${q.n}"]`)).classList.add('empty'));
      $('exWarn').textContent = `${empty.length} ta savol javobsiz: ${empty.map(q => q.n).join(', ')}. To‘ldiring yoki shunday topshirish uchun tugmani yana bosing.`;
      return;
    }
    submit();
  });
  show(0);
  label();
  if (review) { mark(); return; }
  count();
  const born = Date.now();
  const tick = () => {
    if (!box.isConnected) return clearInterval(examTimer);
    const s = ends ? Math.max(0, Math.ceil((ends - Date.now()) / 1000)) : Math.floor((Date.now() - born) / 1000);
    $('exTime').textContent = `${ends ? 'Qoldi' : 'Vaqt'}: ${spClock(s)}`;
    $('exTime').classList.toggle('hurry', !!ends && s <= 300);
    if (ends && !s) { toast('Vaqt tugadi. Javoblaringiz topshirildi.'); submit(); }
  };
  clearInterval(examTimer);
  examTimer = setInterval(tick, 500);
  tick();
}

/* Writing: bir nechta topshiriq, qoralama saqlanadi, oxirida o'qituvchiga ketadi */
const examTable = t => `<div class="ex-table"><table lang="en"><caption>${esc(t[0][0])}</caption><tr><td></td>${t[0].slice(1).map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr>${t.slice(1).map(r => `<tr>${r.map((x, i) => i ? `<td>${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</table></div>`;
const examBars = ({title, sets, rows}) => { const max = 25; return `<figure class="ex-bars" lang="en"><figcaption>${esc(title)}</figcaption><p class="ex-key">${sets.map((s, i) => `<span><i class="b${i}"></i>${esc(s)}</span>`).join('')}</p>${rows.map(([name, ...v]) => `<div class="ex-bar"><b>${esc(name)}</b><div>${v.map((n, i) => `<span><i class="b${i}" style="width:${n / max * 100}%"></i>${n}</span>`).join('')}</div></div>`).join('')}</figure>`; };
const examTask = t => `${t.table ? examTable(t.table) : ''}${t.bars ? examBars(t.bars) : ''}<p class="write-q" lang="en">${esc(t.task)}</p>`;
const examHelp = t => t.help ? `<details><summary>Andoza</summary>${helpHtml(t.help)}${learnFor(t.help)}</details>` : '';
const learnFor = k => { const x = LEARN.find(x => k === '11' ? x.id === 'mw-learn-2' : k === '12' ? x.id === 'mw-learn-3' : x.kind === k); return x ? `<p><a href="#multilevel/writing/${x.id}">To‘liq tushuntirish darsi</a>. Yozganingiz saqlanib turadi.</p>` : ''; };
const examLetter = w => w.letter ? `<div class="ex-letter-box" lang="en"><p>${esc(w.intro)}</p><blockquote>${w.letter.split('\n').map(x => `<p>${esc(x)}</p>`).join('')}</blockquote></div>` : '';
const examStatus = id => { const w = writings[id]; return !w ? '<p class="write-status">Bu topshiriq yozilmagan.</p>' : `<p class="write-status">${!w.pending ? `Yuborildi: ${new Date(w.date).toLocaleDateString('ru-RU')}. ${w.review ? '' : 'O‘qituvchi o‘qib chiqsa, bahosi shu yerda ko‘rinadi.'}` : user ? 'Saqlandi. Internet bo‘lishi bilan o‘qituvchiga yuboriladi.' : 'Matn shu qurilmada saqlandi. O‘qituvchiga yuborish uchun ism va familiya bilan kiring.'}</p>${w.review ? reviewCard(w.review) : ''}`; };
const examSample = t => `<details class="write-sample"><summary>Namuna bilan solishtirish</summary><div lang="en">${t.sample.map(p => `<p>${esc(p)}</p>`).join('')}</div></details>`;
const examWorks = w => w.tasks.map(t => `<section class="write-task ex-work"><h3>${esc(t.t.replace(/^.*: /, ''))}</h3>${writings[t.id] ? `<details><summary>Mening matnim, ${wordsIn(writings[t.id].text)} so‘z</summary><p class="ex-mine" lang="en">${esc(writings[t.id].text)}</p></details>` : ''}<div data-status="${t.id}">${examStatus(t.id)}</div>${examSample(t)}</section>`).join('');
function examWrite(box, {w, ends = 0, old = true, finish}) {
  box.className = 'ex-test read-task k-writing';
  box.innerHTML = `<div class="read-bar"><span class="read-time" id="exTime" role="timer"></span>${ZA_FULL.button}</div>${examLetter(w)}${w.tasks.map((t, i) => `<section class="write-task"><h2>${esc(t.t.replace(/^.*: /, ''))} <small>${esc(t.about)}</small></h2>${examTask(t)}${ends ? '' : examHelp(t)}<label for="exw${i}">Matningiz</label><textarea id="exw${i}" data-task="${i}" lang="en" rows="${t.min > 100 ? 13 : 6}" maxlength="5000" spellcheck="false" placeholder="Shu yerga inglizcha yozing…">${esc(drafts[t.id] ?? (old && writings[t.id]?.text || ''))}</textarea><p class="ex-words" id="exc${i}"></p></section>`).join('')}<p class="read-warn" id="exWarn" role="alert"></p><button type="button" class="action" id="exDone">${ends ? 'Topshirish va yuborish' : 'Yuborish va namunani ko‘rish'}</button>`;
  const area = i => $('exw' + i), count = i => { const n = wordsIn(area(i).value); $('exc' + i).textContent = `${n} ta so‘z · ${w.tasks[i].goal || `kamida ${w.tasks[i].min} ta`}`; $('exc' + i).classList.toggle('enough', n >= w.tasks[i].min); return n; };
  let warned = false, over = false, told = false;
  const submit = () => {
    if (over) return;
    over = true;
    closeExam();
    let wrote = 0;
    w.tasks.forEach((t, i) => {
      const text = cleanText(area(i).value);
      if (text) wrote++;
      if (text && writings[t.id]?.text !== text) writings[t.id] = {text, date: new Date().toISOString(), pending: true};
      delete drafts[t.id];
    });
    store('zea-student-writings', writings);
    store('zea-student-drafts', drafts);
    if (user) Promise.resolve(sync()).then(() => dirty && sync()).then(() => box.querySelectorAll('[data-status]').forEach(x => { x.innerHTML = examStatus(x.dataset.status); })).catch(() => {});
    finish(wrote);
  };
  box.onclick = null;
  box.oninput = e => { const i = e.target.dataset.task; if (i === undefined) return; drafts[w.tasks[i].id] = e.target.value; store('zea-student-drafts', drafts); count(i); };
  $('exDone').onclick = () => {
    const n = w.tasks.map((_, i) => count(i)), short = w.tasks.filter((t, i) => n[i] < t.min && (ends || n[i]));
    if (!n.some(Boolean) && !ends) { $('exWarn').textContent = 'Avval kamida bitta topshiriqni yozing.'; area(0).focus(); return; }
    if (short.length && !warned) { warned = true; $('exWarn').textContent = `So‘zlar yetarli emas: ${short.map(t => t.t.replace(/^.*: /, '')).join(', ')}. To‘ldiring yoki shunday topshirish uchun tugmani yana bosing.`; return; }
    submit();
  };
  w.tasks.forEach((_, i) => count(i));
  const born = Date.now(), tick = () => {
    if (!box.isConnected) return clearInterval(examTimer);
    const s = ends ? Math.max(0, Math.ceil((ends - Date.now()) / 1000)) : Math.floor((Date.now() - born) / 1000);
    $('exTime').textContent = `${ends ? 'Qoldi' : 'Vaqt'}: ${spClock(s)}${w.no ? ' / 60:00' : ''}`;
    if (w.no && s >= 3600 && !told) { told = true; toast('1 soat to‘ldi. Imtihonda shu yerda to‘xtaysiz, mashqda esa davom etishingiz mumkin.'); }
    $('exTime').classList.toggle('hurry', ends ? s <= 300 : !!w.no && s >= 3300);
    if (ends && !s) { toast('Vaqt tugadi. Matnlaringiz topshirildi.'); submit(); }
  };
  clearInterval(examTimer);
  examTimer = setInterval(tick, 500);
  tick();
}

/* Speaking */
const examMultiItems = ids => ORDER.flatMap(part => ids[part].map(id => MULTI[part].find(x => x.id === id)).filter(Boolean).flatMap(x => x.q.map(([sec, en, uz, sample]) => ({id: x.id, title: x.t, en, uz, sec, sample, prep: {'1.1': 5, '1.2': 0}[part] ?? 60, kind: PARTS[part][0], img: x.img, cap: x.cap, for: x.for, against: x.against}))));
const examRandom = () => { const some = (p, n) => shuffle(MULTI[p].map(x => x.id)).slice(0, n); return {'1.1': some('1.1', 3), '1.2': some('1.2', 1), '2': some('2', 1), '3': some('3', 1)}; };
function examSpeak(box, speaking, id, finish) {
  const items = Array.isArray(speaking) ? speaking.map(q => ({id, title: q.title || q.en, en: q.en, uz: q.uz, sec: q.sec, prep: q.prep || 0, sample: q.s, kind: q.p})) : examMultiItems(speaking);
  box.oninput = null;
  const speaker = makeSpeaker(box, items, {after: 'Tugatish', finish: () => { const n = items.filter(q => q.said).length; if (n) { spoken[id] = 1; store('zea-student-spoken', spoken); } finish(n, items.length); }});
  closeSpeaker = speaker.close;
  speaker.begin();
}

/* Sahifalar */
// Haqiqiy IELTS testlari: rasmiy saytlarga havolalar. Savollar mualliflik huquqi bilan himoyalangan, shuning uchun nusxa olinmaydi.
const REAL_PLAYER = id => `https://ielts.inspera.com/player/?assessmentRunId=${id}&context=exam`;
const REAL_DEMO = id => `https://demo-ielts.inspera.com/player/?assessmentRunId=${id}&context=exam`;
const REAL_FILES = {listening: 'https://ielts.org/cdn/computer-delivered-sample-tests-listening/ielts-listening-computer-delivered-', reading: 'https://ielts.org/cdn/computer-delivered-sample-tests-academic-reading/ielts-academic-reading-computer-delivered-'};
const REAL_FULL = [
  ['listening', '4 ta audio, 40 savol', 'taxminan 30 daqiqa', 'Audio bir marta eshitiladi, to‘xtatib yoki orqaga qaytarib bo‘lmaydi.', REAL_DEMO(131012334), 'Javoblar', 'https://assets.ctfassets.net/unrdeg6se4ke/8gOk8aDHMcnNLLxthyKt0/36be49c5e37d33f8b70606d0bd2af1d7/IELTS_familiarisation_test_Listening_answers.pdf'],
  ['reading', '3 ta matn, 40 savol', '60 daqiqa', 'Academic Reading. Har bir matnga 20 daqiqadan ajrating.', REAL_DEMO(131013388), 'Javoblar', 'https://assets.ctfassets.net/unrdeg6se4ke/2ggjbjdFDSU7xXTp7Eqxjp/ef3ce074fbb5d9e47db8ee4b3ad45cb0/IELTS_familiarisation_test_Reading_answers.pdf'],
  ['writing', '2 ta topshiriq', '60 daqiqa', 'Task 1: kamida 150 so‘z, Task 2: kamida 250 so‘z.', REAL_DEMO(131013741), 'Baholangan namunalar', 'https://ielts.org/cdn/computer-delivered-sample-tests-academic-writing/ielts-academic-writing-example-responses-to-parts-1-and-2-with-band-scores-and-examiner-comments.pdf'],
  ['speaking', 'Part 1, 2 va 3', '11–14 daqiqa', 'Rasmiy savollar PDF faylda. Taymer qo‘yib, ovoz chiqarib javob bering.', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-sample-tests/ielts-speaking-sample-tasks-2023.pdf']
];
const REAL_TASKS = {
  listening: [['Multiple choice (one answer)', 189697549, 'multiple-choice-one-answer'], ['Multiple choice (more than one answer)', 189696950, 'multiple-choice-more-than-one-answer'], ['Plan, map, diagram labelling', 189695339, 'plan-map-diagram-labelling'], ['Note completion', 189696078, 'note-completion'], ['Table completion', 189652254, 'table-completion'], ['Flow-chart completion', 189697842, 'flow-chart-completion'], ['Sentence completion', 189694885, 'sentence-completion'], ['Short-answer questions', 189694459, 'short-answer']],
  reading: [['True / False / Not Given', 189698592, 'identifying-information-true-flase-not-given'], ['Multiple choice (one answer)', 189731922, 'multiple-choice-one-answer'], ['Multiple choice (more than one answer)', 189731586, 'multiple-choice-more-than-one-answer'], ['Matching features', 189732026, 'matching-features'], ['Matching sentence endings', 189730855, 'matching-sentence-endings'], ['Note completion', 189731313, 'note-completion'], ['Table completion', 189698337, 'table-completion'], ['Sentence completion', 189731169, 'sentence-completion'], ['Summary completion (words from the text)', 189698831, 'summary-completion-selecting-words-from-text'], ['Summary completion (from a list)', 189699146, 'summary-completion-selecting-from-list-of-words-or-phrases']]
};
const realPage = () => {
  const out = (url, text, cls) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${text}<span class="sr-only"> (yangi oynada)</span></a>`;
  return `<a class="backlink" href="#ielts">← IELTS</a><div class="page-head"><div><h1>Haqiqiy IELTS testlari</h1><p>Imtihonni o‘tkazadigan tashkilotlarning rasmiy, bepul testlari. Yangi oynada, haqiqiy imtihon ekranida ochiladi.</p></div></div>
  <h2 class="section-title">To‘liq rasmiy test (Academic)</h2><div class="real-full">${REAL_FULL.map(([s, what, time, tip, url, label, file]) => `<section class="k-${s}"><h3>${icon(s)} ${SKILLS[s][0]}</h3><b>${what} · ${time}</b><p>${tip}</p><div class="actions">${out(url, s === 'speaking' ? 'Savollarni ochish' : 'Testni boshlash', 'action sun')}${file ? out(file, label, 'real-file') : ''}</div></section>`).join('')}</div>
  <p class="note">Bu testlarda taymer yurmaydi: vaqtni telefoningizda o‘zingiz qo‘ying. Bo‘limlarni ketma-ket ishlasangiz, to‘liq mock test bo‘ladi. Ekran kompyuter uchun qilingan, telefonda noqulay bo‘lishi mumkin.</p>
  ${Object.keys(REAL_TASKS).map(s => `<h2 class="section-title">${SKILLS[s][0]}: savol turlari bo‘yicha rasmiy mashqlar</h2><div class="lesson-list">${REAL_TASKS[s].map(([t, id, f], i) => `<div class="lesson-row real-row"><span class="lesson-num">${i + 1}</span><span class="grow"><b lang="en">${esc(t)}</b><small>${out(REAL_FILES[s] + f + '-answer-key.pdf', 'Javoblar', '')}${s === 'listening' ? out(REAL_FILES[s] + f + '-transcript.pdf', 'Audio matni', '') : ''}</small></span>${out(REAL_PLAYER(id), 'Ochish', 'row-go')}</div>`).join('')}</div>`).join('')}
  <h2 class="section-title">Yana rasmiy testlar</h2><div class="lesson-list">${[['British Council: IELTS familiarisation test', 'Ochish uchun ism va email so‘raydi', 'https://cdielts.gelielts.com/'], ['British Council: Academic practice tests', 'To‘rt ko‘nikma bo‘yicha mashqlar', 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic'], ['IDP: Academic practice tests', 'Audio, savollar va javob fayllari', 'https://ielts.idp.com/bangladesh/prepare/ielts-academic-practice-test']].map(([t, p, url]) => `<div class="lesson-row real-row"><span class="grow"><b lang="en">${esc(t)}</b><small>${p}</small></span>${out(url, 'Ochish', 'row-go')}</div>`).join('')}</div>`;
};

// O'qituvchi bergan to'liq testlar: alohida sahifalar (/multilevel-mock-1/, /multilevel-reading-1/)
const REAL_MULTI = {w11: 'Task 1.1: Email to your friend', w12: 'Task 1.2: Email to the festival manager', w2: 'Task 2: Globalization and local cultures'};
const realBest = keys => { const xs = keys.filter(k => k in tests); return xs.map(k => `${k.endsWith('listening') ? 'Listening' : 'Reading'} ${tests[k]}%`).join(' · '); };
const examTiles = r => tiles([
  ...(r === 'multilevel' ? [
    {href: '/multilevel-mock-1/', k: 'k-listening', pic: art('listening'), title: 'Full Mock 1', p: 'Jonli audio bilan: Listening 35, Reading 35 savol va 3 ta Writing.', left: realBest(['real-multilevel-1-listening', 'real-multilevel-1-reading']) || 'Audio 35 daqiqa'},
    {href: '/multilevel-reading-1/', k: 'k-reading', pic: art('reading'), title: 'Reading Mock 1', p: '5 qism, 35 savol. Matn va savollar yonma-yon, daraja oxirida chiqadi.', left: realBest(['real-multilevel-r1']) || '60 daqiqa'}
  ] : []),
  ...(r === 'ielts' ? [{href: '#ielts/real', k: 'k-real', pic: '<b class="cover">IELTS</b>', title: 'Haqiqiy IELTS testlari', p: 'Rasmiy to‘liq test: haqiqiy imtihon ekrani, audiosi va javoblari bilan.', left: 'To‘liq test va 18 ta mashq'}] : []),
  {href: `#${r}/practice`, k: 'k-practice', pic: art('tests'), title: 'Practice tests', p: 'Har ko‘nikma bo‘yicha alohida testlar. Vaqt bosimisiz, javoblar tahlili bilan.', left: `${EXAM[r].practice.length} ta test`},
  {href: `#${r}/mock`, k: 'k-mock', pic: `<b class="cover">${r === 'ielts' ? '9.0' : 'C1'}</b>`, title: r === 'ielts' ? 'O‘quv mock testi' : 'Mock test', p: (r === 'ielts' ? 'Imtihon shaklida biz tuzgan test' : 'To‘liq imtihon') + ': to‘rt bo‘lim ketma-ket, taymer va taxminiy ball bilan.', left: examSaved(r) ? (examSaved(r).step >= 4 ? 'Natijangiz tayyor' : 'Davom ettirish mumkin') : 'Taxminan 2 soat 45 daqiqa'}
], 'pair');
const examSaved = r => read('zea-student-exam', {})[r];
const examSave = (r, run) => { const all = read('zea-student-exam', {}); if (run) all[r] = run; else delete all[r]; store('zea-student-exam', all); };
const examDone = x => { const k = 'exam-' + x.id; return x.skill === 'writing' ? x.tasks.some(t => writings[t.id]) : x.skill === 'speaking' ? !!spoken[k] : k in tests; };
function examPageHtml(r, a, b) {
  if (a === 'real') return realPage();
  const name = EXAM_NAME[r], x = (a === 'practice' || a === 'writing') && examFind(r, b);
  if (a === 'mock') return `<a class="backlink" href="#${r}">← ${name}</a><div class="page-head"><div><h1>${name} ${r === 'ielts' ? 'o‘quv mock testi' : 'Mock test'}</h1><p>${r === 'ielts' ? 'Imtihon shaklida biz tuzgan test' : 'To‘liq imtihon'}: Listening, Reading, Writing va Speaking.</p></div></div><section id="exam"></section>`;
  if (x) return `<a class="backlink" href="#${r}/${a}">← ${name} · ${x.no ? 'Writing' : 'Practice tests'}</a><div class="page-head"><div><h1>${x.no ? `${x.no}-variant: ` : ''}<span lang="en">${esc(x.t)}</span></h1><p>${x.min ? `Tavsiya etilgan vaqt: ${x.min} daqiqa. Vaqt tugasa ham davom etasiz.` : x.parts ? 'Shoshilmay ishlang, oxirida javoblar tahlili chiqadi.' : x.no ? 'Jami 1 soat: Part 1.1 ga 10, Part 1.2 ga 20, Task 2 ga 30 daqiqa ajrating.' : x.tasks ? 'Matningizni yozing, namuna bilan solishtiring va o‘qituvchi bahosini oling.' : 'Taymer bilan gapiring, ovozingizni eshiting va namuna bilan solishtiring.'}</p></div></div><section id="exam"></section>`;
  let n = 0;
  return `<a class="backlink" href="#${r}">← ${name}</a><div class="page-head"><div><h1>${name} Practice tests</h1><p>Ko‘nikmani tanlab, alohida qismlarni mashq qiling.</p></div></div>${EXAM_STEPS.map(s => { const xs = EXAM[r].practice.filter(p => p.skill === s); return xs.length ? `<h2 class="section-title">${SKILLS[s][0]}</h2><div class="lesson-list">${xs.map(p => { n++; const k = 'exam-' + p.id, done = examDone(p); return `<a class="lesson-row" href="#${r}/practice/${p.id}"><span class="lesson-num${done ? ' done' : ''}">${done ? icon('check') : n}</span><span class="grow"><b lang="en">${esc(p.t.replace(/^\w+:? /, m => /^Listening|^Reading|^Writing|^Speaking/.test(m) ? '' : m).replace(/^./, c => c.toUpperCase()))}</b><small>${p.parts ? `${examQuestions(p.parts).length} savol` : p.tasks ? `${p.tasks.length} ta yozma topshiriq, o‘qituvchi tekshiradi` : p.random ? 'har safar yangi savollar' : `${p.speaking.length} savol, taymer va namuna bilan`}</small></span><span class="row-go">${k in tests ? tests[k] + '%' : 'Ochish'}</span></a>`; }).join('')}</div>` : ''; }).join('')}`;
}

function bindExam(r, a, b) {
  const box = $('exam');
  if (!box) return;
  if (a === 'mock') return bindMock(box, r);
  const x = examFind(r, b), again = '<button type="button" class="action secondary" id="exAgain">Qayta ishlash</button>', nextSet = x.no && MW[x.no], list = nextSet ? `<a class="action sun" href="#multilevel/writing/${nextSet.id}">Keyingi variant</a>` : `<a class="action sun" href="#${r}/${a}">${x.no ? 'Hamma variantlar' : 'Boshqa testlar'}</a>`;
  const key = 'exam-' + x.id;
  if (x.parts) {
    const run = {answers: {}};
    examTest(box, {skill: x.skill, parts: x.parts, run, finish: (right, total, {mark, form, two, show}) => {
      mark();
      const p = percent(right, total);
      tests[key] = Math.max(p, tests[key] || 0);
      save('zea-student-tests', tests);
      form.querySelectorAll('[data-script]').forEach(s => { s.outerHTML = `<details class="ex-script"><summary>Audio matni</summary><div lang="en">${x.parts[+s.dataset.script].script.split('\n').map(l => `<p>${esc(l.replace(/^[WMNT]: /, '– '))}</p>`).join('')}</div></details>`; });
      form.querySelectorAll('[data-play]').forEach(b => { b.disabled = false; b.querySelector('span').textContent = 'Yana tinglash'; });
      $('exWarn').textContent = '';
      $('exDone').hidden = true;
      form.insertAdjacentHTML('beforebegin', `<div class="read-result" id="exResult" tabindex="-1">${starRow(p)}<h2>${total} tadan ${right} ta to‘g‘ri</h2><p>Har bir savol ostida dalil ko‘rsatilgan.</p><div class="actions">${again}${list}</div></div>`);
      $('exAgain').onclick = () => bindExam(r, a, b);
      if (two) show(); else ZA_FULL.exit();
      $('exResult').scrollIntoView({behavior: 'smooth', block: 'center'});
      $('exResult').focus({preventScroll: true});
      if (p >= PASS) confetti($('exResult'));
    }});
  } else if (x.tasks) examWrite(box, {w: x, finish: () => {
    ZA_FULL.exit();
    box.className = 'ex-done k-writing';
    box.innerHTML = `<div class="read-result"><h2 tabindex="-1">Matnlaringiz saqlandi</h2><p>O‘zingizning matningizni namuna bilan solishtiring.</p><div class="actions">${again}${list}</div></div>${examWorks(x)}`;
    $('exAgain').onclick = () => bindExam(r, a, b);
    box.scrollIntoView({behavior: 'smooth', block: 'start'});
    if (!user && x.tasks.some(t => writings[t.id])) askName();
  }});
  else examSpeak(box, x.random ? examRandom() : x.speaking, key, (n, total) => {
    box.onclick = null;
    box.className = 'ex-done';
    box.innerHTML = `<div class="read-result"><h2 tabindex="-1">${n ? 'Barakalla!' : 'Endi ovoz chiqarib ko‘ring!'}</h2><p>${total} ta savoldan ${n} tasiga gapirib javob berdingiz.</p><div class="actions">${again}${list}</div></div>`;
    $('exAgain').onclick = () => bindExam(r, a, b);
    box.scrollIntoView({behavior: 'smooth', block: 'center'});
  });
}

function bindMock(box, r) {
  const M = EXAM[r].mock, name = EXAM_NAME[r], key = examKey(r, 'mock');
  let run = examSaved(r);
  const keep = () => examSave(r, run);
  const about = s => s === 'listening' || s === 'reading' ? `${examQuestions(M[s].parts).length} savol, ${M[s].parts.length} qism · ${M[s].min} daqiqa` : s === 'writing' ? `${M.writing.tasks.length} ta topshiriq · ${M.writing.min} daqiqa` : r === 'ielts' ? 'Part 1, 2 va 3 · taxminan 12 daqiqa' : 'Part 1.1, 1.2, 2 va 3 · taxminan 12 daqiqa';
  const steps = now => `<ol class="ex-steps">${EXAM_STEPS.map((s, i) => `<li class="k-${s}${i < now ? ' done' : i === now ? ' now' : ''}"><span>${i < now ? icon('check') : icon(s)}</span><div><b>${SKILLS[s][0]}</b><small>${about(s)}</small></div></li>`).join('')}</ol>`;
  const fresh = () => { if (!confirm('Mock test boshidan boshlanadi. Hozirgi javoblar va ball o‘chadi. Davom etamizmi?')) return; examSave(r, null); run = null; closeExam(); intro(); };
  const top = () => box.scrollIntoView({behavior: 'smooth', block: 'start'});
  const plain = html => { closeExam(); ZA_FULL.exit(); box.onclick = box.oninput = null; box.className = 'ex-done'; box.innerHTML = html; };

  function intro() {
    plain(`<div class="ex-intro">${steps(0)}<p>Bo‘limlar ketma-ket ochiladi, orasida dam olishingiz mumkin. Har bir bo‘limning vaqti boshlangach to‘xtamaydi. Sahifa yopilib qolsa, javoblaringiz shu qurilmada saqlanib turadi.</p><p>Audio brauzer ovozida o‘qiladi. Boshlashdan oldin tekshirib oling.</p><div class="actions"><button type="button" class="action sun" id="mockGo">Mock testni boshlash</button><button type="button" class="action secondary" id="mockSound">${icon('sound')} Ovozni tekshirish</button></div><p id="mockVoice" class="ex-hint" role="status"></p></div>`);
    $('mockSound').onclick = () => { $('mockVoice').textContent = 'Eshityapsizmi?'; examAudio?.(); examAudio = examPlay({script: 'W: Hello. This is a sound check.\nM: If you can hear both of us, you are ready to start.'}, ok => { if ($('mockVoice')) $('mockVoice').textContent = ok ? 'Ovoz ishlayapti. Ikkala gapni eshitgan bo‘lsangiz, boshlayvering.' : 'Inglizcha ovoz topilmadi. Saytni Chrome yoki Edge brauzerida oching.'; }); };
    $('mockGo').onclick = () => { run = {step: 0, answers: {listening: {}, reading: {}}, played: {}, scores: {}, date: new Date().toISOString()}; keep(); start(); };
  }
  function pause() {
    const s = EXAM_STEPS[run.step];
    plain(`<div class="ex-intro">${steps(run.step)}<h2 tabindex="-1">Keyingi bo‘lim: ${SKILLS[s][0]}</h2><p>${about(s)}. ${EXAM_RULE[s](M[s])}</p><div class="actions"><button type="button" class="action sun" id="mockGo">${SKILLS[s][0]} bo‘limini boshlash</button><button type="button" class="action secondary" id="mockSkip">O‘tkazib yuborish</button><button type="button" class="action secondary" id="mockNew">Boshidan boshlash</button></div></div>`);
    $('mockGo').onclick = start;
    $('mockSkip').onclick = () => next();
    $('mockNew').onclick = fresh;
  }
  function next() { run.step++; run.ends = 0; keep(); run.step < 4 ? pause() : result(); top(); }
  function start() {
    const s = EXAM_STEPS[run.step];
    box.onclick = box.oninput = null;
    if (s !== 'speaking' && !run.ends) { run.ends = Date.now() + M[s].min * 60000; keep(); }
    if (s === 'writing') examWrite(box, {w: M.writing, ends: run.ends, old: false, finish: n => { run.scores.writing = n; next(); }});
    else if (s === 'speaking') examSpeak(box, M.speaking, key, n => { run.scores.speaking = n; next(); });
    else {
      const state = {answers: run.answers[s], played: s === 'listening' ? run.played : {}};
      examTest(box, {skill: s, parts: M[s].parts, run: state, plays: M[s].plays, ends: run.ends, mock: true, keep, finish: (right, total) => {
        run.scores[s] = right;
        const id = `${key}-${s}`;
        tests[id] = Math.max(percent(right, total), tests[id] || 0);
        save('zea-student-tests', tests);
        next();
      }});
    }
    top();
  }
  function result() {
    const got = s => run.scores[s], total = s => examQuestions(M[s].parts).length, both = ['listening', 'reading'].filter(s => got(s) !== undefined);
    const band = s => r === 'ielts' ? (ieltsBand(s, got(s)) || '4 dan past') : multiLevel(got(s), total(s))[0] + ' ball';
    const overall = both.length < 2 ? '' : r === 'ielts' ? (b => b.every(Boolean) ? (Math.round((b[0] + b[1]) / 2 * 2) / 2).toFixed(1) : '')(both.map(s => ieltsBand(s, got(s)))) : multiLevel(both.reduce((n, s) => n + got(s), 0), both.reduce((n, s) => n + total(s), 0))[1];
    plain(`<div class="read-result ex-score"><h2 tabindex="-1">${name} mock natijangiz</h2>${overall ? `<p class="ex-overall"><b>${overall}</b> <span>Listening va Reading bo‘yicha taxminiy ${r === 'ielts' ? 'ball' : 'daraja'}</span></p>` : ''}<div class="ex-cards">${EXAM_STEPS.map(s => `<div class="k-${s}"><b>${SKILLS[s][0]}</b>${s in BANDS ? got(s) === undefined ? '<strong>–</strong><small>Topshirilmadi</small>' : `<strong>${band(s)}</strong><small>${total(s)} tadan ${got(s)} ta to‘g‘ri</small><button type="button" class="chip" data-review="${s}">Javoblarni ko‘rish</button>` : s === 'writing' ? `<strong>${got(s) || 0} / ${M.writing.tasks.length}</strong><small>topshiriq yozildi, bahosini o‘qituvchi qo‘yadi</small>` : `<strong>${got(s) || 0}</strong><small>ta savolga gapirdingiz</small>`}</div>`).join('')}</div><p>Ball taxminiy: rasmiy imtihonda jadval har safar biroz farq qiladi, Writing va Speaking’ni esa imtihon oluvchi baholaydi.</p><div class="actions"><button type="button" class="action secondary" id="mockNew">Boshidan ishlash</button><a class="action sun" href="#${r}/practice">Practice tests</a></div></div><section id="mockReview"></section><h2 class="section-title">Yozma ishlar</h2>${examWorks(M.writing)}`);
    $('mockNew').onclick = fresh;
    box.querySelectorAll('[data-review]').forEach(b => { b.onclick = () => { const s = b.dataset.review; examAudio?.(); examTest($('mockReview'), {skill: s, parts: M[s].parts, run: {answers: run.answers[s]}, review: true}); if (!document.documentElement.classList.contains('quiz-full')) $('mockReview').scrollIntoView({behavior: 'smooth', block: 'start'}); }; });
    if (!user && M.writing.tasks.some(t => writings[t.id])) $('mockReview').insertAdjacentHTML('beforebegin', '<p class="note">Yozma ishlaringizni o‘qituvchiga yuborish uchun tepadagi <b>Kirish</b> tugmasi orqali ism va familiyangizni yozing.</p>');
  }
  if (!run) intro();
  else if (run.step >= 4) result();
  else if (run.ends) start();
  else pause();
}
// "Yozma ishlarim" ro'yxati uchun
const examWork = id => { const s = MW.find(x => x.tasks.some(t => t.id === id)); if (s) return {t: s.tasks.find(t => t.id === id).t, l: 'Multilevel', url: '#multilevel/writing/' + s.id}; for (const r in EXAM) { const t = EXAM[r].mock.writing.tasks.find(x => x.id === id); if (t) return {t: t.t, l: EXAM_NAME[r], url: `#${r}/mock`}; const p = EXAM[r].practice.find(x => x.tasks?.some(y => y.id === id)); if (p) return {t: p.tasks.find(y => y.id === id).t, l: EXAM_NAME[r], url: `#${r}/practice/${p.id}`}; } };

accountButton();
render();
if (user) sync().then(ok => { if (ok && user) offerPlacement(); });
else { let asked; try { asked = sessionStorage.getItem('zea-login-seen'); } catch {} if (!asked && !['rules', 'help'].includes(route()[0])) askName(); }
})();
