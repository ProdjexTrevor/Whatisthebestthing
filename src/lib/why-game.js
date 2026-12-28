// The "Your why" game. Runs entirely in the browser; answers are saved only in localStorage.
import { WHYS, CARDS } from '../data/why-deck.js';

const $ = s => document.querySelector(s), KEYS = Object.keys(WHYS), KEY = 'swipe-to-your-why', MIN = 20;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rng = n => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// "us" version of each why, for groups
const US = { A: 'go somewhere none of you have been', C: 'share one long meal with phones away', V: 'move together: a walk, a class, a game', M: 'practice something side by side and show each other', K: 'make something together and finish it', F: 'spend 30 minutes on a shared money or time goal', P: 'keep one slow, screen-free evening together', S: 'do one useful thing for somebody else as a team', B: 'dare each other to one slightly scary thing', W: 'learn or visit one new thing and talk about it', O: 'reset the week together: plan, tidy, close loose ends', J: 'do one thing purely for fun' };
const PCOL = ['#cf3f2a', '#0f6a70', '#d99a10', '#8c1d3b', '#3f6fc4', '#5d7a1e', '#b0568f', '#6b5a4c'];

// Same order for everyone, so answers can be compared. Every run of 12 holds one card per why.
const ORDER = (() => { const r = rng(2027), q = {}, out = []; KEYS.forEach(k => q[k] = shuffle(CARDS.filter(c => c.p === k), r));
  while (out.length < CARDS.length) { let k = shuffle(KEYS.filter(k => q[k].length), r); if (out.length && k[0] === out.at(-1).p) k.reverse(); k.forEach(x => out.push(q[x].pop())); } return out; })();

/* ---------- state: a player's answers are a string of 1 and 0 in deck order ---------- */
let S, view = 'swipe', probes = null, busy = false;
const mk = name => ({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, a: '', q: [], target: 50, w: {}, big: {}, hours: 5 });
const me = () => S.players.find(p => p.id === S.cur) || S.players[0];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- scoring ---------- */
function score(p) {
  const t = {}; KEYS.forEach(k => t[k] = { k, y: 0, n: 0, sy: 0, sn: 0 }); let yes = 0;
  [...p.a].forEach((v, i) => { const c = ORDER[i], y = +v; yes += y; t[c.p].n++; t[c.p].y += y; if (c.s !== c.p) { t[c.s].sn++; t[c.s].sy += y; } });
  const base = p.a.length ? yes / p.a.length : 0;
  const all = KEYS.map(k => { const x = t[k], picks = p.q.filter(z => z[1] === k).length; x.v = Math.min(1, (2 * x.y + x.sy + 3 * base) / (2 * x.n + x.sn + 3) + picks * .07); x.raw = (2 * x.y + x.sy + 3 * base) / (2 * x.n + x.sn + 3) + picks * .07; return x; }).sort((a, b) => b.raw - a.raw);
  return { all, yes, n: p.a.length, base, by: t };
}
const yeses = p => [...p.a].flatMap((v, i) => v === '1' ? [{ ...ORDER[i], i }] : []);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);

/* ---------- fireworks ---------- */
function burst(g, x, y, R, col, seed, k = 1) {
  const r = rng(seed), n = 14 + r() * 12 | 0, two = r() > .5; g.lineCap = 'round';
  for (let ring = 0; ring < (two ? 2 : 1); ring++) { const q = R * (ring ? .55 : 1) * k; g.strokeStyle = g.fillStyle = ring ? '#fff1e9' : col;
    for (let i = 0; i < n; i++) { const a = (i + ring / 2) / n * 6.283, w = q * (.86 + r() * .2), ex = x + Math.cos(a) * w, ey = y + Math.sin(a) * w + q * .12 * k;
      g.lineWidth = Math.max(1, R / 34); g.beginPath(); g.moveTo(x + Math.cos(a) * w * .35, y + Math.sin(a) * w * .35); g.quadraticCurveTo(x + Math.cos(a) * w * .8, y + Math.sin(a) * w * .8, ex, ey); g.stroke();
      g.beginPath(); g.arc(ex, ey, Math.max(1.3, R / 17), 0, 7); g.fill(); } }
}
function scene(cv) {
  const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d;
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); const base = H * .86;
  let f = g.createLinearGradient(0, 0, 0, base); f.addColorStop(0, '#0d3138'); f.addColorStop(.55, '#285a5c'); f.addColorStop(1, '#d97a63'); g.fillStyle = f; g.fillRect(0, 0, W, base);
  return { g, W, H, base };
}
function ground({ g, W, H, base }) {
  const r = rng(7);
  for (const [c, hh, step] of [['#8b5a55', .15, 46], ['#173b41', .1, 62]]) { g.fillStyle = c; for (let x = -10; x < W;) { const w = step * (.5 + r() * .8), h = H * hh * (.4 + r() * .8); g.fillRect(x, base - h, w + 1, h); if (r() > .8) g.fillRect(x + w / 2 - 1.5, base - h - 22, 3, 22); if (r() > .8) { g.beginPath(); g.arc(x + w / 2, base - h, w / 2, 3.1416, 0); g.fill(); }
      if (c === '#173b41') { g.fillStyle = '#ffd9b0'; for (let i = 0; i < h / 13 - 1; i++) for (let j = 0; j < w / 12 - 1; j++) if (r() > .66) g.fillRect(x + 6 + j * 12, base - h + 7 + i * 13, 4, 5); g.fillStyle = c; } x += w; } }
  const f = g.createLinearGradient(0, base, 0, H); f.addColorStop(0, '#a9604f'); f.addColorStop(1, '#0d3138'); g.fillStyle = f; g.fillRect(0, base, W, H - base);
  g.fillStyle = '#ffd9b050'; for (let i = 0; i < W / 14; i++) { const y = base + 4 + r() * (H - base); g.fillRect(r() * W, y, 14 + r() * 50, 2); }
}
const spot = (i, W, base) => { const r = rng(i * 991 + 5); let x = r(); if (W > 700) x = x < .5 ? x * .62 : 1 - (1 - x) * .62; return [x * W, 50 + r() * base * .68, 20 + r() * 34]; };
let still, raf;
function sky1(fresh) {
  const cv = $('#sky1'); if (!cv.clientWidth) return; cancelAnimationFrame(raf);
  const s = scene(cv), ys = yeses(me()), last = fresh && !calm ? ys.pop() : null;
  ys.forEach(c => { const [x, y, R] = spot(c.i, s.W, s.base); burst(s.g, x, y, R, WHYS[c.p].color, c.i); }); ground(s);
  if (!last) return;
  still = document.createElement('canvas'); still.width = cv.width; still.height = cv.height; still.getContext('2d').drawImage(cv, 0, 0);
  const [x, y, R] = spot(last.i, s.W, s.base), t0 = performance.now(), col = WHYS[last.p].color;
  const step = t => { const k = (t - t0) / 800; s.g.drawImage(still, 0, 0, s.W, s.H);
    if (k < .4) { const yy = s.base - (s.base - y) * (k / .4); s.g.fillStyle = col; s.g.fillRect(x - 1.5, yy, 3, 26); } else burst(s.g, x, y, R, col, last.i, 1 - (1 - Math.min(1, (k - .4) / .6)) ** 3);
    if (k < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}

/* ---------- cards ---------- */
const PAL = [['#cf3f2a', '#ffe3d3', '#ffd15c'], ['#0f5a5e', '#ffd9c7', '#ff8f6b'], ['#f0b429', '#8a2130', '#fff7ec'], ['#f3b1bd', '#8c1d3b', '#0f5a5e'], ['#28508f', '#ffe9c9', '#ff9a80'], ['#8a2130', '#ffc9b8', '#f7d154']];
function face(i) { // a firework label, unique per card and unrelated to its why
  const r = rng(i * 77 + 3), [bg, a, b] = PAL[(i * 5 + (i / 6 | 0)) % PAL.length], n = 10 + r() * 14 | 0, cx = 120 + r() * 60, cy = 92 + r() * 24, st = r() * 4 | 0; let o = '';
  for (let k = 0; k < 3; k++) { const R = [104, 70, 38][k], c = k % 2 ? b : a; for (let j = 0; j < n; j++) { const t = (j + k / 2) / n * 6.283, X = cx + Math.cos(t) * R, Y = cy + Math.sin(t) * R, x = cx + Math.cos(t) * R * .72, y = cy + Math.sin(t) * R * .72, z = 7 - k * 1.5;
    o += st === 0 ? `<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${z * .7}" stroke-linecap="round"/>` : st === 1 ? `<circle cx="${X}" cy="${Y}" r="${z}" fill="${c}"/><path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="2"/>` : st === 2 ? `<ellipse cx="${(x + X) / 2}" cy="${(y + Y) / 2}" rx="${R * .16}" ry="${z * .7}" fill="${c}" transform="rotate(${t * 57.3} ${(x + X) / 2} ${(y + Y) / 2})"/>` : `<path d="M${x} ${y}Q${X} ${y} ${X} ${Y + 8}" fill="none" stroke="${c}" stroke-width="${z * .6}" stroke-linecap="round"/><circle cx="${X}" cy="${Y + 8}" r="${z * .7}" fill="${c}"/>`; } }
  for (let j = 0; j < 16; j++) o += `<circle cx="${r() * 300}" cy="${r() * 220}" r="${1 + r() * 2}" fill="${b}"/>`;
  return [bg, `<svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}<circle cx="${cx}" cy="${cy}" r="9" fill="${b}"/></svg>`];
}
const cardHTML = (i, next) => { const [bg, svg] = face(i); return `<article class="card ${next ? 'next' : 'cur'}" style="background:${bg}">${svg}<p style="outline-color:${bg}">${esc(ORDER[i].t)}</p><span class="stamp y">Yes</span><span class="stamp n">No</span></article>`; };

function draw(fresh) {
  const p = me(), n = p.a.length, end = Math.min(p.target, 500);
  $('#probe').hidden = !probes; for (const s of ['#topbar', '#stack', '#ctrl']) $(s).hidden = !!probes;
  if (probes) drawProbe(); else {
    $('#who').textContent = p.name; $('#who').title = 'Switch or add players'; $('#count').textContent = `${n} of ${end}`; $('#bar').style.width = n / end * 100 + '%'; $('#target').value = p.target;
    [...$('#target').options].forEach(o => o.disabled = +o.value <= n && n < 500);
    $('#undo').disabled = !n;
    $('#hint').textContent = n ? n < MIN ? 'Each yes lights a firework. The colors mean something.' : 'Enough for a first look: open My why any time.' : 'Swipe right for yes, left for no.';
    $('#stack').innerHTML = n < 500 ? (n + 1 < 500 ? cardHTML(n + 1, 1) : '') + cardHTML(n) : '<article class="card" style="background:#cf3f2a;cursor:default"><span></span><p>You played all 500 cards. Open My why.</p></article>';
    if (n < 500) { $('#live').textContent = ORDER[n].t; drag($('.card.cur')); }
  }
  sky1(fresh);
}
function drag(el) {
  let x0 = null, y0, dx = 0; const stamps = el.querySelectorAll('.stamp');
  el.onpointerdown = e => { if (busy) return; x0 = e.clientX; y0 = e.clientY; dx = 0; el.setPointerCapture(e.pointerId); el.classList.remove('back'); };
  el.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; el.style.transform = `translate(${dx}px,${(e.clientY - y0) * .3}px) rotate(${dx / 16}deg)`; stamps[0].style.opacity = Math.max(0, dx / 80); stamps[1].style.opacity = Math.max(0, -dx / 80); };
  el.onpointerup = el.onpointercancel = e => { if (x0 === null) return; x0 = null; if (e.type === 'pointerup' && Math.abs(dx) > 80) answer(dx > 0); else { el.classList.add('back'); el.style.transform = ''; stamps.forEach(s => s.style.opacity = 0); } };
}
function answer(y) {
  const p = me(); if (busy || probes || p.a.length >= 500) return; busy = true;
  const el = $('.card.cur'); el.classList.add('fly'); el.querySelector(y ? '.y' : '.n').style.opacity = 1; el.style.transform = `translate(${y ? 130 : -130}%,-20px) rotate(${y ? 24 : -24}deg)`; el.style.opacity = 0;
  p.a += y ? 1 : 0; save();
  setTimeout(() => { busy = false; if (p.a.length >= p.target) finish(); else draw(y); }, calm ? 0 : 230);
}

/* ---------- three "what were you really after" questions ---------- */
function finish() {
  const p = me(), r = score(p), top = r.all.slice(0, 5).map(x => x.k), asked = new Set(p.q.map(z => z[0])), used = new Set();
  const pick = yeses(p).filter(c => !asked.has(c.i) && c.p !== c.s).map(c => ({ c, v: r.by[c.p].raw + r.by[c.s].raw })).sort((a, b) => b.v - a.v).filter(({ c }) => !used.has(c.p) && used.add(c.p)).slice(0, 3).map(({ c }) => ({ i: c.i, o: shuffle([c.p, c.s, top.find(k => k !== c.p && k !== c.s)], rng(c.i)) }));
  if (!pick.length) return done();
  probes = { at: 0, qs: pick }; go('swipe');
}
function done() { const p = me(); probes = null; if (p.target <= p.a.length) p.target = [100, 250, 500].find(t => t > p.a.length) || 500; save(); go('mine'); }
function drawProbe() {
  const { at, qs } = probes, q = qs[at];
  $('#probe').innerHTML = `<p>Question ${at + 1} of ${qs.length}. You said yes to:</p><h2>${esc(ORDER[q.i].t)}</h2><p>If it happened, which part would matter most to you?</p><div class="opts">${q.o.map(k => `<button data-k="${k}">${WHYS[k].feel}</button>`).join('')}<button data-k="">None of these</button></div>`;
}
$('#probe').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const p = me(); if (b.dataset.k) p.q.push([probes.qs[probes.at].i, b.dataset.k]); save(); if (++probes.at >= probes.qs.length) done(); else { drawProbe(); $('#probe button').focus(); } };

/* ---------- my why ---------- */
const mins = m => { m = Math.round(m / 5) * 5; const h = m / 60 | 0; return (h ? h + ' h ' : '') + (m % 60 ? m % 60 + ' min' : '') || '0 min'; };
const SPLIT = [.5, .3, .2], weekly = (p, k) => p.w[k] ?? WHYS[k].weekly[0];
const bigs = (p, k) => yeses(p).filter(c => c.p === k || c.s === k).sort((a, b) => (b.p === k) - (a.p === k));
const bigOf = (p, k) => { const b = bigs(p, k); return b.find(c => c.i === p.big[k]) || b[0]; };
const title = r => { const [a, b] = r.all; return `${WHYS[a.k].noun} ${WHYS[b.k].tail}`; };
function mine() {
  const p = me(), r = score(p), el = $('#mine');
  if (r.n < MIN || !r.yes) { el.innerHTML = `<section class="hero"><canvas class="sky"></canvas><h1>${r.n < MIN ? `Swipe ${MIN - r.n} more to see your first why` : 'No yeses yet'}</h1><p>${r.n < MIN ? 'The picture gets clearer with every card. 50 gives a first sketch and 100 sharpens it.' : 'Your why comes from what you say yes to. Keep going and let a few through.'}</p><p><button data-go="swipe">Back to the cards</button></p></section>`; const s = scene(el.querySelector('canvas')); ground(s); return; }
  const top = r.all.slice(0, 3), [a] = top, low = r.all.slice(-2).reverse(), W = WHYS[a.k], flat = a.v - r.all[11].v < .16, ev = yeses(p).filter(c => c.p === a.k).concat(yeses(p).filter(c => c.s === a.k && c.p !== a.k)).slice(0, 5);
  el.innerHTML = `<section class="hero"><canvas class="sky" aria-hidden="true"></canvas><h1>${title(r)}</h1>
    <p>${p.name === 'Player 1' ? 'You' : esc(p.name) + ', you'} said yes to ${r.yes} of ${r.n} cards. Underneath them, three things keep coming back: ${list(top.map(x => WHYS[x.k].name.toLowerCase()))}.</p>
    ${top.map((x, i) => `<span class="tag" data-i="${i}">${WHYS[x.k].name}</span>`).join('')}</section>
  <section class="band"><div class="two"><div><h2>Your core why: ${W.because}</h2><p>${W.means}</p>${ev.length ? `<p><b>The yeses that gave it away</b></p><ul class="ev">${ev.map(c => `<li>${esc(c.t)}</li>`).join('')}</ul>` : ''}
    ${flat ? '<p><b>Your answers are spread quite evenly,</b> so treat this ranking loosely. Another 50 cards with a pickier yes will separate them.</p>' : r.n < 100 ? '<p class="small">This is a first sketch. Another 50 cards will sharpen it.</p>' : ''}</div>
    <div><h2>What pulled you</h2><div class="bars">${r.all.map((x, i) => `<div class="${i < 3 ? 'hot' : ''}"><span>${WHYS[x.k].name}</span><i style="width:${x.v * 100}%"></i><b>${x.y} of ${x.n}</b></div>`).join('')}</div>
    <p class="small">Numbers count yeses on cards mainly about that why. Bars also include each card's second why and your answers to the three questions.</p></div></div></section>
  <section class="band" style="background:var(--blush)"><h2>Three resolutions, each with a reason</h2><p style="margin-top:8px;max-width:62ch">Edit the words until they sound like you. If a what stops working, swap it and keep the why.</p>
    <div class="goals">${top.map((x, i) => { const Y = WHYS[x.k], b = bigOf(p, x.k), all = bigs(p, x.k); return `<article class="goal"><header style="background:${Y.color}"><h3>${Y.name}</h3><span>${['Leads the year', 'Supports it', 'Keeps balance'][i]}</span></header><div>
      <div><label for="w-${x.k}">Because ${Y.because}, every week I will</label><textarea id="w-${x.k}" data-w="${x.k}">${esc(weekly(p, x.k))}</textarea></div><button class="alt" data-swap="${x.k}">Swap this practice</button>
      ${b ? `<div><label for="b-${x.k}">My big one for 2027</label><select id="b-${x.k}" data-b="${x.k}" style="margin-top:6px">${all.map(c => `<option value="${c.i}" ${c.i === b.i ? 'selected' : ''}>${esc(c.t)}</option>`).join('')}</select></div>` : ''}
      <dl><div><dt>Once a month</dt><dd>${Y.monthly}</dd></div><div><dt>Where the effort goes</dt><dd>${Y.effort}</dd></div></dl></div></article>`; }).join('')}</div></section>
  <section class="band"><div class="two"><div><h2>Where your time goes</h2><p><label for="hours">I can protect <b id="hv">${p.hours}</b> hours a week</label></p><input type="range" id="hours" min="1" max="20" value="${p.hours}"><div class="split" id="split"></div><p class="small">Half goes to your leading why. Take from the third one first in a busy week.</p></div>
    <div><h2>What you can let go of</h2>${low.map(x => `<p><b>${WHYS[x.k].name}</b> (yes to ${x.y} of ${x.n}). ${WHYS[x.k].off}</p>`).join('')}<p>If one of these is on your list because you feel you should, that is worth noticing.</p></div></div></section>
  <section class="band" style="background:var(--blush)"><div class="row"><button id="copy">Copy my 2027 plan</button>${r.n < 500 ? '<button class="alt" data-go="swipe">Keep swiping</button>' : ''}<button class="alt" data-go="compare">Compare with someone</button><button class="alt" id="reset">Start over</button></div>
    <details style="margin-top:20px"><summary>All ${r.yes} yeses, by why</summary><div class="yes">${r.all.map(x => { const c = yeses(p).filter(c => c.p === x.k); return c.length ? `<section><h3>${WHYS[x.k].name}</h3><ul>${c.map(c => `<li>${esc(c.t)}</li>`).join('')}</ul></section>` : ''; }).join('')}</div></details></section>`;
  hours(); heroSky();
}
function heroSky() {
  const h = $('#mine .hero'), cv = h?.querySelector('canvas'); if (!cv?.clientWidth) return; const p = me(), s = scene(cv), tags = [...h.querySelectorAll('.tag')];
  if (tags.length) { const top = score(p).all.slice(0, 3), low = h.querySelector('p').offsetTop + h.querySelector('p').offsetHeight, roof = s.base - s.H * .13, m = (low + roof) / 2, z = Math.min(1, s.W / 760), nar = s.W < 600;
    yeses(p).slice(0, 160).forEach(c => { const r = rng(c.i + 40); s.g.globalAlpha = .4; burst(s.g, r() * s.W, low + r() * (s.base - low) * .8, 8 + r() * 14, WHYS[c.p].color, c.i); }); s.g.globalAlpha = 1;
    (nar ? [[.5, -48, 150], [.24, 52, 120], [.77, 62, 105]] : [[.5, 0, 125], [.17, 6, 92], [.83, -4, 80]]).forEach(([x, dy, R], i) => { R = Math.min(R * z, (roof - low) * (nar ? .36 : .47)); burst(s.g, x * s.W, m + dy, R, WHYS[top[i].k].color, i * 13 + 2); tags[i].style.left = x * 100 + '%'; tags[i].style.top = m + dy + 'px'; }); }
  ground(s);
}
function hours() { const p = me(), top = score(p).all.slice(0, 3); $('#hv').textContent = p.hours; $('#split').innerHTML = top.map((x, i) => `<span style="width:${SPLIT[i] * 100}%;background:${WHYS[x.k].color}">${WHYS[x.k].name}<br>${mins(p.hours * 60 * SPLIT[i])}</span>`).join(''); }
const plan = p => { const r = score(p); return `My 2027: ${title(r)}\n\n` + r.all.slice(0, 3).map((x, i) => { const Y = WHYS[x.k], b = bigOf(p, x.k); return `${Y.name} (${mins(p.hours * 60 * SPLIT[i])} a week)\nWhy: ${Y.because}.\nEvery week I will ${weekly(p, x.k)}.\nOnce a month: ${Y.monthly}.${b ? `\nBig one for the year: ${b.t}.` : ''}`; }).join('\n\n') + `\n\nLetting go of: ${list(r.all.slice(-2).map(x => WHYS[x.k].name.toLowerCase()))}.`; };
async function copy(btn, text) { const t = btn.textContent; try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Select and copy below'; let a = btn.parentNode.querySelector('textarea.out'); if (!a) { a = document.createElement('textarea'); a.className = 'out'; a.readOnly = true; a.setAttribute('aria-label', 'Text to copy'); btn.parentNode.append(a); } a.value = text; a.select(); } setTimeout(() => btn.textContent = t, 2200); }

$('#mine').oninput = e => { const p = me(), d = e.target.dataset; if (d.w) p.w[d.w] = e.target.value; else if (d.b) p.big[d.b] = +e.target.value; else if (e.target.id === 'hours') { p.hours = +e.target.value; hours(); } save(); };
$('#mine').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = me(), k = b.dataset.swap;
  if (k) { const o = WHYS[k].weekly; p.w[k] = o[(o.indexOf(weekly(p, k)) + 1) % o.length]; $('#w-' + k).value = p.w[k]; save(); }
  else if (b.id === 'copy') copy(b, plan(p));
  else if (b.id === 'reset') { if (b.dataset.sure) { Object.assign(p, { a: '', q: [], w: {}, big: {}, target: 50 }); save(); go('swipe'); } else { b.dataset.sure = 1; b.textContent = 'Erase my answers? Press again'; } } };

/* ---------- compare: a code carries name, answers and picks ---------- */
const enc = p => { let b = ''; for (let i = 0; i < p.a.length; i += 8) b += String.fromCharCode(parseInt(p.a.slice(i, i + 8).padEnd(8, '0'), 2)); return ['WHY27', encodeURIComponent(p.name.replace(/~/g, '')), p.a.length, btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''), p.q.map(z => z[1]).join('')].join('~'); };
const dec = s => { const m = String(s).match(/WHY27~([^~\s]*)~(\d{1,3})~([\w-]*)~([A-Z]*)/); if (!m || m[2] > 500) return null; try { const bits = [...atob(m[3].replace(/-/g, '+').replace(/_/g, '/'))].map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(''); if (bits.length < m[2]) return null; const p = mk(decodeURIComponent(m[1]).slice(0, 24) || 'Friend'); p.a = bits.slice(0, m[2]); p.q = [...m[4]].filter(k => WHYS[k]).map(k => [-1, k]); p.target = [50, 100, 250, 500].find(t => t > p.a.length) || 500; p.code = 1; return p; } catch (e) { return null; } };
let note = '';
function compare() {
  const el = $('#compare'), P = S.players, ready = P.filter(p => p.a.length >= MIN && p.a.includes('1')), col = p => PCOL[P.indexOf(p) % PCOL.length]; let body = '', head = 'Compare your whys', sub = 'Play one after another on this device, or paste a code from someone who played on theirs. Everyone gets the same cards in the same order, so answers line up.';
  if (ready.length > 1) {
    const R = ready.map(p => ({ p, r: score(p) })), rel = (x, k) => x.r.by[k].raw - x.r.base, sh = KEYS.map(k => ({ k, lo: Math.min(...R.map(x => rel(x, k))), av: R.reduce((s, x) => s + rel(x, k), 0) / R.length, gap: Math.max(...R.map(x => rel(x, k))) - Math.min(...R.map(x => rel(x, k))) })).sort((a, b) => b.lo + b.av - a.lo - a.av);
    const t = sh[0], n = Math.min(...ready.map(p => p.a.length)), both = ready.length === 2, all = both ? 'both' : 'all', g = [...sh].sort((a, b) => b.gap - a.gap)[0], hi = R.reduce((m, x) => rel(x, g.k) > rel(m, g.k) ? x : m), lo = R.reduce((m, x) => rel(x, g.k) < rel(m, g.k) ? x : m);
    const common = [...Array(n).keys()].filter(i => ready.every(p => p.a[i] === '1')).map(i => ORDER[i]).sort((a, b) => (b.p === t.k) * 2 + (b.s === t.k) - (a.p === t.k) * 2 - (a.s === t.k)), agree = [...Array(n).keys()].filter(i => ready.every(p => p.a[i] === ready[0].a[i])).length;
    head = t.lo > 0 ? `You ${all} care about ${WHYS[t.k].name.toLowerCase()}` : `${WHYS[t.k].name} is your closest common ground`; sub = `${list(ready.map(p => p.name))} gave the same answer on ${agree} of the ${n} cards you ${all} played, and ${all} said yes to ${common.length}.`;
    body = `<section class="band"><div class="two"><div><h2>Your year together</h2><p><b>Once a week,</b> ${US[t.k]}.</p><p><b>Then add ${WHYS[sh[1].k].name.toLowerCase()}:</b> ${US[sh[1].k]}.</p>${common.length ? `<p><b>You ${all} said yes to these</b></p><ul class="list">${common.slice(0, 8).map(c => `<li>${esc(c.t)}</li>`).join('')}</ul>${common.length > 8 ? `<details><summary>${common.length - 8} more</summary><ul class="list">${common.slice(8).map(c => `<li>${esc(c.t)}</li>`).join('')}</ul></details>` : ''}` : '<p>No shared yeses yet. Play more cards to find some.</p>'}</div>
      <div><h2>Side by side</h2><div class="grp">${sh.map(x => `<div><b>${WHYS[x.k].name}</b><div>${R.map(y => `<div class="l"><i style="width:${y.r.by[x.k].v * 100}%;background:${col(y.p)}"></i><span>${esc(y.p.name)}</span></div>`).join('')}</div></div>`).join('')}</div><p class="small">Most shared at the top. Longer bars mean a stronger pull.</p></div></div></section>
    <section class="band" style="background:var(--blush)"><h2>Where you differ, and how to help</h2><p style="margin-top:12px;max-width:66ch">The widest gap is ${WHYS[g.k].name.toLowerCase()}: it matters far more to ${esc(hi.p.name)} than to ${esc(lo.p.name)}. That can be ${esc(hi.p.name)}'s own thing, with support and no pressure to join.</p>
      <div class="ppl">${R.map(x => { const o = x.r.all.find(z => z.k !== t.k), Y = WHYS[x.r.all[0].k]; return `<div style="--c:${col(x.p)}"><h3>${esc(x.p.name)}</h3><p>${title(x.r)}.</p><p><b>Leading why:</b> ${Y.name.toLowerCase()}.</p><p><b>To support them,</b> protect time for ${WHYS[o.k].name.toLowerCase()}. ${WHYS[o.k].monthly} is a good place to start.</p></div>`; }).join('')}</div></section>`;
  }
  el.innerHTML = `<section class="hero" style="min-height:340px"><canvas class="sky" aria-hidden="true"></canvas><h1>${head}</h1><p>${esc(sub)}</p></section>${body}
  <section class="band"><h2>Players</h2><div class="ppl">${P.map(p => `<div style="--c:${col(p)}"><label for="n-${p.id}">Name</label><input id="n-${p.id}" data-n="${p.id}" maxlength="24" value="${esc(p.name)}"><p>${p.a.length} cards played${p.a.length < MIN ? `, ${MIN - p.a.length} more to compare` : ''}${p === me() ? '. Playing now' : ''}</p><div class="row"><button data-play="${p.id}">${p === me() ? 'Keep playing' : 'Play as'}</button>${p.a.length >= MIN ? `<button class="alt" data-code="${p.id}">Copy code</button>` : ''}${P.length > 1 ? `<button class="alt" data-del="${p.id}">Remove</button>` : ''}</div></div>`).join('')}</div>
    <div class="two" style="margin-top:32px"><div><h3>Add someone on this device</h3><p>They play their own cards here, then you see both.</p><form id="addf" class="row" style="margin-top:12px;flex-wrap:nowrap"><input id="newname" maxlength="24" placeholder="Their name" aria-label="Their name"><button style="flex:none">Add and play</button></form></div>
    <div><h3>Add someone by code</h3><p>They play on their own device, press Copy code here in Compare, and send it to you.</p><form id="codef" class="row" style="margin-top:12px;flex-wrap:nowrap"><input id="code" placeholder="WHY27~…" aria-label="Paste a code" autocomplete="off"><button style="flex:none">Add code</button></form><p role="status">${esc(note)}</p></div></div>
    <p class="small" style="margin-top:24px;max-width:66ch">Answers stay in this browser until you copy a code. A code holds every yes and no, so send it only to people you want to share that with. It also works as a backup: paste your own to carry on elsewhere.</p></section>`;
  note = ''; const s = scene(el.querySelector('canvas')); ready.forEach((p, j) => yeses(p).slice(0, 60).forEach(c => { const r = rng(c.i * 7 + j); burst(s.g, s.W * (s.W > 800 ? .5 + r() * .5 : r()), 30 + r() * s.base * .6, 9 + r() * 24, WHYS[c.p].color, c.i); }));
  if (s.W <= 800) { s.g.fillStyle = '#0d3138b8'; s.g.fillRect(0, 0, s.W, s.base * .8); } ground(s);
}
$('#compare').oninput = e => { const p = S.players.find(p => p.id === e.target.dataset.n); if (p) { p.name = e.target.value.trim() || 'Player'; save(); } };
$('#compare').onchange = e => { if (e.target.dataset.n) setTimeout(() => { if (view === 'compare' && !$('#compare').contains(document.activeElement)) compare(); }, 0); };
$('#compare').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.play) { S.cur = d.play; probes = null; save(); go('swipe'); } else if (d.code) copy(b, enc(S.players.find(p => p.id === d.code)));
  else if (d.del) { if (!d.sure) { d.sure = 1; b.textContent = 'Sure?'; return; } S.players = S.players.filter(p => p.id !== d.del); if (S.cur === d.del) { S.cur = S.players[0].id; probes = null; } save(); compare(); } };
$('#compare').onsubmit = e => { e.preventDefault();
  if (e.target.id === 'addf') { const p = mk($('#newname').value.trim() || 'Player ' + (S.players.length + 1)); S.players.push(p); S.cur = p.id; probes = null; save(); go('swipe'); }
  else { const p = dec($('#code').value); if (!p) note = 'That code did not work. Copy the whole thing, starting with WHY27.'; else { S.players.push(p); note = p.name + ' is in.'; save(); } compare(); if (p) toTop(); else $('#code').focus(); } };

/* ---------- navigation ---------- */
const toTop = () => { if ($('#why').getBoundingClientRect().top < 0) $('#why').scrollIntoView(); };
function go(v, first) { view = v; for (const x of ['swipe', 'mine', 'compare']) $('#' + x).hidden = x !== v; document.querySelectorAll('#why nav.tabs button').forEach(b => b.dataset.go === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); if (!first) toTop(); ({ swipe: draw, mine, compare })[v](); }
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !busy) go(b.dataset.go); });
$('#yes').onclick = () => answer(true); $('#no').onclick = () => answer(false); $('#who').onclick = () => go('compare');
const undo = () => { const p = me(); if (busy || probes || !p.a) return; p.a = p.a.slice(0, -1); p.q = p.q.filter(z => z[0] < p.a.length); save(); draw(); }; $('#undo').onclick = undo;
$('#target').onchange = e => { const p = me(); p.target = +e.target.value; save(); e.target.blur(); if (p.a.length >= p.target) finish(); else draw(); };
addEventListener('keydown', e => { if (view !== 'swipe' || probes || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /SELECT|INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false); else if (e.key === 'z' || e.key === 'Backspace') undo(); else return; e.preventDefault(); });
let lastW = 0; const ro = new ResizeObserver(() => { if (innerWidth === lastW && view !== 'swipe') return; lastW = innerWidth; if (view === 'swipe') sky1(); else if (view === 'mine') heroSky(); }); ro.observe(document.body);

try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S?.players?.length) { const p = mk('Player 1'); S = { players: [p], cur: p.id }; }
go('swipe', true);
