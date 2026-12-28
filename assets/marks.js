/* the places where the page is empty: a piece of the fingerprint, a skin of rows, a spine of rings, each drawn by one line as in the films.
   And the small timing mark of the print, which does not have to stay on the print: a pink square, a time where the machine failed, and for a moment the rows slip. */
{
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, PINK = '#ff3888', TREM = 6.4;
const times = PRINT.flatMap(s => s.br.map(b => b[0])), clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const rnd = n => { let x = Math.imul(n ^ n >>> 16, 0x7feb352d); x = Math.imul(x ^ x >>> 15, 0x846ca68b); return ((x ^ x >>> 16) >>> 0) / 4294967296 };
const draw = {
  /* ridges of a print that is larger than its window */
  arc(g, W, H, t, s) {
    const cx = W * (.2 + .6 * rnd(s)), cy = H * 1.12, R = Math.max(W, H * 1.6), pts = [];
    for (let i = 0; i < 26; i++) {
      const r = R * (.06 + i * .037), cut = rnd(s + i * 7) * 3.1, open = rnd(s + i * 13) < .55 ? .05 + .12 * rnd(s + i) : 0; g.beginPath(); let pen = false;
      for (let a = -.06; a < 3.2; a += .025) { if (open && Math.abs(a - cut) < open) { pen = false; continue } const q = r * (1 + .06 * Math.sin(2 * a + i * .21 + s) + .035 * Math.sin(5 * a - i * .4)) + Math.sin(a * 60 + i) * .9 * (1 + Math.sin(t * TREM + i)); const x = cx - q * Math.cos(a), y = cy - q * .92 * Math.sin(a); pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true }
      g.globalAlpha = .28 + .4 * rnd(s + i * 3); g.stroke(); if (open) { const x = cx - r * Math.cos(cut), y = cy - r * .92 * Math.sin(cut); if (x > 40 && x < W - 40 && y > 34 && y < H - 14) pts.push([x, y]) }
    } return pts;
  },
  /* rows over something that lies under them; some rows did not arrive */
  skin(g, W, H, t, s) {
    const pts = [], n = Math.floor(H / 7);
    for (let i = 1; i < n; i++) {
      if (rnd(s + i * 17) < .16) continue; const y0 = i * 7, a = rnd(s + i * 5) < .3 ? W * rnd(s + i * 9) * .5 : 0, b = rnd(s + i * 11) < .3 ? W * (1 - .4 * rnd(s + i * 23)) : W, pink = rnd(s + i * 29) > .955; g.beginPath();
      for (let x = a; x <= b; x += 6) { const u = x / W, v = y0 / H, h = 30 * Math.exp(-(((u - .42 - .1 * Math.sin(t * .23)) / .2) ** 2) - ((v - .55) / .3) ** 2) + 16 * Math.exp(-(((u - .74) / .1) ** 2) - ((v - .3) / .22) ** 2), y = y0 - h + .7 * Math.sin(x * .7 + i * 2 + t * TREM); x === a ? g.moveTo(x, y) : g.lineTo(x, y) }
      g.strokeStyle = pink ? PINK : '#fff'; g.globalAlpha = pink ? .9 : .22 + .36 * rnd(s + i); g.stroke(); if (a > 40 && y0 > 34) pts.push([a, y0]); else if (b < W - 40 && y0 > 34) pts.push([b, y0]);
    } g.strokeStyle = '#fff'; return pts;
  },
  /* rings along a bent line, the way her steps left them */
  spine(g, W, H, t, s) {
    const pts = [], n = Math.max(14, Math.round(W / 26)), f = rnd(s) < .5 ? 1 : -1;
    const at = u => [W * (.04 + .92 * u), H * (.5 + f * .26 * Math.sin(u * 3.6 + .5 + .15 * Math.sin(t * .4)))];
    for (let i = 0; i <= n; i++) {
      const u = i / n, [x, y] = at(u), [X, Y] = at(u + .01), th = Math.atan2(Y - y, X - x), R = H * (.10 + .15 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 2) * (1 + .1 * Math.sin(t * 2 - i * .5)), miss = rnd(s + i * 31) < .12;
      if (miss) { if (x > 40 && x < W - 40 && y > 34) pts.push([x, y]); continue }
      for (let k = 0; k < 6; k++) { const o = (k - 2.5) * 2.1, q = R * (1 - .05 * Math.abs(k - 2.5)); g.beginPath(); for (let a = -1.9; a <= 1.9; a += .16) { const px = o + q * .34 * Math.cos(a), py = q * Math.sin(a * .82) + .5 * Math.sin(t * TREM + a * 9 + i), cx = x + px * Math.cos(th) - py * Math.sin(th), cy = y + px * Math.sin(th) + py * Math.cos(th); a === -1.9 ? g.moveTo(cx, cy) : g.lineTo(cx, cy) } g.globalAlpha = .2 + .11 * k; g.stroke() }
    } g.globalAlpha = .3; g.beginPath(); for (let u = 0; u <= 1; u += .02) { const [x, y] = at(u); u ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke(); return pts;
  },
};
const all = [...document.querySelectorAll('.mk')].map((el, i) => {
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); el.append(cv); const g = cv.getContext('2d'), m = { el, cv, g, kind: el.dataset.mk, seed: 101 + i * 37 + (el.dataset.seed | 0), W: 0, H: 0, on: false, next: 1200 + i * 700, hit: -9e9, n: i * 11 + 1 + (el.dataset.seed | 0) % 53 };
  new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio || 1); m.W = el.clientWidth; m.H = el.clientHeight; m.d = d; cv.width = m.W * d; cv.height = m.H * d; paint(m, 0) }).observe(el);
  new IntersectionObserver(e => m.on = e[0].isIntersecting).observe(el); return m;
});
function paint(m, now) {
  const { g, W, H, d, cv } = m; if (!W || !H) return; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); g.lineWidth = 1; g.strokeStyle = '#fff'; const p = draw[m.kind](g, W, H, still ? 0 : now / 1000, m.seed); g.globalAlpha = 1; if (!p.length) return;
  const since = now - m.hit, [x, y] = p[m.n % p.length], left = x < W / 2, ex = left ? x + 46 : x - 46, ey = y - 22, l = clock(times[(m.n * 37) % times.length]);
  if (!still && since < 150) for (let i = 0; i < 7; i++) { const h = 3 + 16 * rnd(m.n * 50 + i), yy = rnd(m.n * 90 + i + (since / 45 | 0)) * (H - h), dx = (rnd(m.n * 70 + i) - .5) * W * .3; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const s = g.getImageData(0, yy * d | 0, cv.width, Math.max(1, h * d | 0)); g.clearRect(0, yy * d | 0, cv.width, h * d | 0); g.putImageData(s, dx * d | 0, yy * d | 0); g.restore() }
  if (!still && since < 3000 && since > 60 || still) {
    g.strokeStyle = PINK; g.beginPath(); g.rect(x - 6, y - 6, 12, 12); g.moveTo(left ? x + 6 : x - 6, y - 6); g.lineTo(ex, ey); g.stroke(); g.font = '20px "VMV Pixel"'; g.textAlign = left ? 'left' : 'right'; g.direction = 'ltr'; const w = g.measureText(l).width;
    g.fillStyle = '#000'; g.fillRect(left ? ex : ex - w - 6, ey - 12, w + 6, 20); g.fillStyle = '#fff'; g.fillText(l, left ? ex + 3 : ex - 3, ey + 5);
  }
}
let last = 0; const tick = now => { requestAnimationFrame(tick); if (now - last < 50) return; last = now; for (const m of all) { if (!m.on) continue; if (now > m.next) { m.n++; m.hit = now; m.next = now + 3400 + 2600 * rnd(m.n) } paint(m, now) } };
if (all.length && !still) requestAnimationFrame(tick);

/* the drop (Oded, 28.12.2026): "small, not significant, but very noticeable against the minimalism".  Once in 10 to 20 seconds something falls out of its place for a fifth of a second */
if (!still) {
  const dc = document.createElement('canvas'); dc.className = 'drop'; dc.setAttribute('aria-hidden', 'true'); document.body.append(dc); const g = dc.getContext('2d'), px = document.fonts, R = Math.random;
  const seen = q => [...document.querySelectorAll(q)].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.top > 60 && r.bottom < innerHeight });
  const kinds = {
    bars(W, H) { const w = 40 + R() * 90, x = R() * (W - w), y = 80 + R() * (H - 220), n = 14 + R() * 26; return k => { g.fillStyle = '#fff'; for (let i = 0; i < n; i++) if (rnd(i * 7 + k * 31 | 0) < .5) g.fillRect(x, y + i * 3, w, 1 + (rnd(i + k) < .3)) } },
    row(W, H) { const y = 70 + R() * (H - 90) | 0, a = R() * W * .5, w = W * (.2 + .5 * R()); return k => { g.fillStyle = k > 2 ? PINK : '#fff'; g.fillRect(a + k * 40, y, w, 1) } },
    dots(W, H) { const x = R() * (W - 130), y = 90 + R() * (H - 230); return k => { g.fillStyle = '#ffa8ff'; [7, 5, 3, 3, 2, 1, 1, 1].forEach((n, j) => { for (let i = 0; i < n; i++) if (j * 7 + i < k * 14 + 8) { g.beginPath(); g.arc(x + i * 13, y + j * 13, 3.4, 0, 7); g.fill() } }) } },
    time(W, H) { const l = clock(times[R() * times.length | 0]), x = 20 + R() * (W - 110), y = 100 + R() * (H - 160); return k => { g.font = '40px "VMV Pixel"'; g.fillStyle = '#000'; g.fillRect(x - 4, y - 34, g.measureText(l).width + 8, 40); g.fillStyle = k % 2 ? PINK : '#fff'; g.fillText(l, x + (k === 1 ? 14 : 0), y) } },
    slip() { const e = seen('h2, h1, .card .pic, .face, .work figure')[0 | R() * 9]; if (!e) return kinds.row(innerWidth, innerHeight); const a = R() * 70, d = (R() < .5 ? -1 : 1) * (10 + R() * 26); return (k, end) => { e.style.clipPath = end ? '' : `inset(${a + k * 3}% 0 0 0)`; e.style.transform = end ? '' : `translateX(${k % 2 ? d : -d / 2}px)` } },
  };
  const fall = () => {
    const d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight, f = kinds[Object.keys(kinds)[0 | R() * 5]](W, H); if (document.hidden || document.querySelector('dialog[open]')) return again(); dc.width = W * d; dc.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); dc.style.display = 'block'; let k = 0;
    const step = () => { g.clearRect(0, 0, W, H); if (k < 5) { f(k++); setTimeout(step, 42) } else { f(5, true); g.clearRect(0, 0, W, H); dc.style.display = 'none'; again() } }; step();
  }, again = () => setTimeout(fall, 10000 + 10000 * R()); setTimeout(fall, 6000 + 4000 * R());
  window.vmvDrop = fall;
}
}
