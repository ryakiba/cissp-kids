/* レッスンページ用:data-gloss / data-attack を持つ要素に、用語集・攻撃ページの図解を差し込む */
(function () {
  const setMarkup = (el, html) => { const d = new DOMParser().parseFromString(html, 'text/html'); el.replaceChildren(...d.body.childNodes); };
  const g = Object.fromEntries(window.GLOSSARY.map(t => [t.id, t]));
  const a = Object.fromEntries(window.ATTACKS.map(t => [t.id, t]));
  document.querySelectorAll('[data-gloss],[data-attack]').forEach(el => {
    const isG = !!el.dataset.gloss, id = el.dataset.gloss || el.dataset.attack, t = (isG ? g : a)[id];
    if (!t || !t.diagram) return;
    const href = (isG ? '../../glossary.html#' : '../../attacks.html#') + id;
    setMarkup(el, `<figure class="diagram">${t.diagram()}<figcaption>${t.caption || ''} — <a href="${href}">くわしく見る</a></figcaption></figure>`);
  });
})();
