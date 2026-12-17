/* 図解ヘルパー:ダイアグラムをSVG文字列として組み立てる(外部ライブラリ不要) */
(function (global) {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAL = {
    blue: ['#d7ecff', '#3b82c4'], yellow: ['#fff3b8', '#d4a017'], green: ['#d3f5e0', '#2f8a57'],
    orange: ['#ffe8c2', '#c98a1a'], purple: ['#eadcff', '#8a5cd6'], red: ['#ffd9d9', '#d64545'],
    gray: ['#f1f1f1', '#7a869a'], pink: ['#ffd9e6', '#d6456b']
  };

  // 文字(\n で改行。中心 x,y を基準に縦中央揃え)
  function label(x, y, t, o) {
    o = o || {};
    const ls = String(t).split('\n'), size = o.size || 14, lh = size * 1.35;
    const y0 = y - (ls.length - 1) * lh / 2;
    const halo = o.halo ? ' stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"' : '';
    return `<text x="${x}" y="${y0}" text-anchor="${o.anchor || 'middle'}" dominant-baseline="central" font-size="${size}" font-weight="${o.bold ? 800 : 600}" fill="${o.color || '#2b3a55'}"${halo}>` +
      ls.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('') + '</text>';
  }
  function rect(x, y, w, h, fill, stroke, rx) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx == null ? 14 : rx}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
  }
  function box(x, y, w, h, t, color, o) {
    const p = PAL[color || 'blue'];
    return rect(x, y, w, h, p[0], p[1]) + label(x + w / 2, y + h / 2, t, o);
  }
  // 矢印(o: red, dash, below, size)
  function arrow(x1, y1, x2, y2, t, o) {
    o = o || {};
    const col = o.red ? '#d64545' : '#2b3a55', m = o.red ? 'ahr' : 'ah';
    let s = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3.5" stroke-linecap="round"${o.dash ? ' stroke-dasharray="7 6"' : ''} marker-end="url(#${m})"/>`;
    if (t) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, n = String(t).split('\n').length, size = o.size || 14;
      const vertical = Math.abs(y2 - y1) > Math.abs(x2 - x1) * 1.5;
      if (vertical) s += label(mx + 10, my, t, { anchor: 'start', size, halo: 1, color: col });
      else s += label(mx, o.below ? my + 16 + (n - 1) * 9 : my - 14 - (n - 1) * 9, t, { size, halo: 1, color: col });
    }
    return s;
  }
  function icon(x, y, e, size) {
    return `<text x="${x}" y="${y}" font-size="${size || 36}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
  }
  function raw(s) { return s; }
  function svg(w, h, body, title) {
    const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
    return `<svg class="dg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title || '図解')}"><title>${esc(title || '図解')}</title><defs>${mk('ah', '#2b3a55')}${mk('ahr', '#d64545')}</defs>${body}</svg>`;
  }
  global.D = { esc, label, rect, box, arrow, icon, raw, svg };
})(window);
