/* 用語集ページ:検索・カテゴリ絞り込み・描画 */
(function () {
  const data = window.GLOSSARY;
  const AVATAR = { 'セキュリティ基本': 'mamorun', 'ネットワーク': 'packet', '暗号': 'kagi', 'IAM': 'kagi', 'リスク・運用': 'mamorun', 'コンピュータ・開発': 'chippy', 'コンプライアンス': 'houri' };
  const byId = Object.fromEntries(data.map(t => [t.id, t]));
  const atk = Object.fromEntries((window.ATTACKS || []).map(a => [a.id, a]));
  const cats = ['すべて'].concat([...new Set(data.map(t => t.cat))]);
  const state = { q: '', cat: 'すべて' };
  const $list = document.getElementById('list'), $count = document.getElementById('count'), $chips = document.getElementById('chips'), $q = document.getElementById('q');

  const plain = h => String(h).replace(/<[^>]+>/g, '');
  const hay = t => (t.term + t.yomi + t.en + t.cat + t.kid + t.detail.map(plain).join('')).toLowerCase();
  const index = data.map(hay);

  function card(t) {
    const rel = (t.rel || []).map(id => byId[id] ? `<a href="#${id}">${byId[id].term}</a>` : atk[id] ? `<a href="attacks.html#${id}">⚔️ ${atk[id].name}</a>` : '').join('');
    return `<article class="term" id="${t.id}">
      <header><img src="assets/characters/${AVATAR[t.cat] || 'mamorun'}.svg" alt="">
        <div><h3>${t.term}<small>${t.en}</small></h3>
        <div class="tags"><span class="tag">${t.cat}</span>${(t.dom || []).map(d => `<span class="tag dom">ドメイン${d}</span>`).join('')}</div></div></header>
      <p class="kid">🐣 <b>こどもむけ:</b>${t.kid}</p>
      ${t.diagram ? `<figure class="diagram">${t.diagram()}<figcaption>${t.caption || ''}</figcaption></figure>` : ''}
      <div class="box cissp"><p class="label">🎓 CISSPでは</p><ul>${t.detail.map(d => `<li>${d}</li>`).join('')}</ul></div>
      ${t.tip ? `<div class="box remember"><p class="label">⭐ 試験のコツ</p><p>${t.tip}</p></div>` : ''}
      ${rel ? `<p class="rel">🔗 関連:${rel}</p>` : ''}
    </article>`;
  }

  function render() {
    const q = state.q.trim().toLowerCase();
    const hits = data.filter((t, i) => (state.cat === 'すべて' || t.cat === state.cat) && (!q || index[i].includes(q)));
    $count.textContent = `${hits.length} / ${data.length} 件`;
    $list.innerHTML = hits.length ? hits.map(card).join('') : '<p>見つかりませんでした。ほかの言葉で探してみてね。</p>';
  }
  function renderChips() {
    $chips.innerHTML = cats.map(c => `<button type="button" class="chip" aria-pressed="${c === state.cat}" data-cat="${c}">${c}</button>`).join('');
  }
  function jump(id) {
    if (!document.getElementById(id)) { state.q = ''; state.cat = 'すべて'; $q.value = ''; renderChips(); render(); }
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ block: 'start' }); history.replaceState(null, '', '#' + id); }
  }

  $q.addEventListener('input', () => { state.q = $q.value; render(); });
  $chips.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; state.cat = b.dataset.cat; renderChips(); render(); });
  $list.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); jump(a.getAttribute('href').slice(1)); });
  window.addEventListener('hashchange', () => location.hash && jump(location.hash.slice(1)));

  renderChips(); render();
  if (location.hash) jump(location.hash.slice(1));
})();
