{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let L = 'en'; const setLang = l => { L = l; root.dataset.l = root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr'; try { localStorage.setItem('vmv-lang', l) } catch {} };
let saved; try { saved = localStorage.getItem('vmv-lang') } catch {}
setLang(saved || ((navigator.language || '').startsWith('he') ? 'he' : 'en')); $('#lang').onclick = () => setLang(L === 'en' ? 'he' : 'en');
/* a picture moves only under the mouse: nine loops at once are noise, and on a phone they cost data */
if (!still && matchMedia('(hover: hover)').matches) $$('.card').forEach(c => { const v = c.querySelector('video'); c.onmouseenter = () => { if (!v.src) v.src = v.dataset.loop; v.play().catch(() => {}) }; c.onmouseleave = () => v.pause() });
}
