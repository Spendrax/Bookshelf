/* ---------- your shelf ages like a real one: a book you finished long ago slowly fades, a little more each month for
   two years, and most on the top shelf of the Read bookcase (the one nearest the window, in the sun). A book you've
   read more than once gets creases on its spine. Only for your own room: your partner's is left as they see it. ---------- */
{
  const MONTH = 30 * 864e5;
  const age = () => {
    if (partnerCopy.on) return;
    const rows = [...document.querySelectorAll('#shelf .row')];
    rows.forEach((row, i) => {
      /* the top shelf gets the most sun */
      const sun = i === 0 ? 1 : 0.55;
      row.querySelectorAll('.spine').forEach((s) => {
        const b = books.find((x) => String(x.id) === s.dataset.id);
        if (!b) return;
        const t = Date.parse(b.finished || ''),
          f = t ? Math.min(1, Math.max(0, (Date.now() - t) / MONTH / 24)) * sun : 0;
        s.style.filter =
          f > 0.05
            ? `saturate(${(1 - 0.45 * f).toFixed(2)}) sepia(${(0.2 * f).toFixed(2)}) brightness(${(1 + 0.08 * f).toFixed(2)})`
            : '';
        const twice = (b.reads || []).reduce((n, r) => n + (r && r.finished ? 1 : 0), 0) >= 1;
        s.classList.toggle('creased', twice);
      });
    });
  };
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      age();
    } catch (e) {}
    return r;
  };
  try {
    age();
  } catch (e) {}
}
