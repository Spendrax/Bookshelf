/* ---------- cozy life: little things that make the room feel lived in.
   1. vibrations: a soft buzz when you pet the animal, drop a book, or unlock something (Customize › More)
   2. four new badges: Night owl, Early bird, Marathon, Comeback
   3. bedtime: at night a basket appears on the floor; the animal goes to it, curls up under a blanket, and in the
      morning it stretches and yawns the first time you open the app
   4. the real weather on the window: drops on the glass when it rains, frost in the corners when it's very cold,
      and an offer of rain sounds when you start reading on a rainy day ---------- */

/* 1. vibrations */
OPTS.push({
  k: 'buzz',
  l: 'Vibrations',
  i: [
    ['on', 'On', {}],
    ['off', 'Off', {}],
  ],
});
CZ_TABS.find((t) => t[0] === 'more')[2].splice(3, 0, 'buzz');
{
  /* how each sound feels: a purr is a soft rumble, an unlock a little double tap */
  const FEEL = {
    purr: [8, 50, 8, 50, 8],
    pop: [10],
    click: [6],
    flip: [8],
    unlock: [25, 70, 25],
    chirp: [10],
    boof: [14],
    hoot: [12],
  };
  const s0 = sfx;
  sfx = function (kind) {
    try {
      if (sid('buzz') === 'on' && FEEL[kind] && navigator.vibrate) navigator.vibrate(FEEL[kind]);
    } catch (e) {}
    return s0.apply(this, arguments);
  };
}

/* 2. new badges */
{
  const hours = () => sessions.map((s) => new Date(+s.start).getHours());
  const bl = badgeList;
  badgeList = function () {
    const h = hours();
    return bl.apply(this, arguments).concat([
      ['owl', '🌙', 'Night owl', 'Start reading after midnight', h.some((x) => x < 5)],
      ['early', '🌅', 'Early bird', 'Start reading before 7 in the morning', h.some((x) => x >= 5 && x < 7)],
      ['marathon', '⏱', 'Marathon', 'Read for 2 hours in one session', sessions.some((s) => +s.min >= 120)],
      [
        'comeback',
        '📖',
        'Comeback',
        'Finish a book you had put on hold',
        books.some((b) => b.wasHold && st(b) === 'read'),
      ],
    ]);
  };
  /* a book that goes on hold remembers it, for Comeback */
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    const marked = books.reduce((n, b) => (st(b) === 'hold' && !b.wasHold ? ((b.wasHold = 1), n + 1) : n), 0);
    if (marked) store();
    return r;
  };
}

/* 3. bedtime */
{
  const floor = document.querySelector('#roomv > .floor'),
    back = el('i', 'petbed'),
    front = el('i', 'petbed front');
  /* moved by you (js/65), the bed stays out day and night; otherwise it only comes out at night */
  const out = () => back.classList.contains('out');
  back.setAttribute('aria-hidden', 'true');
  front.setAttribute('aria-hidden', 'true');
  floor.append(back, front);
  const isNight = () => {
    const ph = ($('win') && $('win').dataset.phase) || '',
      h = new Date().getHours();
    return ph === 'night' || h >= 22 || h < 6;
  };
  const sync = () => {
    const night = isNight() && sid('pet') !== 'none';
    document.body.classList.toggle('bedtime', night);
    if (!night && !out() && catw.classList.contains('inbed')) catw.classList.remove('inbed');
  };
  setInterval(sync, 6e4);
  sync();

  /* off to bed: along the floor (or flying), to the basket */
  const goBed = () => {
    const way = petWay();
    if (way === 'walk' && !GROUND.includes(catw.dataset.spot)) return false;
    const { el: fl, kind, zone } = floorOf(wallOf(back)),
      fr = fl.getBoundingClientRect(),
      br = back.getBoundingClientRect(),
      w = catw.offsetWidth || 52,
      pad = 6,
      ratio = (br.left + br.width / 2 - fr.left - pad - w / 2) / Math.max(1, fr.width - w - 2 * pad),
      lie = () => {
        placePet(fl, kind, ratio, zone);
        catw.classList.add('sleeping', 'inbed');
        petNext(40000 + Math.random() * 30000);
      };
    const a = catw.getBoundingClientRect(),
      from = petWall(),
      to = wallOf(back);
    catw.classList.remove('behind');
    /* the bed is on another wall: it leaves by that side, and is in bed when you turn there */
    if (from !== to) {
      const right = WALLS[to] > WALLS[from],
        x = right ? innerWidth + 40 : -a.width - 40,
        y = way === 'fly' ? Math.max(10, a.top - 140) : a.top;
      petFly(
        a,
        { left: x, top: y, width: a.width, height: a.height, bottom: y + a.height },
        way === 'jump' ? 'walk' : way,
        right ? -1 : 1,
        lie,
      );
      return true;
    }
    placePet(fl, kind, ratio, zone);
    const b = catw.getBoundingClientRect();
    if (Math.abs(a.left - b.left) + Math.abs(a.top - b.top) < 6) {
      catw.classList.add('sleeping', 'inbed');
      return true;
    }
    petFly(a, b, way, a.left + a.width / 2 > b.left + b.width / 2 ? 1 : -1, lie);
    return true;
  };
  window.petToBed = goBed;
  const pa = petAct;
  petAct = function () {
    const free =
      sid('pet') !== 'none' &&
      !document.hidden &&
      !petBusy &&
      !petDrag &&
      !turning() &&
      view === petWall() &&
      catw.offsetParent &&
      !/\b(reading|eating|waiting|purr|inbed)\b/.test(catw.className);
    /* at night, usually; a nap by day when the bed is out. Less often when that means leaving you for another wall */
    const same = petWall() === wallOf(back),
      wish = isNight() ? (same ? 0.5 : 0.12) : out() && same ? 0.1 : 0;
    if (free && Math.random() < wish)
      try {
        if (goBed()) return;
      } catch (e) {}
    /* in bed, it mostly stays asleep until morning */
    if (catw.classList.contains('inbed') && isNight() && Math.random() < 0.85) return petNext(30000);
    return pa.apply(this, arguments);
  };
  /* awake again (petted, carried, morning): out from under the blanket */
  let was = '';
  new MutationObserver(() => {
    const c = catw.className;
    if (/\binbed\b/.test(c) && !/\bsleeping\b/.test(c) && /\bsleeping\b/.test(was))
      catw.classList.remove('inbed');
    was = catw.className;
  }).observe(catw, { attributes: true, attributeFilter: ['class'] });

  /* morning: the first time you open the app after 5 a.m., a big stretch and a yawn */
  const MK = 'bookshelf-morning';
  const morning = () => {
    const h = new Date().getHours();
    if (document.hidden || h < 5 || h >= 12 || sid('pet') === 'none' || !catw.offsetParent) return;
    if (localStorage.getItem(MK) === today()) return;
    try {
      localStorage.setItem(MK, today());
    } catch (e) {}
    catw.classList.remove('sleeping', 'inbed');
    setTimeout(() => {
      catw.classList.add('stretch');
      setTimeout(() => catw.classList.remove('stretch'), 2600);
    }, 900);
  };
  setTimeout(morning, 2500);
  document.addEventListener('visibilitychange', () => document.hidden || setTimeout(morning, 1200));
}

/* 4. the real weather on the window */
{
  const win = $('win'),
    sky = win.querySelector('.sky');
  sky.append(el('i', 'drops'));
  win.append(el('i', 'frost'));
  /* very cold outside (−5 °C or less): frost creeps into the corners of the glass */
  const cold = () => {
    const fresh = wxData && Date.now() - wxData.t < 3 * 36e5 && wxData.temp != null,
      c = fresh ? (wxData.unit === '°F' ? ((wxData.temp - 32) * 5) / 9 : wxData.temp) : 99;
    win.classList.toggle('frosty', c <= -5);
  };
  setInterval(cold, 6e4);
  setTimeout(cold, 3000);

  /* a rainy day: rain sounds while you read? asked once a day, only if you haven't chosen a sound */
  const RK = 'bookshelf-rainask';
  const s0 = startSession;
  startSession = function () {
    const r = s0.apply(this, arguments);
    try {
      const wet = ['rain', 'storm'].includes(win.dataset.wx);
      if (wet && !ambKind && localStorage.getItem(RK) !== today()) {
        localStorage.setItem(RK, today());
        ask(L('It’s raining outside. Read with the sound of rain?'), L('Yes'), L('No')).then((yes) => {
          if (!yes) return;
          ambKind = 'rain';
          localStorage.setItem('bookshelf-amb', 'rain');
          drawAmb();
          ambStart('rain');
        });
      }
    } catch (e) {}
    return r;
  };
}
