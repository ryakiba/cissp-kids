/* 攻撃と対策ページ */
(function () {
  const data = window.ATTACKS, gloss = Object.fromEntries(window.GLOSSARY.map(t => [t.id, t]));
  const cats = ['すべて'].concat([...new Set(data.map(a => a.cat))]);
  const state = { q: '', cat: 'すべて' };
  const $list = document.getElementById('list'), $count = document.getElementById('count'), $chips = document.getElementById('chips'), $q = document.getElementById('q');
  const plain = h => String(h).replace(/<[^>]+>/g, '');
  const index = data.map(a => (a.name + a.en + a.cat + a.kid + a.how.map(plain).join('') + a.defense.map(plain).join('')).toLowerCase());
  const AVATAR = { '人をだます': 'warui-bug', 'Webアプリ': 'chippy', 'ネットワーク': 'packet', 'マルウェア': 'warui-bug', '認証': 'kagi' };

  function card(a) {
    const rel = (a.rel || []).filter(id => gloss[id]).map(id => `<a href="glossary.html#${id}">${gloss[id].term}</a>`).join('');
    return `<article class="term" id="${a.id}">
      <header><img src="assets/characters/${AVATAR[a.cat] || 'warui-bug'}.svg" alt="">
        <div><h3>${a.name}<small>${a.en}</small></h3>
        <div class="tags"><span class="tag">${a.cat}</span>${(a.dom || []).map(d => `<span class="tag dom">ドメイン${d}</span>`).join('')}</div></div></header>
      <p class="kid">🐣 <b>こどもむけ:</b>${a.kid}</p>
      ${a.diagram ? `<figure class="diagram">${a.diagram()}<figcaption>${a.caption || ''}</figcaption></figure>` : ''}
      <div class="vs">
        <div class="atk"><h4>😈 どうやって攻撃する?</h4><ul>${a.how.map(h => `<li>${h}</li>`).join('')}</ul></div>
        <div class="def"><h4>🛡️ どうやって防ぐ?</h4><ul>${a.defense.map(h => `<li>${h}</li>`).join('')}</ul></div>
      </div>
      ${a.cissp ? `<div class="box cissp"><p class="label">🎓 CISSPでは</p><p>${a.cissp}</p></div>` : ''}
      ${rel ? `<p class="rel">🔗 関連の用語:${rel}</p>` : ''}
    </article>`;
  }
  function render() {
    const q = state.q.trim().toLowerCase();
    const hits = data.filter((a, i) => (state.cat === 'すべて' || a.cat === state.cat) && (!q || index[i].includes(q)));
    $count.textContent = `${hits.length} / ${data.length} 件`;
    $list.innerHTML = hits.length ? hits.map(card).join('') : '<p>見つかりませんでした。</p>';
  }
  function renderChips() { $chips.innerHTML = cats.map(c => `<button type="button" class="chip" aria-pressed="${c === state.cat}" data-cat="${c}">${c}</button>`).join(''); }

  $q.addEventListener('input', () => { state.q = $q.value; render(); });
  $chips.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; state.cat = b.dataset.cat; renderChips(); render(); });
  renderChips(); render();
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
