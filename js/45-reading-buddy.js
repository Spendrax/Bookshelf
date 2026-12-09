/* ---------- your animal as a reading buddy.
   It reads too: every minute you read in a session, it reads a page of its own little book (an hour or two
   long). When it finishes, it picks a book from your Want to read shelf for you. Kept in goals.petBook:
   { from: your total reading minutes when it started this book, need: minutes it takes, done: books finished }.
   Book costumes: while you're reading certain books, it dresses for them (it takes off its own outfit
   meanwhile, and puts it back after). ---------- */
{
  const petName = () => (look.petName || '').trim() || L('your animal');
  /* a sentence that starts with the name ("your animal finished…") gets its capital letter */
  const Ln = (k, o) => {
    const t = L(k, o);
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const totalMin = () => sessions.reduce((s, x) => s + (+x.min || 0), 0);
  const pb = () => {
    if (!goals.petBook || typeof goals.petBook !== 'object') {
      goals.petBook = { from: totalMin(), need: 60 + Math.round(Math.random() * 60), done: 0 };
      if (!partnerCopy.on) saveGoals();
    }
    return goals.petBook;
  };
  /* checked after each reading session (the session list grows) */
  const check = () => {
    if (partnerCopy.on || sid('pet') === 'none') return;
    const b = pb(),
      read = totalMin() - b.from;
    if (read < b.need) return;
    b.done = (+b.done || 0) + 1;
    b.from = totalMin();
    b.need = 60 + Math.round(Math.random() * 60);
    saveGoals();
    const want = books.filter((x) => st(x) === 'want'),
      pick = want[Math.floor(Math.random() * want.length)];
    unlockPop(
      '📖 ' + Ln('{name} finished its book!', { name: petName() }),
      pick
        ? [
            [
              pick.title,
              Ln('{name} thinks you’d love this one next. It’s on your Want to read shelf.', {
                name: petName(),
              }),
            ],
          ]
        : [
            [
              '',
              L('Add books to Want to read, and next time {name} will pick one for you.', {
                name: petName(),
              }),
            ],
          ],
    );
  };
  let seenN = sessions.length;
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    if (sessions.length !== seenN) {
      seenN = sessions.length;
      setTimeout(() => {
        try {
          check();
        } catch (e) {}
      }, 1500);
    }
    return r;
  };
  /* on the streak card: how far along it is */
  const sc = streakCard;
  streakCard = function () {
    const c = sc.apply(this, arguments);
    if (partnerCopy.on || sid('pet') === 'none') return c;
    const b = pb(),
      pct = Math.max(0, Math.min(99, Math.floor(((totalMin() - b.from) / b.need) * 100)));
    c.append(
      el(
        'p',
        'sub mine',
        '📖 ' +
          Ln('{name} reads with you: {p}% of its book', { name: petName(), p: pct }) +
          (b.done ? ' · ' + L('{n} finished', { n: b.done }) : ''),
      ),
    );
    return c;
  };

  /* ---------- book costumes: drawn at the neck, like the outfits ---------- */
  const COSTUMES = [
    [
      /harry potter/,
      'house scarf',
      '<path d="M2 2.2L5.6 1.6L6.6 9.6L5.2 8.8L4.2 10L3 8.9z" fill="#7f0909"/><path d="M3.2 4.2l2.8-.4M3.6 6.6l2.8-.4" stroke="#e8b923" stroke-width="1.1"/><path d="M-7.2-1.8Q0 1.4 7.2-1.8L7.2 1.6Q0 4.8-7.2 1.6z" fill="#7f0909"/><path d="M-4.6-.6L-4.6 3M-1.2 .1L-1.2 3.5M2.2 0L2.2 3.4M5.4-.7L5.4 2.6" stroke="#e8b923" stroke-width="1.3"/>',
    ],
    [
      /hunger games|catching fire|mockingjay|songbirds and snakes|sunrise on the reaping/,
      'mockingjay pin',
      '<circle cx="0" cy="3" r="3.6" fill="#c9a23c" stroke="#8a6d1c" stroke-width=".6"/><path d="M-2.4 3.4q1.6-2.6 4.6-1.6l1.2-1.2-.2 1.8q-1 2-3.6 2.2z" fill="#6b5413"/><circle cx="1.6" cy="2.4" r=".35" fill="#f4e3c1"/>',
    ],
    [
      /fourth wing|iron flame|onyx storm|empyrean/,
      'flight goggles',
      '<path d="M-7.2-1.4Q0 1.6 7.2-1.4" stroke="#5a3a22" stroke-width="1.4" fill="none"/><circle cx="-3" cy="2.4" r="2.6" fill="#a8c8d8" stroke="#6b4a2c" stroke-width="1.2"/><circle cx="3" cy="2.4" r="2.6" fill="#a8c8d8" stroke="#6b4a2c" stroke-width="1.2"/><path d="M-.4 2.4h.8" stroke="#6b4a2c" stroke-width="1.2"/><path d="M-4 1.4l1-.8M2 1.4l1-.8" stroke="#fff" stroke-width=".6" opacity=".8"/>',
    ],
    [
      /percy jackson|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian|heroes of olympus|rick riordan/,
      'camp necklace',
      '<path d="M-6.6-1.2Q0 4.6 6.6-1.2" stroke="#5a3a22" stroke-width=".8" fill="none"/><circle cx="-3.6" cy="1.6" r="1.2" fill="#e67e22"/><circle cx="-1.2" cy="2.6" r="1.2" fill="#2e86c1"/><circle cx="1.2" cy="2.6" r="1.2" fill="#27ae60"/><circle cx="3.6" cy="1.6" r="1.2" fill="#8e44ad"/>',
    ],
    [
      /red rising|golden son|morning star|iron gold|dark age|light bringer|pierce brown/,
      'gold sigil',
      '<path d="M-6.8-1.4Q0 1.8 6.8-1.4" stroke="#8a6d1c" stroke-width=".7" fill="none"/><path d="M0 1.2l3.2 2.4-1 .8L0 2.9l-2.2 1.5-1-.8z" fill="#e2b93b" stroke="#8a6d1c" stroke-width=".5"/><path d="M0 4.2l2.4 1.8-.8.7L0 5.5l-1.6 1.2-.8-.7z" fill="#e2b93b" stroke="#8a6d1c" stroke-width=".5"/>',
    ],
  ];
  const costume = () => {
    for (const b of books) {
      if (st(b) !== 'reading') continue;
      const t = [b.title, b.series, b.author].join(' ').toLowerCase(),
        c = COSTUMES.find((x) => x[0].test(t));
      if (c) return [c, b];
    }
    return null;
  };
  const SEEN = 'bookshelf-costumes';
  /* they can be turned off: Customize › Animal › Book costumes */
  OPTS.push({
    k: 'costume',
    l: 'Book costumes',
    i: [
      ['on', 'On', {}],
      ['off', 'Off', {}],
    ],
  });
  CZ_TABS.find((t) => t[0] === 'pet')[2].splice(CZ_TABS.find((t) => t[0] === 'pet')[2].indexOf('_wear') + 1, 0, 'costume');
  const pa = petAcc;
  petAcc = function () {
    const r = pa.apply(this, arguments);
    try {
      const found = sid('costume') === 'on' && costume(),
        c = document.querySelector('#catw .cat'),
        h = PETBODY[sid('pet')];
      if (!found || !c || !h) return r;
      const [cos, book] = found;
      c.querySelectorAll('.wear').forEach((e) => e.remove());
      (c.querySelector('.pose') || c).insertAdjacentHTML(
        'beforeend',
        `<g class="wear costume" style="transform-box:view-box;transform-origin:0 0" transform="translate(${h[0]} ${h[1]}) rotate(${h[3]}) scale(${h[2]})">${cos[2]}</g>`,
      );
      /* the first time for a book: a word about it */
      let seen = [];
      try {
        seen = JSON.parse(localStorage.getItem(SEEN) || '[]');
      } catch (e) {}
      if (!seen.includes(book.id)) {
        localStorage.setItem(SEEN, JSON.stringify(seen.concat(book.id).slice(-50)));
        setTimeout(
          () =>
            toast(
              '🎭 ' +
                Ln('{name} dressed up for “{t}”: a {c}!', { name: petName(), t: book.title, c: L(cos[1]) }),
            ),
          1500,
        );
      }
    } catch (e) {}
    return r;
  };
  /* a book started or finished changes the outfit */
  let lastKey = '';
  const rn2 = render;
  render = function () {
    const r = rn2.apply(this, arguments);
    const f = costume(),
      key = f ? f[1].id : '';
    if (key !== lastKey) {
      lastKey = key;
      try {
        petAcc();
      } catch (e) {}
    }
    return r;
  };
}
