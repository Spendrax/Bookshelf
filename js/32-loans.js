/* ---------- books you borrowed (library or a friend): who from, when it goes back, and a reminder 2 days before.
   Kept on the book as borFrom and borDue ('YYYY-MM-DD'). ---------- */
{
  const SEEN = 'bookshelf-dueseen';
  /* two fields under "Lent to" in the book form */
  const row = el('div', 'two');
  row.id = 'borrowL';
  const lab = (t, inp) => {
    const l = el('label', '', L(t));
    l.setAttribute('data-i18n', t);
    l.append(inp);
    return l;
  };
  const from = el('input'),
    due = el('input');
  from.id = 'borFrom';
  from.maxLength = 40;
  from.placeholder = L('Library, friend…');
  from.setAttribute('data-i18n-ph', 'Library, friend…');
  due.id = 'borDue';
  due.type = 'date';
  row.append(lab('Borrowed from', from), lab('Due back', due));
  $('lendL').after(row);

  const daysTo = (d) => Math.round((new Date(d + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5);
  const dueText = (b) => {
    const n = daysTo(b.borDue);
    return n < 0
      ? L('{n} days late', { n: -n })
      : n === 0
        ? L('due today')
        : n === 1
          ? L('due tomorrow')
          : L('due in {n} days', { n });
  };

  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    from.value = (b && b.borFrom) || '';
    due.value = (b && b.borDue) || '';
    /* on the book card: where it came from and when it goes back */
    const view = $('bview');
    if (b && b.borDue && view && !view.hidden && books.includes(b)) {
      const after = view.querySelector('.bxpage') || view.querySelector('.bvmeta');
      const n = daysTo(b.borDue);
      if (after)
        after.after(
          el(
            'p',
            'bvsmall bvdue' + (n <= 2 ? ' soon' : ''),
            '🏛 ' + (b.borFrom ? L('Borrowed from {w}', { w: b.borFrom }) + ' · ' : '') + dueText(b),
          ),
        );
    }
    return r;
  };

  /* saved with the rest of the form */
  const sb = saveBook;
  saveBook = function () {
    const f = from.value.trim().slice(0, 40),
      d = due.value || '';
    if (cur) Object.assign(cur, { borFrom: f, borDue: d });
    const n = books.length,
      r = sb.apply(this, arguments);
    /* a new book is the one just added */
    if (!cur && books.length > n) {
      Object.assign(books[books.length - 1], { borFrom: f, borDue: d });
      store();
    }
    return r;
  };

  /* 2 days before (and on the day): a note in the app, and on the phone if notifications are allowed */
  function checkDue() {
    let seen = {};
    try {
      seen = JSON.parse(localStorage.getItem(SEEN) || '{}') || {};
    } catch (e) {}
    const soon = books.reduce((a, b) => {
      if (!b.borDue || st(b) === 'dnf') return a;
      const n = daysTo(b.borDue),
        k = b.borDue + (n <= 0 ? '!' : '');
      if (n <= 2 && seen[b.id] !== k) {
        seen[b.id] = k;
        a.push(b);
      }
      return a;
    }, []);
    if (!soon.length) return;
    try {
      localStorage.setItem(SEEN, JSON.stringify(seen));
    } catch (e) {}
    const msg = soon.map((b) => b.title + ': ' + dueText(b)).join(' · ');
    toast('🏛 ' + msg);
    try {
      if ('Notification' in window && Notification.permission === 'granted')
        navigator.serviceWorker.ready.then((reg) =>
          reg.showNotification(L('A borrowed book goes back soon'), {
            body: msg,
            icon: 'icon-192.png',
            badge: 'badge-96.png',
            tag: 'due',
          }),
        );
    } catch (e) {}
  }
  window.checkDue = checkDue;
  setTimeout(checkDue, 4000);
  document.addEventListener('visibilitychange', () => document.hidden || setTimeout(checkDue, 1500));
}
