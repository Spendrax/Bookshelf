/* ---------- find anything: the search box at the top also finds things in the app itself. Type "lamp", "backup" or
   "language" and it takes you there: a choice in Customize, a card on the Goals or Stats wall, an object in the room,
   or a button on a book's page. Secret animals and colours you haven't found yet are never listed.
   window.appGo(id) opens one of them from elsewhere (the first weeks' tips, js/63). ---------- */
{
  const plain = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  /* labels carry an emoji in front and sometimes a value: only the words are shown and searched */
  const words = (s) => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();

  /* ---- going there ---- */
  const shut = () => document.querySelectorAll('.ov.on').forEach((o) => o.classList.remove('on'));
  const glow = (e) => {
    if (!e) return;
    e.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    e.classList.remove('czpulse');
    void e.offsetWidth;
    e.classList.add('czpulse');
    setTimeout(() => e.classList.remove('czpulse'), 900);
  };
  const toWall = (wall, then) => {
    shut();
    if (view === wall) return then();
    turnTo(WALLS[wall]);
    setTimeout(then, reduce ? 50 : 950);
  };
  const toOption = (tab, k, label) =>
    toWall('room', () => {
      czTab = tab;
      $('set').click();
      setTimeout(() => {
        const box = $('lov'),
          at =
            box.querySelector(`[data-k="${k}"]`) ||
            [...box.querySelectorAll('label, .czg b, .wxlab')].find((e) => e.textContent.includes(label));
        glow(at);
      }, 250);
    });
  /* a button on a book's page: opens the book you're reading, or the last one you added */
  const toBook = (sel) => {
    const b = books.find((x) => st(x) === 'reading') || books[books.length - 1];
    if (!b) return toast(L('Add a book first.'));
    toWall('room', () => {
      openModal(b);
      setTimeout(() => {
        const at = () => [...document.querySelectorAll(sel)].find((e) => e.getClientRects().length);
        /* some are in the book's form, behind Edit */
        if (!at() && $('editbtn')) $('editbtn').click();
        setTimeout(() => glow(at()), 150);
      }, 350);
    });
  };
  const press = (id) => () => toWall('room', () => $(id).click());

  /* ---- things that aren't choices in Customize: [id, name, other words for it, how to get there] ---- */
  const PLACES = [
    ['add', '+ Add a book', 'new scan barcode isbn', press('addBtn')],
    ['tonight', 'Which one tonight?', 'choose pick next', () => toWall('room', () => glow($('tonightbtn')))],
    ['next', 'Pick my next book', 'choose random dice', press('pickbtn')],
    ['lamp', 'Lamp', 'light night dark', () => toWall('room', () => glow($('lamp')))],
    [
      'bowls',
      'Food and water bowls',
      'feed animal eat drink',
      () => toWall(wallOf($('bowls')), () => glow($('bowls'))),
    ],
    ['bed', 'Bed', 'sleep basket move furniture', () => toOption('furn', '_furn', '')],
    ['shelves', '📚 My shelves', 'new shelf bookcase', () => shOpen()],
    ['ebooks', '📚 E-book files', 'epub pdf read', () => ebListOpen()],
    ['copies', '🛟 Daily safety copies', 'backup restore lost', () => safeOpen()],
    ['drive', 'Google Drive backup', 'backup cloud save new phone', () => driveMenu()],
    ['export', 'Export', 'backup save file', press('exp')],
    ['import', 'Import', 'goodreads restore file', press('imp')],
    ['share', 'Share my shelf', 'link friend', () => shareMenu()],
    ['friends', 'Friends’ shelves', 'friend', () => friendsOpen()],
    ['pair', 'Pair with someone', 'soulmate partner couple', () => pairMenu()],
    ['kindle', '📥 Import Kindle highlights', 'quotes', () => $('kcin').click()],
    ['picture', '🖼 Picture of my shelf', 'photo share', () => $('shelfpic').click()],
    ['news', 'What’s new', 'update version', () => newsOpen()],
    ['feedback', '💬 Feedback & support', 'bug help problem contact', () => fbOpen()],
    ['about', 'ℹ About & privacy', 'help tutorial tour', () => $('aboutbtn').click()],
    ['year', 'Your year in books', 'recap review wrapped', () => $('yrbtn').onclick()],
    ['start', 'Start reading', 'timer session time', () => toBook('.qstart, #ov .qbtn')],
    ['quote', 'Add a quote', 'line sentence', () => toBook('#ov .qbtn')],
    ['cast', 'Who’s who', 'characters names', () => toBook('#castbtn')],
    ['guess', 'Seal a guess', 'ending prediction', () => toBook('#guessbtn')],
    ['passport', 'Book passport', 'lend qr card', () => toBook('#ppbtn')],
    ['lend', 'Lent to', 'borrow friend', () => toBook('#lendL')],
  ];
  /* other words for the choices in Customize */
  const ALSO = {
    _backup: 'save copy',
    _remind: 'notification bell',
    _text: 'font big letters',
    sound: 'music noise volume mute',
    buzz: 'vibration',
    nightroom: 'dark light',
    _wx: 'city temperature',
    _friend: 'pet friend',
    pet: 'pet companion',
    coat: 'fur color',
    theme: 'colors dark',
    calm: 'battery slow lag snow',
    quiet: 'hide simple empty',
  };
  const OWN = {
    _name: 'Animal’s name',
    _acc: 'Accessory',
    _wear: 'Outfit',
    _friend: 'Second animal',
    _deco: 'Decorations',
    _wx: 'Weather location',
    _lang: 'Language',
    _text: 'Text size',
    _backup: 'Backup reminder',
    _remind: 'Daily reading reminder',
  };

  /* ---- everything that can be found right now ---- */
  const all = () => {
    const out = PLACES.map(([id, name, more, go]) => ({
      id,
      t: words(L(name)),
      more: [name, more, L(more)],
      go,
    }));
    CZ_TABS.forEach(([tab, tabName, keys]) =>
      keys.forEach((k) => {
        const o = OPTS.find((x) => x.k === k),
          name = o ? o.l : OWN[k];
        if (!name) return;
        const t = L(name),
          items = o
            ? o.i.reduce((l, it) => {
                const hidden =
                  (k === 'pet' && !petOk(it[0])) ||
                  (k === 'coat' && typeof coatOk === 'function' && !coatOk(it[0]));
                return hidden ? l : l.concat(L(it[1]));
              }, [])
            : [];
        out.push({
          id: k,
          t,
          at: L('Customize') + ' › ' + L(tabName),
          items,
          more: [name, ALSO[k], ALSO[k] && L(ALSO[k])],
          go: () => toOption(tab, k, t),
        });
      }),
    );
    [
      [GV, 'goals', 'Goals & quotes'],
      [SV, 'stats', 'Reading stats'],
    ].forEach(([w, wall, name]) =>
      w.querySelectorAll('.card h2, .card h3').forEach((h) => {
        const t = words(h.textContent);
        if (t)
          out.push({
            id: wall + ':' + t,
            t,
            at: L(name),
            more: [],
            go: () =>
              toWall(wall, () =>
                glow([...w.querySelectorAll('.card')].find((c) => plain(c.textContent).includes(plain(t)))),
              ),
          });
      }),
    );
    return out;
  };

  /* the closest first: the name starts with it, a word of the name does, one of its choices does, another word for it */
  const find = (q) => {
    q = plain(q).trim();
    if (q.length < 2) return [];
    const starts = (s) =>
      (' ' + plain(s)).split(/[^\p{L}\p{N}]+/u).some((w) => w.startsWith(q)) ||
      (q.includes(' ') && plain(s).includes(q));
    return all()
      .reduce((out, e) => {
        const item = (e.items || []).find(starts),
          rank = plain(e.t).startsWith(q)
            ? 0
            : starts(e.t)
              ? 1
              : item
                ? 2
                : e.more.some((m) => m && starts(m))
                  ? 3
                  : -1;
        return rank < 0 ? out : out.concat({ ...e, rank, item: rank === 2 ? item : '' });
      }, [])
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 5);
  };

  const list = $('findlist');
  const clear = () => {
    $('q').value = '';
    $('q').blur();
    drawTagBar();
    applyFilter();
  };
  const af = applyFilter;
  applyFilter = function () {
    const r = af.apply(this, arguments),
      hits = find($('q').value);
    list.replaceChildren(
      ...hits.map((e) => {
        const b = el('button', 'findhit');
        b.type = 'button';
        b.append(el('b', '', e.t + (e.item ? ': ' + e.item : '')), el('small', '', e.at || L('In the app')));
        b.onclick = () => {
          clear();
          e.go();
        };
        return b;
      }),
    );
    /* "No books match" would sound like nothing was found at all */
    if (hits.length && !document.querySelector('#roomv .bk.hit')) $('matchinfo').textContent = '';
    return r;
  };

  window.appGo = (id) => {
    const e = all().find((x) => x.id === id);
    if (e) e.go();
  };

  /* Customize has a magnifying glass that brings you to the box */
  const b = el('button', 'fbtn findbtn', '🔎');
  b.type = 'button';
  b.onclick = () =>
    toWall('room', () => {
      RV.scrollTo({ top: 0 });
      $('q').focus();
    });
  const label = () => b.setAttribute('aria-label', L('Search books or the app'));
  label();
  const bp = buildPanel;
  buildPanel = function () {
    const r = bp.apply(this, arguments);
    label();
    b.hidden = !books.length;
    document.querySelector('#pgrid .czdone').before(b);
    return r;
  };
}
