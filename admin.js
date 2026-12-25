(() => {
'use strict';
const VIDEOS = window.ZA_VIDEOS, READING = window.ZA_READING, GUIDES = window.ZA_GUIDES, WRITING = window.ZA_WRITING, QUIZ_COUNT = Object.keys(window.ZA_QUIZZES).length + Object.keys(WRITING).length + READING.length, LESSONS = window.ZA_LESSONS;
const box = document.getElementById('admin'), out = document.getElementById('logout');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const TOKEN = 'zea-admin-token';
let students = [], canImport = false, query = '', openKey = '', usage = null, view = 'list', span = 0;

document.documentElement.dataset.theme = (() => { try { return JSON.parse(localStorage.getItem('zea-student-theme')) || 'light'; } catch { return 'light'; } })();

const MESSAGES = {
  password: 'Parol noto‘g‘ri.',
  auth: 'Kirish muddati tugadi. Parolni qayta kiriting.',
  setup: 'Admin paroli yoki baza hali ulanmagan. Avval Cloudflare sozlamalarini tugating.',
  many: 'Urinishlar juda ko‘p. 15 daqiqadan keyin qayta urinib ko‘ring.',
  oldPassword: 'Eski saytning admin paroli noto‘g‘ri.',
  oldSite: 'Eski sayt javob bermadi. Birozdan keyin qayta urinib ko‘ring.',
  changed: 'O‘quvchi matnni yangilagan. “Yangilash”ni bosib, yangi matnni o‘qing.',
  mark: 'Avval bahoni tanlang.',
  busy: 'Baza band. Qayta urinib ko‘ring.',
  exists: 'Parol allaqachon yaratilgan. Sahifani yangilab, shu parol bilan kiring.',
  short: 'Parol kamida 10 ta belgidan iborat bo‘lsin.',
  429: 'Urinishlar juda ko‘p. Bir daqiqadan keyin qayta urinib ko‘ring.'
};
async function api(body) {
  let res, data = {};
  try {
    res = await fetch('/api/admin', {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + (sessionStorage.getItem(TOKEN) || '')}, body: JSON.stringify(body)});
    data = await res.json();
  } catch {}
  if (!res?.ok || data.error) throw Object.assign(new Error(MESSAGES[data.error] || MESSAGES[res?.status] || 'Serverga ulanib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.'), {code: data.error});
  return data;
}

function loginView(message = '') {
  out.hidden = true;
  box.innerHTML = `<form class="login-card"><h1>Admin sifatida kirish</h1><label>Parol<input type="password" name="password" autocomplete="current-password" required autofocus></label><p class="form-error" role="alert">${esc(message)}</p><button class="action">Kirish</button></form>`;
  const form = box.querySelector('form');
  form.password.focus();
  form.onsubmit = async e => {
    e.preventDefault();
    const b = form.querySelector('button');
    b.disabled = true;
    try {
      sessionStorage.setItem(TOKEN, (await api({action: 'login', password: form.password.value})).token);
      load();
    } catch (err) { form.querySelector('.form-error').textContent = err.message; b.disabled = false; }
  };
}

function setupView() {
  out.hidden = true;
  box.innerHTML = '<form class="login-card"><h1>Admin parolini yarating</h1><p>Kamida 10 ta belgi. Uni yozib qo‘ying: keyin admin sahifasiga shu parol bilan kirasiz.</p><label>Yangi parol<input type="password" name="password" autocomplete="new-password" minlength="10" maxlength="200" required></label><label>Parolni takrorlang<input type="password" name="again" autocomplete="new-password" required></label><p class="form-error" role="alert"></p><button class="action">Saqlash va kirish</button></form>';
  const form = box.querySelector('form'), error = form.querySelector('.form-error');
  form.password.focus();
  form.onsubmit = async e => {
    e.preventDefault();
    if (form.password.value !== form.again.value) { error.textContent = 'Ikki parol bir xil emas.'; return; }
    const b = form.querySelector('button');
    b.disabled = true;
    try {
      await api({action: 'setup', password: form.password.value});
      sessionStorage.setItem(TOKEN, (await api({action: 'login', password: form.password.value})).token);
      load();
    } catch (err) { error.textContent = err.message; b.disabled = false; }
  };
}
async function start() {
  try { const s = await api({action: 'status'}); s.canSetup ? setupView() : loginView(s.ready ? '' : MESSAGES.setup); }
  catch (err) { loginView(err.message); }
}

async function load() {
  out.hidden = false;
  box.innerHTML = '<p class="note">O‘quvchilar yuklanmoqda…</p>';
  try { const [data, time] = await Promise.all([api({action: 'list'}), api({action: 'time'}).catch(() => null)]); usage = time?.usage ?? null; canImport = !!data.canImport; students = data.students.sort((a, b) => b.seen.localeCompare(a.seen)); listView(); }
  catch (err) { if (err.code) { sessionStorage.removeItem(TOKEN); loginView(err.message); } else { box.innerHTML = `<p class="note">${esc(err.message)}</p><p><button class="action" id="retry">Qayta urinish</button></p>`; document.getElementById('retry').onclick = load; } }
}

const pad = n => String(n).padStart(2, '0');
const when = s => { const d = new Date(s); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const KNOWN = new Set([...VIDEOS, ...READING, ...LESSONS].map(x => x.id));
// Olib tashlangan darslar (masalan, C2) hisobga kirmaydi
const size = o => Object.keys(o || {}).filter(id => KNOWN.has(id)).length;
const average = s => { const v = Object.values(s.tests || {}); return v.length ? Math.round(v.reduce((a, b) => a + b) / v.length) + '%' : '—'; };
const fold = s => s.toLowerCase().replace(/[‘’ʻʼ`´′]/g, "'");

const EXAM_NAMES = {}, EXAM_TASKS = {};
for (const [r, name] of [['ielts', 'IELTS'], ['multilevel', 'Multilevel']]) {
  const e = window.ZA_EXAMS[r];
  for (const s of ['listening', 'reading']) EXAM_NAMES[`mock-${r}-1-${s}`] = `${name} Mock 1: ${s === 'reading' ? 'Reading' : 'Listening'}`;
  for (const p of e.practice) EXAM_NAMES['exam-' + p.id] = `${name} practice: ${p.t}`;
  for (const t of [...e.mock.writing.tasks, ...e.practice.flatMap(p => p.tasks || [])]) { EXAM_NAMES[t.id] = t.t; EXAM_TASKS[t.id] = t.task; }
}
for (const [id, x] of Object.entries(window.ZA_TEXTS || {})) { const [s, l, t] = x.split('\n')[0].split('|'); EXAM_NAMES['ex-' + id] = `${l} · ${s === 'speaking' ? 'Speaking' : 'Writing'} matnli dars: ${t}`; const lines = x.split('\n'), task = lines.find(k => k.startsWith('T ')); if (task) { EXAM_NAMES[id] = `${l} · Writing: ${t}`; EXAM_TASKS[id] = [task.slice(2), ...lines.filter(k => k[0] === '&').map(k => k.slice(2).split('|').join(' · '))].join('\n'); } }
for (const v of VIDEOS) if (v.s === 'grammar') EXAM_NAMES['ex-' + v.id] = `${v.l} · Grammar mashqlari: ${v.t}`;
['Present Simple', 'Present Continuous', 'Past Simple', 'Past Continuous', 'Present Perfect', 'Present Perfect Continuous', 'Past Perfect', 'Future Simple (will)', 'Be going to', 'Used to', 'Modals: Can / Could / Be able to', 'Modals: Must / Have to / Should', 'Zero & First Conditionals', 'Second Conditional', 'Passive Voice (Present & Past)', 'Reported Speech', 'Relative Clauses', 'Comparatives & Superlatives', 'Countable & Uncountable Nouns', 'Gerund vs. Infinitive'].forEach((t, i) => { EXAM_NAMES['gm-' + (i + 1)] = `Grammar Master: ${t}`; });
['Travel and Transport', 'Hobbies, Sport and Games', 'Science and Technology', 'Media and Communication', 'People and Daily Life', 'Education and Learning', 'Shopping and Money', 'Work and Careers', 'Health and Fitness', 'Food and Drink', 'Nature and the Environment', 'Weather and Seasons', 'Friends and Relations', 'Home and Accommodation', 'Fashion and Clothes', 'Crime and the Law', 'Entertainment and Arts', 'Feelings and Emotions', 'City Life and Places', 'Future Plans and Ambitions'].forEach((t, i) => { EXAM_NAMES['vm-' + (i + 1)] = `Vocabulary Master: ${t}`; });
['Present Perfect vs. Past Simple', 'Present Perfect Continuous', 'Past Perfect & Past Perfect Continuous', 'Narrative Tenses', 'Future Forms (will, going to, Present Cont. & Simple)', 'Future Continuous & Future Perfect', 'Modal Verbs of Deduction (Present)', 'Modals in the Past', 'Passive Voice (All Tenses & Modals)', 'Causative Form (have / get something done)', 'Conditionals: Zero, First & Second', 'Third & Mixed Conditionals', 'Wishes & Regrets (wish / if only)', 'Reported Speech (Statements, Questions & Commands)', 'Relative Clauses (Defining & Non-defining)', 'Gerunds & Infinitives (Meaning Change)', 'Used to, Be used to & Get used to', 'Comparisons & Modifiers', 'Linkers of Contrast & Purpose', 'Inversion & Emphasis (Cleft Sentences)'].forEach((t, i) => { EXAM_NAMES['gm2-' + (i + 1)] = `Grammar Master B1–B2: ${t}`; });
['Work & Career Development', 'Higher Education & Learning', 'Technology & Innovation', 'Environment & Sustainability', 'Health & Modern Medicine', 'Society & Global Issues', 'Media & Journalism', 'Economy & Personal Finance', 'Travel & Cultural Exchange', 'Law, Crime & Justice', 'Science & Space Exploration', 'Arts, Culture & Literature', 'Urbanization & City Life', 'Psychology & Human Behavior', 'Consumerism & Marketing', 'Sports & Competitiveness', 'Food Industry & Nutrition', 'History & Cultural Heritage', 'Leadership & Management', 'Artificial Intelligence & Future'].forEach((t, i) => { EXAM_NAMES['vm2-' + (i + 1)] = `Vocabulary Master B1–B2: ${t}`; });
['Diplomacy & International Relations', 'Macroeconomics & Trade Policy', 'Bioethics & Genetic Engineering', 'Architecture & Sustainable Design', 'Rhetoric, Debate & Persuasion', 'Cognitive Science & Memory', 'Corporate Strategy & Mergers', 'Constitutional Law & Human Rights', 'Climate Engineering & Energy Transition', 'Digital Privacy & Data Economy', 'Philosophy & Moral Reasoning', 'Linguistics & Communication Nuances', 'Geopolitics & Conflict Resolution', 'Epidemiology & Public Health Policy', 'Aesthetics, Cinema & Performing Arts', 'Behavioral Economics & Decision Making', 'Demographics & Aging Societies', 'Investigative Reporting & Information Warfare', 'Academic Research & Methodology', 'Space Law & Interplanetary Future'].forEach((t, i) => { EXAM_NAMES['vm3-' + (i + 1)] = `Vocabulary Master B2–C1: ${t}`; });
Object.assign(EXAM_NAMES, {'real-multilevel-1-listening': 'Multilevel Full Mock 1: Listening', 'real-multilevel-1-reading': 'Multilevel Full Mock 1: Reading', 'real-multilevel-r1': 'Multilevel Reading Mock 1'});
for (const [k, t, task] of [
  ['w11', 'Task 1.1', 'Festivalning asosiy ijrochisi kelmay qoldi. Do‘stingizga email: vaziyat, fikringiz va borish-bormasligingiz. 50 so‘z atrofida.'],
  ['w12', 'Task 1.2', 'Shu vaziyatda festival menejeriga rasmiy email: qaroringiz, sababi va taklifingiz. 120–150 so‘z.'],
  ['w2', 'Task 2', 'What impact has globalization had on local cultures and traditions? 180–200 so‘z.']
]) { EXAM_NAMES['real-multilevel-1-' + k] = `Multilevel Full Mock 1: Writing ${t}`; EXAM_TASKS['real-multilevel-1-' + k] = task; }
["An Early Cultural Tourist", "Australia's Airborne Dentists", "Book review: Triumph of the City", "Brassicas", "Fishbourne Roman Palace", "Footprints in the muds of time", "Katherine Mansfield", "Sleep Study on Modern-Day Hunter-Gatherers Dispels Popular Notions", "Slow food organization", "Sorry-who are you?", "Sydney Opera House", "The Baobabs of Madagascar", "The development of the bicycle", "The early history of olive oil", "The History of Dolls", "The Importance of Business Cards", "The Origins of Weather Forecasting", "The Pyramid of Cestius", "THE STORY OF SILK", "The Whale Goes to Court", "Traditional Māori Fishing Hooks", "What Lucy Taught Us", "William Gilbert and Magnetism", "Wood: A Valuable Resource in New Zealand's Economy"].forEach((t, i) => { EXAM_NAMES['ir1-' + (i + 1)] = `IELTS Passage 1: ${t}`; });
["A BRIEF HISTORY OF HUMANS AND FOOD", "A new look for Talbot Park", "Coins – the first form of money", "Coral Reefs", "Detection of a Meteorite Lake", "Healthy buildings, productive people", "How do plants talk to each other?", "Insect decision-making", "King Croc", "Mammoth kill", "Memory and Age", "Multi-tasking and the brain", "Nanotechnology", "Paternity Leave", "Playing Soccer", "Public Art Programs: Research Update", "Should we stop eating meat?", "The conquest of malaria in Italy", "The Constant Evolution of the Humble Tomato", "The Future of Food Packaging", "The Power of Smell", "The Return of the Black-footed Ferret", "Why Do We Need Sleep?", "Why don't we sleep?"].forEach((t, i) => { EXAM_NAMES['ir2-' + (i + 1)] = `IELTS Passage 2: ${t}`; });
["Simple sentences", "Expanding simple sentences", "Compound sentences", "Complex sentences", "Sentence variety", "Tenses", "Articles and agreement", "Comparing", "Relative clauses", "Participle clauses", "Conditionals", "Passive", "Noun clauses", "Nominalisation", "Modals and hedging", "Cohesion", "Emphasis and inversion", "Task 1 grammar", "Task 2 grammar", "Speaking grammar"].forEach((t, i) => { EXAM_NAMES[`ig-${i + 1}`] = `IELTS Grammar: ${t}`; });
["Education", "Work and careers", "Health", "Food", "Family", "People", "Technology", "The environment", "Cities and housing", "Transport", "Travel", "Crime", "Media", "Globalisation", "Government", "Money", "Culture", "Sport", "Art and books", "Animals and science"].forEach((t, i) => { EXAM_NAMES[`iv-${i + 1}`] = `IELTS Vocabulary: ${t}`; });
// packs.js dagi alohida sahifalar: IELTS, olimpiada va SAT
for (const [id, name] of [['rp1', 'IELTS Passage 1'], ['rp2', 'IELTS Passage 2'], ['rp3', 'IELTS Passage 3'], ['il', 'IELTS'], ['op', 'Olimpiada mashqi']]) window.ZA_PACKS[id].t.forEach((t, i) => { EXAM_NAMES[`${id}-${i + 1}`] = `${name}: ${t}`; });
for (const [id, t] of window.ZA_DESTINATION) for (let n = 1; n <= 30; n++) EXAM_NAMES[`od-${id}-${n}`] = `${t}: ${n}-bo‘lim`;
for (const g of [9, 10, 11]) for (let y = 2021; y <= 2026; y++) { EXAM_NAMES[`ol${g}-t${y}`] = `Olimpiada ${g}-sinf: Tuman ${y}`; EXAM_NAMES[`ol${g}-v${y}`] = `Olimpiada ${g}-sinf: Viloyat ${y}`; }
for (const [id, t] of [['sr', 'SAT Reading'], ['sg', 'SAT Grammar'], ['sv', 'SAT Power Vocab'], ['sb', 'SAT Question Bank']]) for (let n = 1; n <= 12; n++) EXAM_NAMES[`${id}-${n}`] = `${t}: ${n}-${id === 'sb' ? 'mavzu' : 'bob'}`;
Object.assign(EXAM_NAMES, {'if-1': 'IELTS Listening + Reading Full Test', 'sm-1': 'SAT Mock Test 1'});
for (const x of window.ZA_MULTI_LEARN) EXAM_NAMES[x.id] = `Multilevel Writing darsi: ${x.t}`;
for (const x of window.ZA_MULTI_WRITING) for (const t of x.tasks) { EXAM_NAMES[t.id] = `${t.t} (${x.t})`; EXAM_TASKS[t.id] = (t.help[0] === '1' ? `${x.intro}\n${x.letter}\n\n` : '') + t.task; }
const title = id => { if (EXAM_NAMES[id]) return EXAM_NAMES[id]; const v = VIDEOS.find(x => x.id === id), r = READING.find(x => x.id === id), g = GUIDES.find(x => x.id === id); return g ? `${g.l} · Writing: ${g.t}` : v ? `${v.l} · ${v.t}` : r ? `${r.l} · Reading: ${r.t}` : id; };
const taskOf = id => EXAM_TASKS[id] || GUIDES.find(g => g.id === id)?.task || WRITING[id]?.split('\n').find(l => l[0] === '?')?.slice(2) || '';
const unread = s => Object.values(s.writings || {}).filter(w => !w.review).length;
const badge = s => unread(s) ? `<span class="unread">${unread(s)} ta yangi matn</span>` : '';
const waiting = () => { const n = students.reduce((a, s) => a + unread(s), 0); return n ? ` Tekshirilmagan yozma ish: ${n} ta.` : ''; };
const reviewState = w => w.review ? `Baholangan: ${w.review.mark} / 5` : 'Tekshirilmagan';
const writingsHtml = s => { const all = Object.entries(s.writings || {}).sort((a, b) => !!a[1].review - !!b[1].review || b[1].date.localeCompare(a[1].date)); return all.length ? `<section class="works"><h3>Yozma ishlar</h3>${all.map(([id, w]) => `<details${w.review ? '' : ' open'}><summary>${esc(title(id))} · <span data-state>${reviewState(w)}</span></summary><p class="muted">${esc(taskOf(id))}</p><div class="work-text" lang="en">${esc(w.text)}</div><p class="muted small">${when(w.date)} · ${w.text.split(/\s+/).length} ta so‘z</p><form class="review-form" data-key="${s.key}" data-id="${esc(id)}" data-date="${esc(w.date)}"><label>Baho<select name="mark"><option value="">Tanlang</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n}"${w.review?.mark === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label class="grow">Izoh (o‘quvchi ko‘radi)<textarea name="note" rows="2" maxlength="1000">${esc(w.review?.note || '')}</textarea></label><button class="action">Saqlash</button><p class="form-error" role="status"></p></form></details>`).join('')}</section>` : ''; };

function details(s) {
  const rows = Object.entries(s.tests || {}).map(([id, p]) => `<li><span>${esc(title(id))}</span><b class="${p >= 70 ? 'good' : 'low'}">${p}%</b></li>`).join('');
  const untested = Object.keys(s.videos || {}).filter(id => !(id in (s.tests || {}))).map(id => `<li><span>${esc(title(id))}</span></li>`).join('');
  const lessons = Object.entries(s.progress || {}).map(([id, p]) => { const l = LESSONS.find(x => x.id === id); return `<li><span>${esc(l ? `${l.level} · ${l.title}` : id)}</span><b class="${p.score >= 80 ? 'good' : 'low'}">${p.score}%</b></li>`; }).join('');
  const p = s.placement, level = p ? `<li><span>${esc(p.level.replace('C2', 'C1'))} daraja, endi ${esc(p.study.replace('C2', 'C1'))} ni o‘qiydi</span><b>${when(p.date)}</b></li>${p.gaps.map(id => `<li><span>Xato qilgan mavzusi: ${esc(title(id))}</span></li>`).join('')}` : '';
  const part = (name, items) => `<section><h3>${name}</h3>${items ? `<ul>${items}</ul>` : '<p class="muted">Hali yo‘q.</p>'}</section>`;
  return `${writingsHtml(s)}<div class="student-detail">${part('Daraja testi', level)}${part('Testlar', rows)}${part('Ko‘rgan, test ishlanmagan videolar', untested)}${part('Matnli darslar', lessons)}</div><div class="detail-foot"><span class="muted">Birinchi kirgan: ${when(s.created)}</span><button type="button" class="action danger" data-delete="${s.key}">O‘quvchini o‘chirish</button></div>`;
}

const importForm = `<details class="import"><summary>Eski saytdagi natijalarni ko‘chirish</summary><form><p>Eski (netlify.app) saytning admin parolini yozing. O‘quvchilar va natijalari shu yerga qo‘shiladi, bu yerdagilar o‘chmaydi.</p><label>Eski saytning admin paroli<input type="password" name="password" autocomplete="off" required></label><p class="form-error" role="alert"></p><button class="action">Ko‘chirish</button></form></details>`;
function bindImport() {
  const form = box.querySelector('.import form'), button = form.querySelector('button');
  form.onsubmit = async e => {
    e.preventDefault();
    button.disabled = true;
    button.textContent = 'Ko‘chirilmoqda…';
    form.querySelector('.form-error').textContent = '';
    try {
      const {added, updated} = await api({action: 'import', password: form.password.value});
      await load();
      alert(`Ko‘chirildi. Yangi o‘quvchi: ${added} ta, natijasi birlashtirilgan: ${updated} ta.`);
    } catch (err) { form.querySelector('.form-error').textContent = err.message; button.disabled = false; button.textContent = 'Ko‘chirish'; }
  };
}

// Foydalanish vaqti: usage[key] = [bugun, 7 kun, jami] soniyada
const SPANS = ['Bugun', '1 hafta', 'Jami'];
const spent = sec => { const m = Math.floor(sec / 60); return !sec ? '—' : m < 1 ? '1 daqiqadan kam' : `${m >= 60 ? `${Math.floor(m / 60)} soat ` : ''}${m % 60 ? `${m % 60} daqiqa` : ''}`.trim(); };
const viewTabs = () => `<div class="filter admin-tabs" role="group" aria-label="Ko‘rinish"><button type="button" class="chip" data-view="list" aria-pressed="${view === 'list'}">Natijalar</button><button type="button" class="chip" data-view="time" aria-pressed="${view === 'time'}">Foydalanish vaqti</button></div>`;
function timeView() {
  const of = s => usage?.[s.key] ?? [0, 0, 0], all = [...students].sort((a, b) => of(b)[span] - of(a)[span] || b.seen.localeCompare(a.seen));
  const used = all.filter(s => of(s)[span]), top = used.length ? of(used[0])[span] : 0, sum = used.reduce((n, s) => n + of(s)[span], 0);
  box.innerHTML = `<div class="page-head"><div><h1>Foydalanish vaqti</h1><p>${usage ? `${['Bugun', 'Oxirgi 7 kunda', 'Hisob boshlangandan beri'][span]} ${used.length} ta o‘quvchi foydalangan${sum ? `, hammasi bo‘lib ${spent(sum)}` : ''}.` : 'Vaqtlarni yuklab bo‘lmadi. “Yangilash”ni bosing.'}</p></div><button type="button" class="action secondary" id="refresh">Yangilash</button></div>
  ${viewTabs()}<div class="filter admin-tabs" role="group" aria-label="Davr">${SPANS.map((t, i) => `<button type="button" class="chip" data-span="${i}" aria-pressed="${i === span}">${t}</button>`).join('')}</div>
  <div class="table-wrap"><table class="students time-table"><thead><tr><th>№</th><th>O‘quvchi</th><th>${SPANS[span]}</th>${SPANS.map((t, i) => i === span ? '' : `<th>${t}</th>`).join('')}<th>Oxirgi kirish</th></tr></thead><tbody>${all.map((s, i) => { const t = of(s); return `<tr${t[span] ? '' : ' class="unused"'}><td>${t[span] ? i + 1 : ''}</td><td><b>${esc(s.first)} ${esc(s.last)}</b></td><td><b>${spent(t[span])}</b><div class="time-bar"><i style="width:${top ? t[span] / top * 100 : 0}%"></i></div></td>${SPANS.map((_, n) => n === span ? '' : `<td>${spent(t[n])}</td>`).join('')}<td>${when(s.seen)}</td></tr>`; }).join('') || '<tr><td colspan="6">Hali o‘quvchi yo‘q.</td></tr>'}</tbody></table></div>
  <p class="muted small">Faqat sayt ochiq va o‘quvchi ishlayotgan vaqt hisoblanadi: 5 daqiqa harakatsiz tursa, hisob to‘xtaydi. Vaqt faqat ism bilan kirganlarda yoziladi.</p>`;
  document.getElementById('refresh').onclick = load;
}
function listView() {
  if (view === 'time') return timeView();
  const day = Date.now() - 7 * 864e5, active = students.filter(s => Date.parse(s.seen) > day).length;
  box.innerHTML = `<div class="page-head"><div><h1>O‘quvchilar</h1><p>${students.length} ta o‘quvchi, oxirgi 7 kunda ${active} tasi kirgan.<span id="waiting">${waiting()}</span></p></div><button type="button" class="action secondary" id="refresh">Yangilash</button></div>
  ${viewTabs()}${students.length ? '<input type="search" id="search" class="search" placeholder="Ism yoki familiya bo‘yicha qidirish" aria-label="O‘quvchini qidirish"><div class="table-wrap"><table class="students"><thead><tr><th>O‘quvchi</th><th>Daraja</th><th>Videolar</th><th>Testlar</th><th>O‘rtacha ball</th><th>Matnli dars</th><th>Oxirgi kirish</th></tr></thead><tbody id="rows"></tbody></table></div>' : '<div class="empty-panel"><h2>Hali o‘quvchi yo‘q</h2><p>O‘quvchilar saytga ism va familiya bilan kirsa, shu yerda ko‘rinadi.</p></div>'}${canImport ? importForm : ''}`;
  if (canImport) bindImport();
  document.getElementById('refresh').onclick = load;
  const search = document.getElementById('search');
  if (!search) return;
  search.value = query;
  search.oninput = () => { query = search.value; rows(); };
  rows();
}
function rows() {
  const shown = students.filter(s => fold(`${s.first} ${s.last} ${s.first}`).includes(fold(query.trim())));
  document.getElementById('rows').innerHTML = shown.map(s => `<tr><td><button type="button" class="name" data-open="${s.key}" aria-expanded="${s.key === openKey}">${esc(s.first)} ${esc(s.last)}</button><span data-badge="${s.key}">${badge(s)}</span></td><td>${s.placement ? esc(s.placement.level.replace('C2', 'C1')) : '—'}</td><td>${size(s.videos)} / ${VIDEOS.length}</td><td>${size(s.tests)} / ${QUIZ_COUNT}</td><td>${average(s)}</td><td>${size(s.progress)} / ${LESSONS.length}</td><td>${when(s.seen)}</td></tr>${s.key === openKey ? `<tr class="open"><td colspan="7">${details(s)}</td></tr>` : ''}`).join('') || '<tr><td colspan="7">Bunday o‘quvchi topilmadi.</td></tr>';
}
box.addEventListener('click', async e => {
  const tab = e.target.closest('[data-view],[data-span]');
  if (tab) {
    if (tab.dataset.view) view = tab.dataset.view; else span = +tab.dataset.span;
    listView();
    box.querySelector(tab.dataset.view ? `[data-view="${view}"]` : `[data-span="${span}"]`)?.focus();
    return;
  }
  const open = e.target.closest('[data-open]'), del = e.target.closest('[data-delete]');
  if (open) { openKey = openKey === open.dataset.open ? '' : open.dataset.open; rows(); box.querySelector(`[data-open="${open.dataset.open}"]`)?.focus(); }
  if (del) {
    const s = students.find(x => x.key === del.dataset.delete);
    if (!confirm(`${s.first} ${s.last} va uning hamma natijalari o‘chirilsinmi? Buni qaytarib bo‘lmaydi.`)) return;
    del.disabled = true;
    try { await api({action: 'delete', key: s.key}); students = students.filter(x => x !== s); openKey = ''; listView(); }
    catch (err) { alert(err.message); del.disabled = false; }
  }
});
box.addEventListener('submit', async e => {
  const f = e.target.closest('.review-form');
  if (!f) return;
  e.preventDefault();
  const {key, id, date} = f.dataset, b = f.querySelector('button'), say = f.querySelector('.form-error');
  if (!f.mark.value) { say.textContent = MESSAGES.mark; return; }
  b.disabled = true;
  say.textContent = ''; say.style.color = '';
  try {
    const {review} = await api({action: 'review', key, id, date, mark: +f.mark.value, note: f.note.value});
    const s = students.find(x => x.key === key);
    s.writings[id].review = review;
    say.style.color = 'var(--ok)'; say.textContent = 'Saqlandi. O‘quvchi saytga kirganda ko‘radi.';
    f.closest('details').querySelector('[data-state]').textContent = reviewState(s.writings[id]);
    box.querySelector(`[data-badge="${key}"]`).innerHTML = badge(s);
    document.getElementById('waiting').textContent = waiting();
  } catch (err) { say.textContent = err.message; }
  b.disabled = false;
});
out.onclick = () => { sessionStorage.removeItem(TOKEN); students = []; loginView(); };
sessionStorage.getItem(TOKEN) ? load() : start();
})();
