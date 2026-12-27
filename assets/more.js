{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let L = 'en'; const setLang = l => { L = l; root.dataset.l = root.lang = l; root.dir = l === 'he' ? 'rtl' : 'ltr'; try { localStorage.setItem('vmv-lang', l) } catch {} };
let saved; try { saved = localStorage.getItem('vmv-lang') } catch {}
setLang(saved || ((navigator.language || '').startsWith('he') ? 'he' : 'en')); $('#lang').onclick = () => setLang(L === 'en' ? 'he' : 'en');
const dlg = $('#film'), player = $('#player'); dlg.addEventListener('close', () => player.pause());
$$('.play').forEach(b => b.onclick = () => { const src = `media/more/${b.dataset.film}.mp4`; if (!player.src.endsWith(src)) player.src = src; else player.currentTime = 0; dlg.showModal(); player.play().catch(() => {}) });
const near = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on) { v.poster = v.dataset.poster; near.unobserve(v) } }), { rootMargin: '150%' });
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (still) return; if (on) { if (!v.src) v.src = v.dataset.loop; v.play().catch(() => {}) } else v.pause() }), { rootMargin: '10%' });
$$('video[data-loop]').forEach(v => { near.observe(v); seen.observe(v) });
}
