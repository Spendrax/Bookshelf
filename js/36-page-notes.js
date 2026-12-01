/* ---------- notes tied to a page, for your partner: you leave one at page 120 of a book, and they only see it once
   they reach page 120 in their copy (the same title). No spoilers. Your notes go out with your shared file;
   theirs come in with theirs. Kept here as [{ title, p, x, at }] under 'bookshelf-pnotes'. ---------- */
const PNK = 'bookshelf-pnotes';
const pnotesMine = () => (Array.isArray(jget(PNK, [])) ? jget(PNK, []) : []).slice(-200);
{
  const them = () => pName() || L('your partner');
  /* their notes for this book, split into the ones you've reached and the ones still ahead */
  function theirNotes(b) {
    const all = paired() && Array.isArray(partnerData.pnotes) ? partnerData.pnotes : [],
      at = st(b) === 'read' ? Infinity : +b.page || 0;
    return all.reduce(
      (o, n) => {
        if (n && typeof n.x === 'string' && +n.p > 0 && sameBook(n, b)) (+n.p <= at ? o.open : o.ahead).push(n);
        return o;
      },
      { open: [], ahead: [] },
    );
  }

  async function write(b) {
    const page = +b.page || 0,
      box = el('div', 'optbox'),
      pin = el('input'),
      ta = el('textarea');
    pin.type = 'number';
    pin.min = 1;
    pin.value = page || '';
    pin.placeholder = L('Page');
    pin.style.width = '100%';
    ta.maxLength = 500;
    ta.rows = 4;
    ta.placeholder = L('What do you want them to see there?');
    ta.style.width = '100%';
    box.append(pin, ta);
    if (
      !(await ask(
        '💬 ' + L('A note for {name}, shown when they reach this page', { name: them() }),
        L('Leave the note'),
        L('Cancel'),
        () => box,
      ))
    )
      return;
    const p = Math.round(+pin.value),
      x = ta.value.trim();
    if (!(p > 0) || !x) return;
    jset(PNK, pnotesMine().concat({ title: b.title, p, x: x.slice(0, 500), at: Date.now() }));
    markChange();
    toast('💬 ' + L('{name} will see it at page {p}.', { name: them(), p }));
  }

  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    const view = $('bview');
    if (!b || view.hidden || !books.includes(b) || !paired()) return r;
    try {
      const { open, ahead } = theirNotes(b);
      if (open.length || ahead.length) {
        const s = el('section', 'bxsec pnotes');
        s.append(el('h3', '', '💬 ' + L('Notes from {name}', { name: them() })));
        open
          .slice()
          .sort((a, c) => a.p - c.p)
          .forEach((n) => {
            const q = el('p', 'pnote');
            q.append(el('small', '', L('p. {p}', { p: n.p })), document.createTextNode(' ' + n.x.slice(0, 500)));
            s.append(q);
          });
        if (ahead.length)
          s.append(
            el(
              'p',
              'sub',
              '🔒 ' +
                L(ahead.length === 1 ? '1 more note further in the book' : '{n} more notes further in the book', {
                  n: ahead.length,
                }),
            ),
          );
        (view.querySelector('.bvbuddy') || view.querySelector('.bxpage') || view.querySelector('.bvmeta')).after(
          s,
        );
      }
      const acts = view.querySelector('.bvacts');
      if (acts && st(b) !== 'want') {
        const btn = el('button', 'qbtn', '💬 ' + L('Note for {name} at a page', { name: them() }));
        btn.type = 'button';
        btn.onclick = () => write(b);
        acts.append(btn);
      }
    } catch (e) {}
    return r;
  };

  /* a note you just reached: told once */
  const SEENK = 'bookshelf-pnotes-seen';
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      if (!paired() || !Array.isArray(partnerData.pnotes)) return r;
      const seen = jget(SEENK, []),
        key = (n) => String(n.title).toLowerCase() + '|' + n.p + '|' + (+n.at || 0),
        fresh = books.reduce(
          (a, b) =>
            st(b) === 'reading' || st(b) === 'read'
              ? a.concat(theirNotes(b).open.reduce((o, n) => (seen.includes(key(n)) ? o : o.concat(n)), []))
              : a,
          [],
        );
      if (fresh.length) {
        jset(SEENK, seen.concat(fresh.map(key)).slice(-400));
        const n = fresh[0];
        setTimeout(
          () =>
            toast(
              '💬 ' + L('{name} left you a note at page {p} of {t}. Open the book to read it.', { name: them(), p: n.p, t: n.title }),
            ),
          1200,
        );
      }
    } catch (e) {}
    return r;
  };
}
