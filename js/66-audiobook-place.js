/* ---------- where you are in the audiobook: you listen in Audible, Libby or anywhere else, say how far you are (a
   percentage, the time left or the time listened), and the book moves to about that page. So you can go on in the paper
   book, and the other way round: it also says where your page is in the audiobook.
   Kept on the book: b.alen, the audiobook's length in minutes (asked once). The page is an estimate: a narrator
   doesn't read every page at the same speed, and there's an intro and credits. ---------- */
{
  const MODES = [
    ['pct', 'Percent'],
    ['left', 'Time left'],
    ['done', 'Time listened'],
  ];
  const KEY = 'bookshelf-audio-mode';
  const hm = (min) => L('{h} h {m} min', { h: Math.floor(min / 60), m: Math.round(min % 60) });

  /* how far (0 to 1) -> the page, and back */
  /* only the very end is the last page: a few minutes left must not mark the book as finished */
  const pageAt = (b, f) => (f >= 1 ? b.pages : Math.max(0, Math.min(b.pages - 1, Math.round(f * b.pages))));
  const partOf = (b) => (b.pages && b.page ? Math.min(1, b.page / b.pages) : 0);

  /* moves the book there */
  function goTo(b, page) {
    b.page = page;
    logPage(b, page);
    store();
    render();
    if (autoFinish(b)) return closeModal();
    openModal(b);
    toast(L('About page {p}. In the paper book, start looking a page or two before.', { p: page }));
  }

  const num = (max, label, value) => {
    const i = el('input');
    i.type = 'number';
    i.min = 0;
    i.max = max;
    i.inputMode = 'numeric';
    i.setAttribute('aria-label', label);
    if (value !== undefined) i.value = value;
    i.addEventListener('focus', () => setTimeout(() => i.select(), 0));
    return i;
  };
  /* two boxes, hours and minutes */
  const time = (label, min) => {
    const h = num(200, label + ', ' + L('hours'), min ? Math.floor(min / 60) : ''),
      m = num(59, label + ', ' + L('minutes'), min ? Math.round(min % 60) : ''),
      row = el('div', 'aprow');
    row.append(el('span', 'aplab', label), h, el('span', '', 'h'), m, el('span', '', 'min'));
    return { row, get: () => (+h.value || 0) * 60 + (+m.value || 0) };
  };

  async function askPlace(b) {
    let mode = 'pct';
    try {
      mode = localStorage.getItem(KEY) || mode;
    } catch (e) {}
    const box = el('div', 'optbox apbox'),
      tabs = el('div', 'rowbtns'),
      out = el('p', 'apout'),
      pctRow = el('div', 'aprow'),
      pct = num(100, L('Percent')),
      left = time(L('Time left')),
      done = time(L('Time listened')),
      len = time(L('Length of the audiobook'), b.alen),
      pagesRow = el('div', 'aprow'),
      pages = num(20000, L('Total pages'), b.pages || '');
    pctRow.append(el('span', 'aplab', L('Percent')), pct, el('span', '', '%'));
    pagesRow.append(el('span', 'aplab', L('Total pages')), pages);
    pagesRow.hidden = !!b.pages;

    /* how far, from what's filled in; null while something is missing or impossible */
    const part = () => {
      if (mode === 'pct')
        return pct.value !== '' && +pct.value >= 0 && +pct.value <= 100 ? pct.value / 100 : null;
      const all = len.get(),
        t = (mode === 'left' ? left : done).get();
      if (!all || t > all || (!t && mode === 'done')) return null;
      return mode === 'left' ? 1 - t / all : t / all;
    };
    const total = () => b.pages || Math.round(+pages.value) || 0;
    const draw = () => {
      tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.m === mode));
      pctRow.hidden = mode !== 'pct';
      left.row.hidden = mode !== 'left';
      done.row.hidden = mode !== 'done';
      len.row.hidden = mode === 'pct';
      const f = part();
      out.textContent =
        f === null || !total()
          ? ''
          : L('About page {p} of {n}', { p: pageAt({ pages: total() }, f), n: total() }) +
            ' · ' +
            Math.round(f * 100) +
            '%';
    };
    MODES.forEach(([m, name]) => {
      const t = el('button', 'qbtn', L(name));
      t.type = 'button';
      t.dataset.m = m;
      t.onclick = () => {
        mode = m;
        draw();
      };
      tabs.append(t);
    });
    box.oninput = draw;
    /* the other way round: from your page to the audiobook */
    if (b.alen && partOf(b))
      box.append(
        el(
          'p',
          'sub',
          L('You’re on page {p}: that’s about {t} into the audiobook.', {
            p: b.page,
            t: hm(partOf(b) * b.alen),
          }),
        ),
      );
    box.append(tabs, pctRow, left.row, done.row, len.row, pagesRow, out);
    draw();

    const ok = await ask('🎧 ' + L('How far are you in the audiobook?'), L('Save'), L('Cancel'), () => box);
    if (!ok) return;
    const f = part();
    if (f === null || !total()) return toast(L('That didn’t add up. Check the numbers and try again.'));
    try {
      localStorage.setItem(KEY, mode);
    } catch (e) {}
    b.pages = total();
    if (mode !== 'pct') b.alen = len.get();
    goTo(b, pageAt(b, f));
  }

  /* the button, under the page you're on */
  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments),
      at = $('bview').querySelector('.bxpage');
    if (!at || $('bview').hidden || !books.includes(b) || st(b) !== 'reading') return r;
    const btn = el('button', 'qbtn apbtn', '🎧 ' + L('From the audiobook'));
    btn.type = 'button';
    btn.onclick = () => askPlace(b);
    at.after(btn);
    return r;
  };
}
