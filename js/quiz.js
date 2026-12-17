/* クイズ:カテゴリ・問題数を選び、1問ずつ回答→解説。ベストスコアはブラウザ内(localStorage)にだけ保存 */
(function () {
  const ALL = window.QUIZ;
  const $ = id => document.getElementById(id);
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 無視 */ } } };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 自前データ(quiz-data.js)由来のマークアップだけを、スクリプト実行されない文書で一度パースしてから差し込む
  const setMarkup = (el, html) => { const doc = new DOMParser().parseFromString(html, 'text/html'); el.replaceChildren(...doc.body.childNodes); };
  const cats = [...new Set(ALL.map(q => q.c))];
  let pool = [], i = 0, score = 0, missed = [], locked = false;

  setMarkup($('cat'), '<option value="all">ぜんぶ(まぜまぜ)</option>' + cats.map(c => `<option>${c}</option>`).join(''));
  const best = store.get('cissp-kids-best'); if (best) $('best').textContent = `ベストスコア:${best}`;

  function link(ref) {
    if (!ref) return '';
    const [kind, id] = ref.split(':');
    if (kind === 'domain') return `<a href="pages/domains/${id}.html">📖 レッスンを見る</a>`;
    return `<a href="${kind === 'attack' ? 'attacks' : 'glossary'}.html#${id}">📖 くわしく見る</a>`;
  }
  function start() {
    const cat = $('cat').value, n = $('num').value;
    pool = shuffle(ALL.filter(q => cat === 'all' || q.c === cat));
    if (n !== 'all') pool = pool.slice(0, +n);
    i = 0; score = 0; missed = [];
    $('setup-box').classList.add('hidden'); $('result').classList.add('hidden'); $('quiz').classList.remove('hidden');
    show();
  }
  function show() {
    const q = pool[i]; locked = false;
    const opts = shuffle(q.a.map((t, k) => ({ t, ok: k === 0 })));
    setMarkup($('quiz'), `<div class="qmeta"><span>${q.c}</span><span>${i + 1} / ${pool.length}</span></div>
      <p class="qtext">${q.q}</p><div class="choices">${opts.map((o, k) => `<button type="button" class="choice" data-k="${k}">${o.t}</button>`).join('')}</div>
      <div class="explain" id="explain" aria-live="polite"></div>`);
    $('quiz').querySelector('.choices').addEventListener('click', e => {
      const b = e.target.closest('.choice'); if (!b || locked) return; locked = true;
      const o = opts[+b.dataset.k];
      $('quiz').querySelectorAll('.choice').forEach((el, k) => { el.disabled = true; if (opts[k].ok) el.classList.add('correct'); });
      if (o.ok) score++; else { b.classList.add('wrong'); missed.push(q); }
      const last = i === pool.length - 1;
      setMarkup($('explain'), `<div class="say"><img src="assets/characters/${o.ok ? 'mamorun' : 'houri'}.svg" alt=""><div class="bubble"><b>${o.ok ? '🎉 せいかい!' : '😢 ざんねん…'}</b><br>${q.why}<br>${link(q.ref)}</div></div>
        <button type="button" class="btn" id="next">${last ? 'けっかを見る' : 'つぎのもんだい →'}</button>`);
      $('next').focus();
      $('next').addEventListener('click', () => { if (last) finish(); else { i++; show(); } });
    });
  }
  function finish() {
    $('quiz').classList.add('hidden'); $('result').classList.remove('hidden');
    const pct = Math.round(score / pool.length * 100);
    const msg = pct >= 80 ? 'すごい!この調子で合格をめざそう!' : pct >= 60 ? 'いい感じ!まちがえたところを見なおそう。' : 'だいじょうぶ、くり返せば覚えられるよ。用語集で復習しよう!';
    const prev = parseInt(store.get('cissp-kids-best') || '0', 10);
    if (pct > prev) { store.set('cissp-kids-best', pct + '%'); $('best').textContent = `ベストスコア:${pct}%`; }
    setMarkup($('result'), `<p class="score">${score} / ${pool.length}(${pct}%)</p>
      <div class="say"><img src="assets/characters/mamorun.svg" alt=""><div class="bubble">${msg}</div></div>
      ${missed.length ? `<h3>まちがえた問題</h3><ul>${missed.map(q => `<li>${q.q}<br><small>→ 正解:<b>${q.a[0]}</b> ${link(q.ref)}</small></li>`).join('')}</ul>` : '<p>🎉 ぜんぶ正解!</p>'}
      <button type="button" class="btn" id="again">もういちど</button>`);
    $('again').addEventListener('click', () => { $('result').classList.add('hidden'); $('setup-box').classList.remove('hidden'); });
  }
  $('start').addEventListener('click', start);
})();
