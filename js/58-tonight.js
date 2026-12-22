/* ---------- which one tonight? With two books or more on the go, the 🌙 button by "Currently reading" asks how many
   minutes you have and picks one, saying why:
   1. one you can finish in that time   2. one that's due back within a week
   3. 20 minutes or less: the one you read last, it's the easiest to slip back into
   4. more than that: the one that has waited the longest. "Another one" goes down the list. ---------- */
{
  const DAY = 864e5,
    USUAL = 40; /* pages an hour, when you haven't timed any reading yet */
  const going = () => books.filter((b) => st(b) === 'reading');
  const last = (b) =>
    sessions.reduce(
      (m, s) => (s.bookId === b.id ? Math.max(m, +s.start) : m),
      Date.parse(b.started || '') || 0,
    );
  /* this book's own pace once it has 20 timed minutes, or your usual one */
  const pace = (b) => {
    const m = sessions.reduce((n, s) => (s.bookId === b.id ? n + (+s.min || 0) : n), 0),
      own = m >= 20 && +b.page > 0 ? b.page / (m / 60) : 0;
    return own || readPace() || USUAL;
  };
  const rank = (min) =>
    going()
      .map((b) => {
        const can = Math.max(1, Math.round((pace(b) * min) / 60)),
          left = b.pages ? b.pages - (+b.page || 0) : 0,
          due = b.borDue ? (Date.parse(b.borDue) - Date.now()) / DAY : Infinity,
          t = last(b),
          days = t ? Math.floor((Date.now() - t) / DAY) : 0,
          to = (+b.page || 0) + can;
        const finish = left > 0 && left <= can;
        return {
          b,
          why: finish
            ? L('You can finish it: {n} pages left.', { n: left })
            : due < 7
              ? L('It’s due back on {d}.', { d: fmtDate(b.borDue) })
              : min <= 20
                ? L('You read it last, so it’s easy to slip back into.')
                : days > 0
                  ? L(days === 1 ? 'It has waited since yesterday.' : 'It has waited {n} days for you.', {
                      n: days,
                    })
                  : L('You have the time to get properly into it.'),
          reach:
            finish || b.format === 'audio' ? '' : L('Page {a} to about {b}.', { a: +b.page || 0, b: to }),
          s: finish ? 3e15 : due < 7 ? 2e15 - due : min <= 20 ? t : -t,
        };
      })
      .sort((x, y) => y.s - x.s);

  async function tonight() {
    let min = 0;
    const box = () => {
      const d = el('div', 'mins');
      [15, 30, 45, 60, 90].forEach((m) => {
        const b = el('button', 'fbtn', L('{m} min', { m }));
        b.type = 'button';
        b.onclick = () => ((min = m), $('askno').click());
        d.append(b);
      });
      return d;
    };
    $('askok').hidden = true;
    await ask('🌙 ' + L('How long do you have?'), '', L('Cancel'), box);
    $('askok').hidden = false;
    if (!min) return;
    const list = rank(min);
    for (let i = 0; list.length; i = (i + 1) % list.length) {
      const { b, why, reach } = list[i];
      let other = false;
      const go = await ask('📖 ' + b.title, L('Start reading'), L('Close'), () => {
        const d = el('div', 'tonight');
        if (b.cover) {
          const im = el('img');
          im.src = b.cover;
          im.alt = '';
          d.append(im);
        }
        d.append(el('p', '', why));
        if (reach) d.append(el('p', 'sub', reach));
        if (list.length > 1) {
          const o = el('button', 'fbtn', '↻ ' + L('Another one'));
          o.type = 'button';
          o.onclick = () => ((other = true), $('askno').click());
          d.append(o);
        }
        return d;
      });
      if (go) return startSession(b.id);
      if (!other) return;
    }
  }

  const btn = el('button', 'plus arr', '🌙');
  btn.type = 'button';
  btn.id = 'tonightbtn';
  btn.onclick = tonight;
  document.querySelector('#roomv .wallshelf .wbtns').prepend(btn);
  const show = () => {
    btn.hidden = going().length < 2 || !!active;
    btn.setAttribute('aria-label', L('Which one tonight?'));
  };
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    show();
    return r;
  };
  const dp = drawPill;
  drawPill = function () {
    const r = dp.apply(this, arguments);
    show();
    return r;
  };
  show();
}
