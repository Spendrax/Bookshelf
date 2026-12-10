/* ---------- your animal as a reading buddy.
   It reads too: every minute you read in a session, it reads a page of its own little book (an hour or two
   long). When it finishes, it picks a book from your Want to read shelf for you. Kept in goals.petBook:
   { from: your total reading minutes when it started this book, need: minutes it takes, done: books finished }.
   Book costumes: reading certain books unlocks an outfit for it (in Customize › Animal › Outfit, with the others).
   The first time, you're asked if it should put it on; it never changes outfit by itself. ---------- */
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
      'House scarf',
      '<path d="M2 2.2L5.6 1.6L6.6 9.6L5.2 8.8L4.2 10L3 8.9z" fill="#7f0909"/><path d="M3.2 4.2l2.8-.4M3.6 6.6l2.8-.4" stroke="#e8b923" stroke-width="1.1"/><path d="M-7.2-1.8Q0 1.4 7.2-1.8L7.2 1.6Q0 4.8-7.2 1.6z" fill="#7f0909"/><path d="M-4.6-.6L-4.6 3M-1.2 .1L-1.2 3.5M2.2 0L2.2 3.4M5.4-.7L5.4 2.6" stroke="#e8b923" stroke-width="1.3"/>',
    ],
    [
      /hunger games|catching fire|mockingjay|songbirds and snakes|sunrise on the reaping/,
      'Mockingjay pin',
      '<circle cx="0" cy="3" r="3.6" fill="#c9a23c" stroke="#8a6d1c" stroke-width=".6"/><path d="M-2.4 3.4q1.6-2.6 4.6-1.6l1.2-1.2-.2 1.8q-1 2-3.6 2.2z" fill="#6b5413"/><circle cx="1.6" cy="2.4" r=".35" fill="#f4e3c1"/>',
    ],
    [
      /fourth wing|iron flame|onyx storm|empyrean/,
      'Flight goggles',
      '<path d="M-7.2-1.4Q0 1.6 7.2-1.4" stroke="#5a3a22" stroke-width="1.4" fill="none"/><circle cx="-3" cy="2.4" r="2.6" fill="#a8c8d8" stroke="#6b4a2c" stroke-width="1.2"/><circle cx="3" cy="2.4" r="2.6" fill="#a8c8d8" stroke="#6b4a2c" stroke-width="1.2"/><path d="M-.4 2.4h.8" stroke="#6b4a2c" stroke-width="1.2"/><path d="M-4 1.4l1-.8M2 1.4l1-.8" stroke="#fff" stroke-width=".6" opacity=".8"/>',
    ],
    [
      /percy jackson|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian|heroes of olympus|rick riordan/,
      'Camp necklace',
      '<path d="M-6.6-1.2Q0 4.6 6.6-1.2" stroke="#5a3a22" stroke-width=".8" fill="none"/><circle cx="-3.6" cy="1.6" r="1.2" fill="#e67e22"/><circle cx="-1.2" cy="2.6" r="1.2" fill="#2e86c1"/><circle cx="1.2" cy="2.6" r="1.2" fill="#27ae60"/><circle cx="3.6" cy="1.6" r="1.2" fill="#8e44ad"/>',
    ],
    [
      /red rising|golden son|morning star|iron gold|dark age|light bringer|pierce brown/,
      'Gold sigil',
      '<path d="M-6.8-1.4Q0 1.8 6.8-1.4" stroke="#8a6d1c" stroke-width=".7" fill="none"/><path d="M0 1.2l3.2 2.4-1 .8L0 2.9l-2.2 1.5-1-.8z" fill="#e2b93b" stroke="#8a6d1c" stroke-width=".5"/><path d="M0 4.2l2.4 1.8-.8.7L0 5.5l-1.6 1.2-.8-.7z" fill="#e2b93b" stroke="#8a6d1c" stroke-width=".5"/>',
    ],
  ];
  /* each costume joins the outfits: [id, name, drawing, hearts needed (none), the books that unlock it] */
  WEARS.push(...COSTUMES.map(([rx, name, svg]) => ['c-' + name.toLowerCase().replace(/\W+/g, '-'), name, svg, 0, rx]));
  const unlocked = () => (Array.isArray(goals.outfits) ? goals.outfits : []);
  /* what the Outfit list shows: the usual outfits, and the costumes you've unlocked */
  window.wearShown = (w) => !w[4] || unlocked().includes(w[0]);

  /* a book you're reading opens its costume: asked once whether to put it on */
  const checkNew = () => {
    if (partnerCopy.on || sid('pet') === 'none' || !PETBODY[sid('pet')]) return;
    for (const b of books) {
      if (st(b) !== 'reading') continue;
      const t = [b.title, b.series, b.author].join(' ').toLowerCase(),
        w = WEARS.find((x) => x[4] && x[4].test(t) && !unlocked().includes(x[0]));
      if (!w) continue;
      goals.outfits = unlocked().concat(w[0]);
      saveGoals();
      unlockQ = unlockQ.then(async () => {
        while (typeof askDone === 'function') await new Promise((r) => setTimeout(r, 800));
        try {
          sfx('unlock');
        } catch (e) {}
        const yes = await ask(
          '🎭 ' + L('A new outfit: {c}!', { c: L(w[1]) }),
          L('Put it on'),
          L('Not now'),
          () =>
            el(
              'p',
              'sub',
              L('Because you’re reading “{t}”. It’s with the other outfits in Customize › Animal.', { t: b.title }),
            ),
        );
        if (yes) {
          look._wear = w[0];
          czSaveLook();
          petAcc();
        }
      });
      return;
    }
  };
  const rn2 = render;
  render = function () {
    const r = rn2.apply(this, arguments);
    try {
      checkNew();
    } catch (e) {}
    return r;
  };
}
