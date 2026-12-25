/* ---------- the first weeks: someone new sees a short tour with only the basics, then one tip a day at most, each at the
   moment it's useful (the one about timing waits until a book is being read, and so on). People who already used the
   app before this never see them. The tips are plain banners: they never cover the room. ---------- */
{
  const K = 'bookshelf-tips';
  const load = () => {
    try {
      return JSON.parse(localStorage.getItem(K) || 'null');
    } catch (e) {
      return null;
    }
  };
  const save = (t) => {
    try {
      localStorage.setItem(K, JSON.stringify(t));
    } catch (e) {}
  };

  /* new here: the first tour just closed, and no book yet */
  const tc = tourClose;
  tourClose = function () {
    let first = false;
    try {
      first = !localStorage.getItem('bookshelf-tour');
    } catch (e) {}
    if (first && !books.length) save({ start: today(), last: today(), seen: [] });
    return tc.apply(this, arguments);
  };
  $('tourskip').onclick = () => tourClose();

  const n = (z) => books.filter((b) => st(b) === z).length;
  const step = (i) => TOUR[i][0] + ' ' + L(TOUR[i][1]) + '. ' + L(TOUR[i][2]);
  /* [id, from which day, is it useful now?, the words, where "Show me" goes (js/61)] */
  const TIPS = [
    ['time', 0, () => n('reading') > 0, () => step(6), 'start'],
    ['yours', 1, () => books.length > 0, () => step(7), 'theme'],
    ['happy', 2, () => sid('pet') !== 'none', () => step(5), 'bowls'],
    [
      'cast',
      3,
      () => books.some((b) => st(b) === 'reading' && +b.page > 20),
      () => L('👥 Who’s who: your own list of characters for each series, one tap away while you read.'),
      'cast',
    ],
    [
      'tonight',
      3,
      () => n('reading') > 1,
      () =>
        L('🌙 Which one tonight? Say how long you have, and the app picks one of the books you’re reading.'),
      'tonight',
    ],
    [
      'find',
      4,
      () => books.length > 2,
      () =>
        L(
          '🔎 The search box finds more than books: type “lamp”, “backup” or “language” and it takes you there.',
        ),
      '',
    ],
    [
      'guess',
      6,
      () => n('reading') > 0,
      () => L('🔒 Sealed guesses: write how a book will end. It opens when you finish.'),
      'guess',
    ],
    [
      'pair',
      8,
      () => !paired() && books.length > 2,
      () => L('💞 Pair with someone you love: your rooms join, and your animals visit each other.'),
      'pair',
    ],
    [
      'passport',
      11,
      () => n('read') > 2,
      () => L('🛂 Book passport: a QR card for a paper book you lend, so you see who has it now.'),
      'passport',
    ],
  ];

  const bar = el('div', 'banner'),
    msg = el('span'),
    show = el('button', 'fbtn pri2'),
    ok = el('button', 'fbtn');
  bar.id = 'tipbanner';
  bar.hidden = true;
  show.type = ok.type = 'button';
  bar.append(msg, show, ok);
  $('wrbanner').after(bar);

  function tip() {
    const t = load();
    if (!t || !booksReady || !bar.hidden || view !== 'room' || document.hidden) return false;
    if (document.querySelector('.ov.on, .banner:not([hidden])') || active) return false;
    const day = Math.round((new Date(today()) - new Date(t.start)) / 864e5);
    /* one a day; the very first may come the same day, once a book is being read */
    if (t.last === today() && !(day === 0 && !t.seen.length)) return false;
    const next = TIPS.find(([id, from, when]) => !t.seen.includes(id) && day >= from && when());
    if (!next) return false;
    const [id, , , text, go] = next;
    t.seen.push(id);
    t.last = today();
    /* that was the last one */
    if (t.seen.length === TIPS.length) localStorage.removeItem(K);
    else save(t);
    msg.textContent = text();
    show.textContent = L('Show me');
    show.hidden = !go;
    show.onclick = () => {
      bar.hidden = true;
      appGo(go);
    };
    ok.textContent = L('Got it');
    ok.onclick = () => (bar.hidden = true);
    bar.hidden = false;
    return true;
  }
  setInterval(tip, 20000);
  window.nextTip = tip; /* for the tests */
}
