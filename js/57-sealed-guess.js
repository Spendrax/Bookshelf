/* ---------- sealed guesses: while you read, write how you think the book will end. It's locked (even for you) until
   you finish; then the app opens it and asks if you were right. Kept on the book: b.guess = { x, p, at, r }, with
   r = 'yes', 'half' or 'no' once you've answered. Your partner's sealed guess for the same book travels with their
   shared file, and their app only shows yours after they've finished too. ---------- */
const guessesMine = () =>
  books.reduce(
    (o, b) => (b.guess ? o.concat({ title: b.title, x: b.guess.x, p: b.guess.p, r: b.guess.r || '' }) : o),
    [],
  );
{
  const RESULT = { yes: 'You were right', half: 'Half right', no: 'Not at all' };
  const them = () => pName() || L('your partner');
  const theirs = (b) =>
    paired() && Array.isArray(partnerData.guesses)
      ? partnerData.guesses.find((g) => g && typeof g.x === 'string' && sameBook(g, b))
      : null;
  const quote = (g) => el('blockquote', 'guess', g.x.slice(0, 600));

  async function seal(b) {
    const box = el('div', 'optbox'),
      ta = el('textarea');
    ta.maxLength = 600;
    ta.rows = 5;
    ta.placeholder = L('Who wins, who dies, who was lying all along…');
    ta.style.width = '100%';
    box.append(ta, el('p', 'sub', L('Once sealed, you can’t read or change it until you finish the book.')));
    if (paired())
      box.append(
        el('p', 'sub', L('{name} can read it too, but only after finishing the book.', { name: them() })),
      );
    const ok = await ask(
        '🔒 ' + L('How do you think “{t}” will end?', { t: b.title }),
        L('Seal it'),
        L('Cancel'),
        () => box,
      ),
      x = ta.value.trim();
    if (!ok || !x) return;
    b.guess = { x, p: +b.page || 0, at: Date.now() };
    store();
    toast('🔒 ' + L('Sealed. See you at the end!'));
    openModal(b);
  }

  /* the book is finished: open it */
  let asking = false;
  const reveal = () => {
    const b = books.find((x) => x.guess && !x.guess.r && st(x) === 'read');
    if (asking || !b || partnerCopy.on) return;
    asking = true;
    unlockQ = unlockQ.then(async () => {
      await new Promise((r) => setTimeout(r, 3000));
      while (document.querySelector('.ov.on') || view !== 'room')
        await new Promise((r) => setTimeout(r, 1000));
      let r = 'no';
      const right = await ask(
        '✉️ ' +
          (b.guess.p
            ? L('At page {p}, you sealed a guess about “{t}”:', { p: b.guess.p, t: b.title })
            : L('You sealed a guess about “{t}”:', { t: b.title })),
        L('I was right'),
        L(RESULT.no),
        () => {
          const d = el('div'),
            half = el('button', 'fbtn', L(RESULT.half));
          half.type = 'button';
          half.onclick = () => ((r = 'half'), $('askno').click());
          d.append(quote(b.guess), half);
          return d;
        },
      );
      /* the book can have been saved again meanwhile: write on the one that's on the shelf */
      const now = books.find((x) => x.id === b.id);
      if (now && now.guess) {
        now.guess.r = right ? 'yes' : r;
        store();
      }
      asking = false;
      reveal();
    });
  };
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    reveal();
    return r;
  };

  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    const v = $('bview');
    if (!b || !books.includes(b) || v.hidden) return r;
    const done = st(b) === 'read',
      t = theirs(b),
      s = el('section', 'bxsec guesses');
    if (b.guess && done && b.guess.r)
      s.append(el('p', 'sub', L('Your guess') + ' · ' + L(RESULT[b.guess.r])), quote(b.guess));
    else if (b.guess) s.append(el('p', 'sub', '🔒 ' + L('Your guess is sealed until you finish.')));
    if (t && done)
      s.append(
        el(
          'p',
          'sub',
          L('What {name} guessed', { name: them() }) +
            (t.r && RESULT[t.r]
              ? ' · ' + L({ yes: 'Right', half: 'Half right', no: 'Not at all' }[t.r])
              : ''),
        ),
        quote(t),
      );
    else if (t)
      s.append(
        el(
          'p',
          'sub',
          '🔒 ' + L('{name} sealed a guess. You can read it when you finish.', { name: them() }),
        ),
      );
    const acts = v.querySelector('.bvacts');
    if (s.children.length) acts ? acts.before(s) : v.append(s);
    if (acts && st(b) === 'reading' && !b.guess) {
      const btn = el('button', 'qbtn', '🔒 ' + L('Seal a guess'));
      btn.type = 'button';
      btn.id = 'guessbtn';
      btn.onclick = () => seal(b);
      acts.append(btn);
    }
    return r;
  };
}
