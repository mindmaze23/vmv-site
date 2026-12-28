/* share one film: the phone's own share sheet, or a copied address on a computer */
{
const two = (en, he) => `<span data-t="en" lang="en" dir="ltr">${en}</span><span data-t="he" lang="he" dir="rtl">${he}</span>`, player = document.querySelector('#player');
const base = document.body.classList.contains('one') ? '' : 'film/';
const copy = async s => {
  try { await navigator.clipboard.writeText(s); return true } catch {}
  const a = document.createElement('textarea'), host = document.querySelector('dialog[open]') || document.body; a.value = s; a.style.cssText = 'position:fixed;opacity:0'; host.append(a); a.select();
  let ok = false; try { ok = document.execCommand('copy') } catch {} a.remove(); return ok;
};
document.querySelectorAll('.share').forEach(b => {
  const was = b.innerHTML; let back; b.setAttribute('aria-live', 'polite');
  b.onclick = async () => {
    const id = b.dataset.share || player.src.match(/(\w+)\.mp4/)[1], card = document.getElementById(id), title = (card || document).querySelector('h2,h1').textContent;
    const url = new URL(`${base}${id}.html`, location.href.split(/[?#]/)[0]).href;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }); return } catch (e) { if (e.name === 'AbortError') return } }
    b.innerHTML = await copy(url) ? two('Link copied', 'הקישור הועתק') : `<span dir="ltr">${url}</span>`; clearTimeout(back); back = setTimeout(() => b.innerHTML = was, 2600);
  };
});
}
