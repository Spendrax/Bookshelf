/* ---------- the room grows with your reading, and a Hall of fame shelf for your favourites.
   · 100 books read: a rolling ladder leans on the Read bookcase
   · 250 books read: an armchair with a little side table and a cup on the floor
   · 500 books read: the Read bookcase gets a gold trim
   (your shelves already grow by themselves as books arrive, so these are the extras)
   · Hall of fame: up to 5 books you mark in their book card (b.fame), on a floating shelf with brass name plates,
     under "Currently reading". Hidden while it's empty. ---------- */
{
  const STEPS = [
    [100, 'ladder', 'A rolling ladder for your bookcase'],
    [250, 'chair', 'An armchair for your reading nook'],
    [500, 'gold', 'A gold trim on your bookcase'],
  ];
  const SEEN = 'bookshelf-grown';
  const cs = document.querySelector('.scene>.case:not(.small)'),
    floor = document.querySelector('#roomv > .floor');
  const ladder = el('i', 'ladder'),
    chair = el('i', 'armchair');
  ladder.setAttribute('aria-hidden', 'true');
  chair.setAttribute('aria-hidden', 'true');
  ladder.innerHTML =
    '<svg viewBox="0 0 40 220" preserveAspectRatio="none"><g stroke="#7a5230" stroke-width="5" stroke-linecap="round"><path d="M6 4L14 214M30 4L38 214"/></g><g stroke="#93673d" stroke-width="4"><path d="M8 30h24M10 62h24M11 94h25M13 126h25M14 158h25M16 190h25"/></g><circle cx="14" cy="214" r="4" fill="#2b2b2b"/><circle cx="38" cy="214" r="4" fill="#2b2b2b"/><path d="M4 4h30" stroke="#b5a27a" stroke-width="3"/></svg>';
  chair.innerHTML =
    '<svg viewBox="0 0 120 80"><rect x="98" y="38" width="18" height="4" rx="2" fill="#7a5230"/><path d="M101 42v34M113 42v34" stroke="#7a5230" stroke-width="3"/><path d="M103 31h10l-1 7h-8z" fill="#efe3cf"/><path d="M106 28q-1-3 1-5M110 28q-1-3 1-5" stroke="#efe3cf" stroke-width="1" fill="none" opacity=".7"/><path d="M14 14q0-12 14-12h34q14 0 14 12v34H14z" fill="#8c3b3b"/><rect x="4" y="34" width="22" height="32" rx="10" fill="#9e4545"/><rect x="64" y="34" width="22" height="32" rx="10" fill="#9e4545"/><rect x="20" y="44" width="50" height="20" rx="6" fill="#b25252"/><path d="M10 66v10M80 66v10" stroke="#4a2c17" stroke-width="5" stroke-linecap="round"/><path d="M24 12q21-6 42 0" stroke="#7a2e2e" stroke-width="2" fill="none"/></svg>';
  cs.append(ladder);
  floor.append(chair);

  const update = () => {
    if (!booksReady) return;
    const n = allReads().length;
    document.body.classList.toggle('grown-ladder', n >= 100);
    document.body.classList.toggle('grown-chair', n >= 250);
    document.body.classList.toggle('grown-gold', n >= 500);
    /* a new piece: told once, with why */
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(SEEN) || '[]');
    } catch (e) {}
    const fresh = STEPS.reduce((o, s) => (n >= s[0] && !seen.includes(s[1]) ? o.concat([s]) : o), []);
    if (!fresh.length) return;
    try {
      localStorage.setItem(SEEN, JSON.stringify(seen.concat(fresh.map((s) => s[1]))));
    } catch (e) {}
    unlockPop(
      '🏠 ' + L('Your room grew!'),
      fresh.map((s) => [L(s[2]), L('You have read {n} books.', { n: s[0] })]),
    );
  };

  /* ---------- Hall of fame ---------- */
  const MAX = 5;
  const sec = el('section', 'fame');
  sec.setAttribute('aria-label', L('Hall of fame'));
  const lab = el('div', 'wlabel');
  lab.append(el('span', '', '🏆 ' + L('Hall of fame')));
  const row = el('div', 'famerow');
  sec.append(lab, row);
  document.querySelector('.wallshelf').after(sec);
  const drawFame = () => {
    const list = books.reduce((o, b) => (b.fame ? o.concat(b) : o), []).slice(0, MAX);
    sec.hidden = !list.length;
    lab.firstChild.textContent = '🏆 ' + L('Hall of fame');
    row.replaceChildren(
      ...list.map((b) => {
        const slot = el('div', 'fameslot'),
          c = makeCover(b);
        c.classList.add('famecov');
        c.onclick = () => openModal(b, c);
        slot.append(c, el('span', 'plate', b.title));
        return slot;
      }),
    );
  };

  /* in a book you've read: put it in (or take it out of) the Hall of fame */
  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    const view = $('bview');
    if (!b || view.hidden || !books.includes(b) || st(b) !== 'read') return r;
    const acts = view.querySelector('.bvacts');
    if (!acts) return r;
    const btn = el(
      'button',
      'qbtn',
      b.fame ? '🏆 ' + L('Take out of the Hall of fame') : '🏆 ' + L('Put in the Hall of fame'),
    );
    btn.type = 'button';
    btn.onclick = () => {
      if (!b.fame && books.reduce((c, x) => c + (x.fame ? 1 : 0), 0) >= MAX)
        return toast(L('The Hall of fame holds {n} books. Take one out first.', { n: MAX }));
      b.fame = b.fame ? 0 : 1;
      store();
      drawFame();
      btn.textContent = b.fame
        ? '🏆 ' + L('Take out of the Hall of fame')
        : '🏆 ' + L('Put in the Hall of fame');
      toast(b.fame ? '🏆 ' + L('In the Hall of fame.') : L('Taken out of the Hall of fame.'));
      try {
        sfx(b.fame ? 'unlock' : 'pop');
      } catch (e) {}
    };
    acts.append(btn);
    return r;
  };

  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      update();
      drawFame();
    } catch (e) {}
    return r;
  };
  try {
    update();
    drawFame();
  } catch (e) {}
}
