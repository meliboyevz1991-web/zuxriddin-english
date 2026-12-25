// Yengil 3D chizuvchi (kutubxonasiz, WebGL) va ikkita sahna: darajalar xaritasi va Top 5 kuboklari.
// WebGL ishlamaydigan qurilmada funksiyalar false qaytaradi, sahifada oddiy ko'rinish qoladi.
(() => {
'use strict';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
// Joylashuv: siljitish, Y o'qi atrofida burish, kattalik, yon tomonga og'dirish
const place = (x, y, z, turn = 0, size = 1, tilt = 0) => { const c = Math.cos(turn), s = Math.sin(turn), a = Math.cos(tilt), b = Math.sin(tilt); return new Float32Array([c * a * size, b * size, -s * a * size, 0, -c * b * size, a * size, s * b * size, 0, s * size, 0, c * size, 0, x, y, z, 1]); };
const sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
// Tasodifga o'xshash, lekin har safar bir xil son
const noise = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

class Shape {
  d = [];
  tri(a, b, c, col, na, nb, nc) { const n = na ? 0 : unit(cross(sub(b, a), sub(c, a))); for (const [p, q] of [[a, na], [b, nb], [c, nc]]) this.d.push(...p, ...(q || n), ...col); return this; }
  quad(a, b, c, d, col, n) { return n ? this.tri(a, b, c, col, n[0], n[1], n[2]).tri(a, c, d, col, n[0], n[2], n[3]) : this.tri(a, b, c, col).tri(a, c, d, col); }
  // Aylanma shakl: profil [[radius, balandlik], …]. smooth - silliq, bo'lmasa qirrali
  turn(profile, n, color, {at = [0, 0, 0], smooth = false, rough = 0, spin = 0} = {}) {
    const col = typeof color === 'function' ? color : (c => () => c)(rgb(color));
    const side = profile.map((p, j) => { const a = profile[Math.max(j - 1, 0)], b = profile[Math.min(j + 1, profile.length - 1)]; return unit([b[1] - a[1], a[0] - b[0]]); });
    const pt = (i, j) => { const k = i % n, t = k / n * Math.PI * 2 + spin, r = profile[j][0] * (1 + rough * (noise(k * 7 + j * 3 + n) - .5)); return [at[0] + Math.cos(t) * r, at[1] + profile[j][1], at[2] + Math.sin(t) * r]; };
    const nr = (i, j) => { const t = i / n * Math.PI * 2 + spin; return [Math.cos(t) * side[j][0], side[j][1], Math.sin(t) * side[j][0]]; };
    for (let j = 0; j + 1 < profile.length; j++) for (let i = 0; i < n; i++) this.quad(pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j), col(i, j), smooth && [nr(i, j), nr(i, j + 1), nr(i + 1, j + 1), nr(i + 1, j)]);
    return this;
  }
  ball(x, y, z, r, color, n = 10, smooth = true) { const m = Math.max(4, n >> 1); return this.turn(Array.from({length: m + 1}, (_, j) => { const t = j / m * Math.PI - Math.PI / 2; return [Math.cos(t) * r, Math.sin(t) * r]; }), n, color, {at: [x, y, z], smooth}); }
  box(x, y, z, w, h, d, color) {
    const c = rgb(color), X = [x - w / 2, x + w / 2], Y = [y, y + h], Z = [z - d / 2, z + d / 2], p = (i, j, k) => [X[i], Y[j], Z[k]];
    for (const f of [[0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], [0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1], [0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0], [1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0], [0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1], [0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1]]) this.quad(p(f[0], f[1], f[2]), p(f[3], f[4], f[5]), p(f[6], f[7], f[8]), p(f[9], f[10], f[11]), c);
    return this;
  }
  // Egri chiziq bo'ylab quvur (kubok dastasi)
  tube(path, r, color, n = 8) {
    const c = rgb(color), rings = path.map((p, i) => { const d = unit(sub(path[Math.min(i + 1, path.length - 1)], path[Math.max(i - 1, 0)])), u = [0, 0, 1], v = cross(d, u); return Array.from({length: n + 1}, (_, k) => { const t = k / n * Math.PI * 2, q = u.map((a, m) => a * Math.cos(t) + v[m] * Math.sin(t)); return [p.map((a, m) => a + q[m] * r), q]; }); });
    for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) { const q = [rings[i][k], rings[i + 1][k], rings[i + 1][k + 1], rings[i][k + 1]]; this.quad(...q.map(x => x[0]), c, q.map(x => x[1])); }
    return this;
  }
}

const VS = 'attribute vec3 p,n,c;uniform mat4 vp,m;varying vec3 N,C,W;void main(){vec4 w=m*vec4(p,1.);W=w.xyz;N=mat3(m)*n;C=c;gl_Position=vp*w;}';
const FS = `precision mediump float;varying vec3 N,C,W;uniform vec3 eye;uniform float metal,glow;
void main(){vec3 v=normalize(eye-W),n=normalize(N);if(dot(n,v)<0.)n=-n;vec3 L=normalize(vec3(-.45,.8,.55));
float d=max(dot(n,L),0.);vec3 a=mix(vec3(.46,.36,.62),vec3(.72,.74,.86),n.y*.5+.5),o=C*(a+vec3(.62,.56,.46)*d);
if(metal>0.){vec3 r=reflect(-v,n);float e=.74+.42*smoothstep(-.5,.6,r.y)+.42*smoothstep(.55,.8,r.x)*smoothstep(-.3,.2,r.y)-.22*smoothstep(.35,.6,-r.x)*smoothstep(.95,.7,-r.x);o=C*e+vec3(1.,.96,.88)*pow(max(dot(r,L),0.),26.)*.8;}
o=mix(o,C*1.12,glow);gl_FragColor=vec4(o,1.);}`;

function stage(canvas) {
  const gl = canvas.getContext('webgl', {antialias: true, alpha: true, powerPreference: 'low-power'});
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
  ['p', 'n', 'c'].forEach((k, i) => gl.bindAttribLocation(pr, i, k));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.enable(gl.DEPTH_TEST);
  const u = Object.fromEntries(['vp', 'm', 'eye', 'metal', 'glow'].map(k => [k, gl.getUniformLocation(pr, k)]));
  [0, 1, 2].forEach(i => gl.enableVertexAttribArray(i));
  let vp, w = 1, h = 1;
  return {
    get lost() { return gl.isContextLost(); },
    mesh(shape) { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.d), gl.STATIC_DRAW); return {b, n: shape.d.length / 9}; },
    free(m) { gl.deleteBuffer(m.b); },
    // Kamera (0, y, dist) nuqtasidan pastga qiya qaraydi
    begin(fov, dist, pitch, lift = 0) {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth || 1; h = canvas.clientHeight || 1;
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const f = 1 / Math.tan(fov / 2), near = 1, far = 80, c = Math.cos(pitch), s = Math.sin(pitch);
      const view = new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, -lift * c, -lift * s - dist, 1]);
      vp = mul(new Float32Array([f * h / w, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]), view);
      gl.uniformMatrix4fv(u.vp, false, vp);
      gl.uniform3f(u.eye, 0, lift + s * dist, c * dist);
    },
    draw(m, at, metal = 0, glow = 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
      for (let i = 0; i < 3; i++) gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12);
      gl.uniformMatrix4fv(u.m, false, at); gl.uniform1f(u.metal, metal); gl.uniform1f(u.glow, glow);
      gl.drawArrays(gl.TRIANGLES, 0, m.n);
    },
    // Fazodagi nuqta ekranning qayeriga tushadi: x, y (piksel) va uzoqligi
    spot(x, y, z) { const q = [0, 1, 3].map(r => vp[r] * x + vp[4 + r] * y + vp[8 + r] * z + vp[12 + r]); return [(q[0] / q[2] + 1) / 2 * w, (1 - q[1] / q[2]) / 2 * h, q[2]]; }
  };
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
// Faqat ko'rinib turganda chizadi: telefon batareyasi bekorga ketmasin
function loop(canvas, frame) {
  let id = 0, seen = false, last = 0;
  const run = t => { id = 0; if (!canvas.isConnected) return; frame(Math.min((t - last) / 1000 || 0, .05)); last = t; if (seen && !document.hidden) id = requestAnimationFrame(run); };
  const wake = () => { if (!id) { last = performance.now(); id = requestAnimationFrame(run); } };
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (seen && !document.hidden) wake(); });
  return wake;
}
// Barmoq yoki sichqoncha bilan aylantirish; qo'yib yuborilgach biroz o'zi aylanib to'xtaydi
function drag(el, move) {
  let x = null;
  el.addEventListener('pointerdown', e => { x = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('dragging'); });
  el.addEventListener('pointermove', e => { if (x === null) return; move(e.clientX - x); x = e.clientX; });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { x = null; el.classList.remove('dragging'); });
  return () => x !== null;
}

/* ---------- Darajalar xaritasi ---------- */
const GREEN = ['#5edb7d', '#4fcf73', '#66e08a', '#47c56c', '#58d67c', '#4cc970'];
function island(i, color, share, lit) {
  const s = new Shape(), o = {rough: .16};
  s.turn([[0, .05], [.7, .06], [1.06, 0], [1.12, -.14], [1.02, -.26]], 11, GREEN[i], o).turn([[1.02, -.24], [.86, -.55], [.5, -.95], [.16, -1.25], [0, -1.35]], 11, '#a4602f', o);
  s.turn([[.98, -.5], [.84, -.62]], 11, '#8a4b1f', o);
  // Dars ishlangan sari daraxt ko'payadi: 1 tadan 8 tagacha
  const trees = 1 + Math.ceil(share * 7);
  for (let k = 0; k < trees; k++) {
    const a = k * 2.4 + i * 1.3 + 2.2, r = k ? .56 + noise(k + i * 9) * .28 : .72, x = Math.cos(a) * r, z = Math.sin(a) * r, h = .75 + noise(k * 3 + i) * .4;
    s.turn([[.05, 0], [.04, .2 * h]], 6, '#7a4320', {at: [x, .04, z]});
    if ((k + i) % 3) s.turn([[.23 * h, .16 * h], [0, .56 * h]], 7, '#1f9d57', {at: [x, .04, z]}).turn([[.18 * h, .4 * h], [0, .78 * h]], 7, '#2fb866', {at: [x, .04, z]});
    else s.ball(x, .04 + .4 * h, z, .24 * h, '#3cbf63', 8, false);
  }
  // Bayroq daraja rangida, o'zlashtirilganda oltin
  s.turn([[.035, 0], [.03, 1]], 6, '#ffffff', {at: [0, .04, 0]}).box(.24, .7, 0, .46, .3, .03, lit ? '#ffd23f' : color);
  if (share >= .5) s.box(-.38, .05, .3, .36, .28, .32, '#fff4dc').turn([[.33, 0], [0, .26]], 4, '#e8503a', {at: [-.38, .33, .3], spin: Math.PI / 4}).box(-.38, .05, .47, .1, .17, .02, '#8a4b1f');
  return s;
}
function glowRing() { const s = new Shape(); s.turn([[1.13, -.16], [1.24, -.1], [1.13, -.04]], 24, '#ffd23f'); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; s.ball(Math.cos(a) * 1.02, .13, Math.sin(a) * 1.02, .075, '#fff0a0', 6); } return s; }
function balloon() {
  const cols = ['#ff4f9a', '#ffd23f', '#ff4f9a', '#fff4dc'].map(rgb), s = new Shape();
  s.turn([[.16, -.95], [.42, -.6], [.78, -.1], [.88, .3], [.74, .72], [.42, .98], [0, 1.08]], 16, k => cols[(k >> 1) % 4], {smooth: true});
  s.box(0, -1.5, 0, .34, .26, .34, '#a4501b');
  for (const [x, z] of [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]]) s.turn([[.012, -1.26], [.012, -.9]], 4, '#ffffff', {at: [x, 0, z]});
  return s;
}
const cloud = () => new Shape().ball(0, 0, 0, .5, '#cdb6ff', 12).ball(.52, -.1, .05, .36, '#cdb6ff', 12).ball(-.5, -.12, 0, .34, '#cdb6ff', 12).ball(.12, .22, -.1, .36, '#d8c6ff', 12);

let map = null;
// levels: [{share: 0…1, lit, color}], current - o'quvchining hozirgi darajasi. nav ichidagi .stop havolalari orollar ustiga joylashadi
function levelMap(nav, levels, current) {
  const N = levels.length, gap = Math.PI * 2 / N;
  if (!map) {
    const canvas = document.createElement('canvas'), st = stage(canvas);
    if (!st) return false;
    canvas.className = 'map-3d';
    canvas.setAttribute('aria-hidden', 'true');
    map = {canvas, st, turn: 0, push: 0, time: 0, isles: [], key: '', ring: st.mesh(glowRing()), balloon: st.mesh(balloon()), cloud: st.mesh(cloud()), dot: st.mesh(new Shape().ball(0, 0, 0, .085, '#ffffff', 8)), gold: st.mesh(new Shape().ball(0, 0, 0, .1, '#ffd23f', 8))};
    // Oynaga qaytib kirganda aylanish davom etadi, tegilgach esa o'quvchi qo'ygan joyda qoladi
    map.held = drag(canvas, dx => { const step = dx / canvas.clientWidth * 3.4; map.turn += step; map.push = step * 30; map.touched = true; map.goal = null; map.wake(); });
    canvas.addEventListener('webglcontextlost', () => { canvas.closest('.map')?.classList.remove('three'); canvas.remove(); map = null; });
    map.wake = loop(canvas, dt => paint(dt));
  }
  const {st, canvas} = map, key = JSON.stringify(levels);
  if (st.lost) return false;
  if (map.key !== key) { map.isles.forEach(st.free); map.isles = levels.map((l, i) => st.mesh(island(i, l.color, l.share, l.lit))); map.key = key; }
  // Boshida hozirgi daraja oldinda, o'rtada turadi
  map.turn = -current * gap; map.touched = false; map.goal = null; map.push = 0;
  map.stops = [...nav.querySelectorAll('.stop')]; map.measured = 0; map.levels = levels; map.current = current;
  nav.classList.add('three');
  nav.prepend(canvas);
  nav.querySelectorAll('[data-turn]').forEach(b => b.onclick = () => { map.goal = Math.round((map.goal ?? map.turn) / gap) * gap - b.dataset.turn * gap; map.touched = true; map.wake(); });
  // Klaviatura bilan o'tilganda orol oldinga keladi
  map.stops.forEach((a, i) => a.onfocus = () => { if (!a.matches(':focus-visible')) return; const t = -i * gap; map.goal = t + Math.round((map.turn - t) / (Math.PI * 2)) * Math.PI * 2; map.touched = true; map.wake(); });
  map.wake();
  return true;

  function paint(dt) {
    const m = map; if (!m) return;
    const {st, canvas} = m, calm = still.matches;
    if (!calm) m.time += dt;
    if (m.goal != null) { m.turn += (m.goal - m.turn) * Math.min(1, dt * 6 + (calm ? 1 : 0)); if (Math.abs(m.goal - m.turn) < .001) { m.turn = m.goal; m.goal = null; } }
    else if (!m.held()) { m.turn += m.push * dt; m.push *= Math.max(0, 1 - dt * 3); }
    const sway = m.touched || calm ? 0 : Math.sin(m.time * .45) * .1, turn = m.turn + sway;
    // Balandlik o'zgarsa ham orollar kattaligi bir xil: ortiqcha joy tepaga, shar va bulutlarga qoladi
    const DIST = 17, small = canvas.clientWidth < 620, high = canvas.clientHeight / (small ? 36 : 44), FOV = 2 * Math.atan(high / 2 / DIST), wide = high * canvas.clientWidth / canvas.clientHeight, lift = high / 2 - (small ? 4.1 : 4.45), tags = [];
    if (m.measured !== canvas.clientWidth) { m.measured = canvas.clientWidth; m.half = m.stops.map(a => a.offsetWidth / 2); }
    const size = Math.min(1.32, Math.max(.8, wide / 17)), rx = Math.min(9.4, wide / 2 - size * 1.35), rz = Math.min(3.1, 1.6 + rx * .22), n = m.levels.length;
    st.begin(FOV, DIST, .3, lift);
    const at = k => { const a = Math.PI / 2 - .3 - turn - k * (Math.PI * 2 / 6); return [Math.cos(a) * rx, -1.2 + k * (small ? .42 : .3) + Math.sin(m.time * .9 + k * 1.7) * .06, Math.sin(a) * rz]; };
    const top = lift + high * .3;
    st.draw(m.cloud, place(rx * (small ? .28 : .47) + Math.sin(m.time * .2) * .25, top - .1, -4.5, 0, 1.1)); if (!small) st.draw(m.cloud, place(rx * 1.02 + Math.sin(m.time * .15) * .5, top - 1.9, -5, 2, .9));
    st.draw(m.balloon, place(rx * .7 + Math.sin(m.time * .3) * .25, top - (small ? .1 : .9) + Math.sin(m.time * .7) * .14, -2, m.time * .25 + turn, small ? .62 : 1.15));
    for (let k = 0; k < n; k++) {
      const [x, y, z] = at(k), l = m.levels[k], here = k === m.current, big = size * (here ? 1.12 : 1), mat = place(x, y, z, turn + k, big);
      st.draw(m.isles[k], mat);
      if (l.lit || here) st.draw(m.ring, mat, 0, l.lit ? .85 + Math.sin(m.time * 2 + k) * .15 : .7);
      const [px, py, far] = st.spot(x, y + 1.62 * big, z), scale = Math.min(1.1, Math.max(.7, DIST / far)), a = m.stops[k];
      a.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%) scale(${scale.toFixed(3)})`;
      // Daraja nomi chetda kesilib qolmasin
      const half = m.half[k] * scale + 6; a.style.setProperty('--shift', `${((Math.min(Math.max(px, half), m.measured - half) - px) / scale).toFixed(1)}px`);
      a.style.zIndex = Math.round(200 - far * 5);
      tags.push([a, px, py, far]);
      if (k + 1 < n) for (let j = 1; j < 6; j++) { const q = at(k + j / 6); if (Math.hypot(q[0] - x, q[2] - z) > size && Math.hypot(q[0] - at(k + 1)[0], q[2] - at(k + 1)[2]) > size) st.draw(k < m.current ? m.gold : m.dot, place(q[0], q[1], q[2]), 0, .8); }
    }
    // Oldingi orol belgisi ustiga tushgan daraja nomi vaqtincha yashiriladi
    for (const [a, px, py, far] of tags) a.classList.toggle('covered', tags.some(b => b[3] < far && Math.abs(b[1] - px) < (small ? 74 : 104) && Math.abs(b[2] - py) < 72));
  }
}

/* ---------- Top 5: kuboklar ---------- */
function cup(color) {
  const s = new Shape(), arc = d => Array.from({length: 15}, (_, i) => { const t = -.42 * Math.PI + i / 14 * Math.PI * 1.02; return [d * (.5 + Math.cos(t) * .36), 1.28 + Math.sin(t) * .33, 0]; });
  s.turn([[0, .3], [.09, .32], [.07, .5], [.12, .62], [.36, .8], [.52, 1.1], [.56, 1.45], [.6, 1.72], [.56, 1.72], [.5, 1.4], [.4, 1.05], [0, .85]], 32, color, {smooth: true});
  s.turn([[.3, .22], [.3, .28], [.1, .34], [0, .34]], 32, color, {smooth: true});
  s.tube(arc(1), .055, color).tube(arc(-1), .055, color);
  // Old va orqa tomonda yulduz
  for (const f of [1, -1]) { const c = [0, 1.3, .6 * f], p = Array.from({length: 10}, (_, i) => { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? .1 : .23; return [Math.cos(a) * r, 1.3 + Math.sin(a) * r, .56 * f]; }); p.forEach((q, i) => s.tri(c, q, p[(i + 1) % 10], rgb('#fff7da'))); }
  return s;
}
const plinth = () => new Shape().box(0, 0, 0, .74, .22, .74, '#2a1478');
let win = null;
// box ichiga uchta aylanadigan kubokli shohsupa chizadi
function trophies(box) {
  if (!win) {
    const canvas = document.createElement('canvas'), st = stage(canvas);
    if (!st) return false;
    canvas.setAttribute('aria-hidden', 'true');
    const step = (h, c) => st.mesh(new Shape().box(0, 0, 0, 1.72, h, 1.3, c).box(0, h, 0, 1.8, .07, 1.38, '#fff4dc'));
    win = {canvas, st, spin: 0, push: 0, time: 0, base: st.mesh(plinth()), bits: ['#ffd23f', '#5ce1e6', '#ff7ab8', '#ffffff'].map(c => st.mesh(new Shape().box(0, 0, 0, .1, .14, .015, c))),
      cups: [[0, 1.05, '#ffc21f', '#7a45f0'], [-1.86, .68, '#cfd8e6', '#6637d6'], [1.86, .4, '#dd8646', '#6637d6']].map(([x, h, c, p]) => ({x, h, cup: st.mesh(cup(c)), step: step(h, p)}))};
    win.held = drag(canvas, dx => { win.spin += dx * .012; win.push = dx * .3; win.wake(); });
    canvas.addEventListener('webglcontextlost', () => { canvas.remove(); win = null; });
    win.wake = loop(canvas, dt => {
      const w = win; if (!w) return;
      const calm = still.matches;
      if (!calm) w.time += dt;
      if (!w.held()) { w.spin += ((calm ? 0 : .7) + w.push) * dt; w.push *= Math.max(0, 1 - dt * 2.5); }
      const aspect = canvas.clientWidth / canvas.clientHeight;
      st.begin(.42, Math.max(8.4, 16.5 / aspect), .14, 1.42);
      w.cups.forEach((c, i) => {
        st.draw(c.step, place(c.x, 0, 0));
        const y = c.h + .07, big = i ? .92 : 1.08;
        st.draw(w.base, place(c.x, y, 0, w.spin + i, big)); st.draw(c.cup, place(c.x, y, 0, w.spin + i, big), 1);
        const l = w.labels?.[i]; if (l) { const [px, py] = st.spot(c.x, c.h * .5, .66); l.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%)`; }
      });
      for (let i = 0; i < 26; i++) { const y = 4.2 - (w.time * (.35 + noise(i) * .3) + noise(i + 50) * 4.4) % 4.4; st.draw(w.bits[i % 4], place((noise(i + 9) - .5) * 8, y, -1.2 + noise(i + 20) * 1.1 - .6, w.time * (1 + noise(i)) + i, 1, w.time * 1.3 + i), 0, .5); }
    });
  }
  if (win.st.lost) return false;
  box.prepend(win.canvas);
  win.labels = [...box.querySelectorAll('i')];
  win.wake();
  return true;
}
window.ZA_3D = {levelMap, trophies};
})();
