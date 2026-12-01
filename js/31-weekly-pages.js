/* ---------- Stats wall: pages read each week, the last 8 weeks.
   Counted from the page you log on each book (its journal): the pages between two logged pages go to the week
   of the later one. A finished book with no logged pages counts all its pages in the week it was finished. ---------- */
{
  const WEEKS = 8;
  /* Monday of the week a 'YYYY-MM-DD' day falls in, as a number of days */
  const monday = (d) => {
    const t = new Date(d + 'T12:00:00');
    t.setDate(t.getDate() - ((t.getDay() + 6) % 7));
    return Math.floor(t.getTime() / 864e5);
  };
  function weeklyPages() {
    const now = monday(today()),
      out = Array.from({ length: WEEKS }, (_, i) => ({ w: now - (WEEKS - 1 - i) * 7, p: 0 }));
    const add = (d, p) => {
      const i = (monday(d) - out[0].w) / 7;
      if (p > 0 && i >= 0 && i < WEEKS) out[i].p += p;
    };
    books.forEach((b) => {
      const j = (b.journal || [])
        .reduce((a, e) => (e && e.p > 0 && e.d ? a.concat(e) : a), [])
        .sort((x, y) => x.d.localeCompare(y.d));
      if (!j.length) {
        if (st(b) === 'read' && b.finished && b.pages > 0) add(b.finished, +b.pages);
        return;
      }
      /* the first logged page counts from page 0 only if the book was started that day */
      let prev = b.started && b.started === j[0].d ? 0 : j[0].p;
      j.forEach((e) => {
        add(e.d, e.p - prev);
        prev = Math.max(prev, e.p);
      });
      if (st(b) === 'read' && b.finished && b.pages > prev) add(b.finished, b.pages - prev);
    });
    return out;
  }
  window.weeklyPages = weeklyPages;

  const rs = renderStats;
  renderStats = function () {
    const r = rs.apply(this, arguments);
    try {
      const grid = document.querySelector('#stbody .stgrid');
      if (!grid) return r;
      const rows = weeklyPages(),
        total = rows.reduce((a, x) => a + x.p, 0);
      if (!total) return r;
      const c = card(L('Pages each week'), true),
        mx = Math.max(...rows.map((x) => x.p)),
        wk = el('div', 'week wkpages');
      rows.forEach((x, i) => {
        const col = el('div', i === rows.length - 1 ? 'today' : ''),
          bar = el('i'),
          d = new Date(x.w * 864e5 + 432e5);
        bar.style.height = Math.max(x.p ? 3 : 0, (x.p / mx) * 60) + 'px';
        col.title = L('{n} pages', { n: nf(x.p) });
        col.append(el('b', '', x.p ? nf(x.p) : ''), bar, el('span', '', d.getDate() + '/' + (d.getMonth() + 1)));
        wk.append(col);
      });
      c.append(wk);
      c.append(el('p', 'sub', L('{n} pages a week on average', { n: nf(Math.round(total / WEEKS)) })));
      grid.append(c);
    } catch (e) {}
    return r;
  };
}
