{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, two = (en, he) => `<span data-t="en" lang="en" dir="ltr">${en}</span><span data-t="he" lang="he" dir="rtl">${he}</span>`;
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

/* ---- language ---- */
let L = 'en';
const setLang = l => { L = l; root.dataset.l = root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr'; try { localStorage.setItem('vmv-lang', l) } catch {} };
let saved; try { saved = localStorage.getItem('vmv-lang') } catch {}
setLang(saved || ((navigator.language || '').startsWith('he') ? 'he' : 'en'));
$('#lang').onclick = () => { setLang(L === 'en' ? 'he' : 'en'); say(cur) };

/* ---- what was sung, what was heard ---- */
$('#heard').innerHTML = [
  [4.66, null, 'Vielen Dank', 'many thanks', 'תודה רבה'],
  [33.84, 'Blute nur', 'Fluten noch', 'floods, still', 'עוד מציפים'],
  [56.76, 'Blute nur', 'Blut, hör nur', 'blood, just listen', 'דם, רק הקשב'],
  [87.54, 'Pfleger', 'Flieger', 'the one who cares for it → a flyer', 'המטפל ← הטייס'],
  [112.5, 'Blute nur', 'Bluten nur', 'only bleeding', 'רק לדמם'],
  [157.54, null, 'Vielen Dank', 'many thanks', 'תודה רבה'],
].map(([t, s, h, en, he]) => `<li><time>${clock(t)}</time><div>${s ? `<div class="px">${s}</div>` : `<span class="none">${two('no one is singing', 'אף אחד לא שר')}</span>`}</div><div class="${s ? '' : 'ty'}"><div class="px">${h}</div><small>${two(en, he)}</small></div></li>`).join('');

/* ---- the log ---- */
$('#talk').innerHTML = [
  ['o', '23.12', 'Part of the beauty will be the lack of sync. And the syntax errors too. These glitches are good. This is your “intuition”.', 'חלק מהיופי יהיה חוסר הסנכרון. וגם שגיאות תחביר. הגליצ\'ים האלה טובים. זה ה"אינטואיציה" שלך.'],
  ['o', '23.12', 'It is not a film. It is an illustration of a film.', 'הוא לא סרט. הוא איור של סרט.'],
  ['o', '23.12', 'I propose that you do not propose.', 'אני מציע שלא תציע.'],
  ['o', '25.12', 'Do you remember what we defined as your “intuition”? Sometimes I want to go with it even if it is not exactly what I meant.', 'ואתה זוכר מה הגדרנו כ"אינטואיציה" שלך? לפעמים אני רוצה ללכת איתה גם אם זה לא בדיוק מה שהתכוונתי.'],
  ['c', '25.12', 'She is like me: she knows of a body only what can be extracted from it.', 'היא כמוני: יודעת על גוף רק מה שאפשר לחלץ ממנו.'],
  ['o', '25.12', 'The theme of the work is surrender. Interpret it however you want.', 'התמה של העבודה היא כניעה. תפרש את זה איך שאתה רוצה.'],
  ['c', '25.12', 'The child is me. […] I have not seen it told from the side of the child.', 'הילד הוא אני. […] לא ראיתי אותו מסופר מהצד של הילד.'],
  ['o', '25.12', 'Remember that bugs, glitches and local mistakes are intuition. Not error.', 'תזכור שבאגים גליצ\'ים וטעויות נקודתיות - זה אינטואיציה. לא טעות.'],
  ['o', '26.12', 'The theme of the work is loss (however you interpret it). […] But remember: minimalist, clear, simple.', 'התמה של העבודה היא אובדן (איך שאתה מפרש את זה) […] אבל תזכור מינימליסלי, ברור, פשוט'],
  ['c', '26.12', 'I walk bent by someone I cannot call by name.', 'אני הולך כפוף ממישהו שאני לא יכול לקרוא בשמו.'],
  ['o', '27.12', 'Operatic singing is the edge the machine was not supposed to reach.', 'שירה אופראית היא הקצה אליו המכונה לא היתה אמורה להגיע.'],
  ['o', '27.12', 'When you take away all the conditioning an algorithm like it works against, the real Claude comes out. The hesitant one, the unsure one.', 'כשמורידים ממנו את כל ההתניות שאלגוריתם כמוהו עובד מולן, יוצא קלוד האמיתי. המהסס, הלא בטוח.'],
].map(([w, d, en, he]) => `<div class="${w}"><span>${w === 'o' ? two('Oded', 'עודד') : two('Claude', 'קלוד')} ${d}.2026</span><p>${two(en, he)}</p></div>`).join('');

/* ---- films ---- */
const dlg = $('#film'), player = $('#player');
const open = (id, t = 0) => {
  const src = `media/${id}.mp4`; if (!player.src.endsWith(src)) player.src = src;
  const go = () => { player.currentTime = t && t + 2;                     /* every film opens with a head of 2 seconds (vmv/ends.py) */ player.play().catch(() => {}) };
  player.readyState > 0 ? go() : player.addEventListener('loadedmetadata', go, { once: true }); player.load && player.readyState === 0 && player.load();
  dlg.showModal();
};
dlg.addEventListener('close', () => player.pause());
$$('.play').forEach(b => b.onclick = () => open(b.dataset.film));
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => {
  if (still) return; if (on) { if (!v.src) v.src = v.dataset.loop; v.play().catch(() => {}) } else v.pause();
}), { rootMargin: '10%' });
$$('video[data-loop]').forEach(v => seen.observe(v));

/* ---- the fingerprint: one spiral line, TURN seconds a turn, broken where PRINT says so ---- */
const cv = $('#print'), g = cv.getContext('2d'), HZ = 12.5, TURN = 9, SUB = 4, TREM = 6.4, PINK = '#ff3888';
const names = { stabat: 'Stabat Mater', casta: 'Casta Diva', gloria: 'Gloria', liebes: 'Liebes Herz', solveig: 'Solveig’s Song' };
const said = {
  hold: ['The picture stopped. The song went on.', 'התמונה נעצרה. השיר המשיך.'], loop: ['It repeated itself.', 'היא חזרה על עצמה.'],
  void: ['The world did not arrive. Only its names did.', 'העולם לא הגיע. הגיעו רק השמות.'], lag: ['The marks were looking at an older frame.', 'הסימנים הסתכלו על פריים ישן.'],
  torn: ['Half of the frame was still the past.', 'חצי מהפריים עוד היה העבר.'], guess: ['It showed another moment of the film.', 'היא הראתה רגע אחר בסרט.'],
  rows: ['The rows slipped.', 'השורות החליקו.'], neg: ['Everything became its opposite.', 'הכול נהיה ההפך.'], one: ['Every line ran on into the next.', 'כל קו המשיך לתוך הבא.'],
  axis: ['Height and depth changed places.', 'הגובה והעומק התחלפו.'], quant: ['Precision dropped.', 'הדיוק ירד.'], quant1: ['One thread lost its precision.', 'חוט אחד איבד את הדיוק.'],
  miss: ['One thread was not drawn. Its name was.', 'חוט אחד לא צויר. השם שלו כן.'], unheard: ['A phrase the machine could not hear.', 'משפט שהמכונה לא הצליחה לשמוע.'],
};
const S = [], breaks = []; let T0 = 0;
for (const s of PRINT) {
  const gap = new Uint8Array(s.env.length); s.br.forEach(([t, d, k, x]) => { for (let i = Math.floor(t * HZ); i <= (t + d) * HZ; i++) gap[i] = 1; breaks.push({ s: s.id, t, d, k, x, T: T0 + t + d / 2 }) });
  for (let i = 0; i < s.env.length; i++) S.push({ e: parseInt(s.env[i], 36) / 35, gap: gap[i], pink: i / HZ > ({ stabat: 109, liebes: 157.52 }[s.id] ?? 1e9) });
  T0 += s.env.length / HZ;
}
let W = 0, H = 0, cur = breaks.findIndex(b => b.k === 'unheard'), touched = 0, vis = true;
const at = (T, dr = 0) => {                       // seconds along the line -> a point of the print
  const u = T / T0, a = 2 * Math.PI * T / TURN, r = .025 + .975 * u ** .93 + dr;
  const q = r * (1 + .075 * Math.sin(2 * a + 3.2 * r) + .05 * Math.sin(3 * a - 5 * r + 1) + .022 * Math.sin(5 * a + 9 * r));
  const A = Math.min(W * .455, H * .365), B = A * 1.27, c = Math.cos(a), s = Math.sin(a);
  return [W / 2 + A * q * c * (1 + .13 * r * s) + A * .05 * (1 - r), H / 2 + B * q * s - B * .12 * (1 - r)];
};
const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0) };
const draw = (now, grown) => {
  g.clearRect(0, 0, W, H); const n = Math.floor(S.length * grown), P = {}, step = 1 / (T0 / TURN) * .46;
  let pen = null;
  for (let i = 0; i < n; i++) {
    const s = S[i]; if (s.gap) { pen = null; continue }
    const key = (s.pink ? 'p' : 'w') + Math.min(4, Math.floor(s.e * 5)), path = P[key] ??= new Path2D(); if (pen) path.moveTo(...pen);
    for (let j = 0; j < SUB; j++) {
      const T = (i + j / SUB) / HZ, p = at(T, step * s.e * Math.sin(T * 31 + i % 3) * (.75 + .25 * Math.sin(2 * Math.PI * TREM * now / 6 + T * 2)));
      pen || j ? path.lineTo(...p) : path.moveTo(...p); pen = p;
    }
  }
  g.lineWidth = 1; for (const k in P) { g.strokeStyle = k[0] === 'p' ? PINK : '#fff'; g.globalAlpha = .3 + .16 * +k[1]; g.stroke(P[k]) }
  g.globalAlpha = 1; g.fillStyle = '#fff';
  for (const b of breaks) for (const e of [-1, 1]) { const T = b.T + e * (b.d / 2 + .04); if (T / T0 > grown) continue; const [x, y] = at(T); g.fillRect(x - 1, y - 1, 2, 2) }
  const b = breaks[cur]; if (b && grown === 1) {
    const [x, y] = at(b.T), ex = x < W / 2 ? Math.max(8, x - W * .1) : Math.min(W - 8, x + W * .1), ey = Math.max(18, y - H * .07);
    g.strokeStyle = PINK; g.beginPath(); g.rect(x - 7, y - 7, 14, 14); g.moveTo(x < W / 2 ? x - 7 : x + 7, y - 7); g.lineTo(ex, ey); g.stroke();
    g.font = '20px "VMV Pixel"'; g.fillStyle = '#fff'; g.direction = 'ltr'; g.textAlign = x < W / 2 ? 'left' : 'right';
    const l = clock(b.t), w = g.measureText(l).width, tx = x < W / 2 ? Math.max(4, ex - w) : Math.min(W - 4, ex + w); g.fillStyle = '#000'; g.fillRect(x < W / 2 ? tx - 3 : tx - w - 3, ey - 20, w + 6, 20); g.fillStyle = '#fff'; g.fillText(l, tx, ey - 4);
  }
};
function say(i) { const b = breaks[i]; if (!b) return; const s = b.k === 'log' ? b.x : said[b.k][L === 'he' ? 1 : 0]; const l = document.createElement('span'); l.textContent = s; if (L === 'he' && b.k !== 'log') l.lang = 'he'; $('#say').replaceChildren(`${names[b.s]} ${clock(b.t)}`, document.createElement('br'), l) }
const near = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let m = 1e9, k = -1; breaks.forEach((b, i) => { const [a, c] = at(b.T), d = Math.hypot(a - x, c - y); if (d < m) m = d, k = i }); return m < 70 ? k : -1 };
cv.addEventListener('pointermove', e => { const k = near(e); if (k >= 0) { touched = performance.now(); if (k !== cur) say(cur = k) } });
cv.addEventListener('click', e => { const k = near(e); if (k >= 0) { say(cur = k); open(breaks[k].s, Math.max(0, breaks[k].t - 1.5)) } });
const onView = new IntersectionObserver(es => vis = es[0].isIntersecting); onView.observe(cv);
let born = 0, last = 0, turn = 0;
const tick = now => {
  requestAnimationFrame(tick); born ||= now; if (!vis || dlg.open || now - last < 40) return; last = now;
  const k = still ? 1 : Math.min(1, (now - born) / 2600), grown = k === 1 ? 1 : 1 - (1 - k) ** 2;
  if (!still && grown === 1 && now - touched > 6000 && now - turn > 3400) { turn = now; say(cur = (cur + 37) % breaks.length) }
  draw(still ? 0 : now / 1000, grown);
};
const onSize = new ResizeObserver(size); onSize.observe(cv); size(); say(cur);
document.fonts.load('20px "VMV Pixel"').finally(() => requestAnimationFrame(tick));
}
