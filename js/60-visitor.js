/* ---------- your partner's animal comes to visit: it walks in, says hello, then lives in your room for about five
   minutes. It strolls, eats from your bowl, naps, climbs to your shelves and says something about a book there, brings
   news of what your partner is reading, and looks for your animal to nuzzle or play tag. Then it says bye and walks out.
   Only the time you can see it counts. It comes back every 5 hours at most.
   It moves with the same code as the animal in your partner's room (pGo and pSet, js/06); its places are measured from
   the top left of your floor, so the shelves are above zero. ---------- */
{
  const VK = 'bookshelf-visit',
    STAY = 300 /* seconds */,
    EVERY = 5 * 36e5;
  const floor = document.querySelector('#roomv > .floor'),
    rnd = (a, b) => a + Math.random() * (b - a),
    any = (l) => l[Math.floor(Math.random() * l.length)],
    them = () => pName() || L('your partner');
  let g = null; /* the guest */

  const looking = () =>
    view === 'room' && !turning() && !document.hidden && !document.querySelector('.ov.on');
  const say = (t, ms = 5000) => {
    g.w.querySelectorAll('.psay').forEach((x) => x.remove());
    const b = el('b', 'psay', t),
      w = g.w;
    w.append(b);
    /* near a side of the screen, the bubble slides back in */
    const r = b.getBoundingClientRect(),
      off = r.left < 6 ? 6 - r.left : r.right > innerWidth - 6 ? innerWidth - 6 - r.right : 0;
    b.style.setProperty('--off', off + 'px');
    b.style.animationDuration = ms + 'ms';
    setTimeout(() => b.remove(), ms);
  };
  const hop = (svg = g.svg) => {
    svg.classList.remove('hop', 'landed');
    void svg.getBoundingClientRect();
    svg.classList.add('hop');
  };
  const heart = (w = g.w) => {
    const h = el('b', 'vheart', '♥');
    w.append(h);
    setTimeout(() => h.remove(), 1200);
  };
  const onScreen = (e) => {
    const r = e.getBoundingClientRect();
    return r.bottom > 60 && r.top < innerHeight - 20;
  };
  const hello = () => {
    g.hi = true;
    hop();
    say(pName() ? L('Hi! I came from {name}’s room.', { name: pName() }) : L('Hi! I came to visit.'));
    next(6000);
  };
  const wake = () => g.w.classList.remove('sleeping', 'eating');

  /* ---- where it can stand ---- */
  const W = 52;
  const spots = () => {
    const f = floor.getBoundingClientRect(),
      top = f.top + floor.clientTop,
      bowl = $('waterbowl').getBoundingClientRect(),
      out = [
        {
          k: 'floor',
          y: bowl.height && RV.contains($('bowls')) ? bowl.bottom - top - 2 : 44,
          x0: 8,
          x1: f.width - W - 8,
          seen: true,
        },
      ];
    document.querySelectorAll('#roomv .scene .row').forEach((row) => {
      const bd = row.nextElementSibling,
        r = row.getBoundingClientRect(),
        bk = row.querySelectorAll('.bk, .spine'),
        last = bk[bk.length - 1];
      if (!r.width || !last) return;
      const y = (bd && /board/.test(bd.className) ? bd.getBoundingClientRect().top : r.bottom) - top + 2,
        x0 = last.getBoundingClientRect().right - f.left + 4,
        x1 = Math.min(r.right - f.left, f.width - 8) - W - 6;
      if (x1 - x0 > 6) out.push({ k: 'shelf', y, x0, x1, id: last.dataset.id, seen: onScreen(row) });
    });
    return out;
  };
  const ground = () => spots()[0];
  const canReach = (s) => {
    const R = REACH[g.way],
      up = g.y - s.y;
    return g.way === 'fly' || (!!R && up <= R[0] && -up <= R[1]);
  };
  const go = (s, x, then) => {
    wake();
    x = Math.min(s.x1, Math.max(s.x0, x));
    if (reduce) {
      pSet(x, s.y, g);
      g.spot = s;
      return then && then();
    }
    if (Math.abs(x - g.x) < 3 && Math.abs(s.y - g.y) < 3) return then && then();
    const level = Math.abs(s.y - g.y) < 12;
    pGo(s, x, level ? 'walk' : g.way === 'walk' ? 'hop' : g.way, () => g && !g.gone && then && then(), g);
  };

  /* ---- what it says ---- */
  const theirCopy = (b) => partnerData.books.find((x) => x && sameBook(x, b));
  const aboutBook = (b) => {
    const o = theirCopy(b),
      v = { name: them(), t: b.title };
    if (o && o.status === 'reading') return L('{name} is reading “{t}” right now!', v);
    if (o && o.status === 'read') return L('{name} read “{t}” too!', v);
    if (o && o.status === 'want') return L('{name} wants to read “{t}”. Can I borrow it?', v);
    if (st(b) === 'want') return L('When will you read “{t}”?', v);
    return +b.stars >= 4.5 ? L('You loved “{t}”, I can tell.', v) : L('Ooh, “{t}”. Was it good?', v);
  };
  const news = () => {
    const bs = partnerData.books.filter((b) => b && b.title),
      fresh = bs.filter((b) => b.status === 'read' && Date.now() - Date.parse(b.finished || '') < 14 * 864e5),
      now = bs.filter((b) => b.status === 'reading');
    return fresh
      .map((b) => L('{name} just finished “{t}”!', { name: them(), t: b.title }))
      .concat(
        now.map((b) =>
          +b.page
            ? L('{name} is at page {p} of “{t}”.', { name: them(), p: b.page, t: b.title })
            : L('{name} is reading “{t}”.', { name: them(), t: b.title }),
        ),
      );
  };

  /* ---- your animal, when it's down on the floor or the rug and free ---- */
  const yours = () =>
    sid('pet') !== 'none' &&
    !petBusy &&
    $('roomv').contains(catw) &&
    ['floor', 'rug'].includes(catw.dataset.spot) &&
    !/\b(travel|dragging|eating|walking|ghost)\b/.test(catw.className);
  const yoursX = () => catw.getBoundingClientRect().left - floor.getBoundingClientRect().left;
  /* walks your animal along the ground it's on, like when it goes to its bowl */
  const lead = (x) => {
    const [lo, hi] = petRange(),
      to = Math.max(lo, Math.min(hi, petX + x - yoursX())),
      t = Math.max(0.5, Math.abs(to - petX) / 90);
    catw.style.setProperty('--dir', (petDir = to > petX ? -1 : 1));
    petX = to;
    catw.style.setProperty('--walk', t + 's');
    catw.style.setProperty('--px', to + 'px');
    catw.classList.add('walking');
    setTimeout(() => {
      catw.classList.remove('walking');
      catw.style.setProperty('--walk', '0s');
    }, t * 1000);
    petNext(t * 1000 + 3500);
  };

  /* ---- what it does: each one ends by calling next(ms) ---- */
  const next = (ms) => {
    if (!g || g.gone) return;
    clearTimeout(g.t);
    g.t = setTimeout(live, ms);
  };
  const DO = {
    stroll: () => go(g.spot, rnd(g.spot.x0, g.spot.x1), () => next(rnd(1500, 4000))),
    news: () => {
      const l = news();
      if (!l.length || !onScreen(g.w)) return DO.stroll();
      hop();
      say(any(l), 6000);
      next(7000);
    },
    nap: () => {
      g.w.classList.add('sleeping');
      next(rnd(12000, 20000));
    },
    eat: () => {
      const b = $('foodbowl').getBoundingClientRect();
      go(ground(), b.left - floor.getBoundingClientRect().left + b.width / 2 - 14, () => {
        g.w.classList.add('eating');
        next(rnd(4500, 7000));
      });
    },
    /* up (or down) to a shelf, and a word about the book it lands beside */
    shelf: () => {
      const l = spots().filter((s) => s.k === 'shelf' && Math.abs(s.y - g.y) > 20 && canReach(s));
      if (!l.length) return DO.stroll();
      /* rather a shelf you're looking at */
      const near = l.filter((s) => s.seen),
        s = any(near.length ? near : l),
        b = books.find((x) => String(x.id) === s.id);
      go(s, s.x0, () => {
        if (b) say(aboutBook(b), 6000);
        next(8000);
      });
    },
    /* over to your animal: quiet if it sleeps, otherwise a nuzzle, and often a game of tag */
    meet: () => {
      const f = ground(),
        side = yoursX() > f.x1 / 2 ? -46 : 46;
      if (!catw.classList.contains('sleeping')) petNext(12000);
      go(f, yoursX() + side, () => {
        g.w.style.setProperty('--dir', side < 0 ? -1 : 1);
        if (!yours()) return next(1500);
        const name = (look.petName || '').trim();
        if (catw.classList.contains('sleeping')) {
          say(name ? L('Shh… {name} is sleeping.', { name }) : L('Shh… it’s sleeping.'));
          g.t = setTimeout(DO.nap, 4000);
          return;
        }
        hop();
        hop(cat);
        heart();
        heart(catw);
        if (Math.random() < 0.4) return next(4000);
        g.t = setTimeout(() => {
          say(L('Catch me!'), 2500);
          const far = side < 0 ? f.x0 : f.x1;
          setTimeout(() => g && !g.gone && yours() && lead(far + (side < 0 ? 50 : -50)), 700);
          go(f, far, () => {
            hop();
            next(4000);
          });
        }, 1600);
      });
    },
  };

  function live() {
    if (!g || g.gone || g.an) return;
    if (!looking()) return next(1500);
    wake();
    /* you were up at the top shelves when it came in: it waits by the door until you see it */
    if (!g.hi) return onScreen(g.w) ? hello() : next(1000);
    if (g.clock >= STAY) return leave();
    /* the shelves were drawn again: its place may have moved, or gone */
    const here = spots().find((s) => s.k === g.spot.k && s.id === g.spot.id);
    if (!here) return go(ground(), g.x, () => next(2000));
    g.spot = here;
    if (Math.abs(here.y - g.y) > 1 || g.x < here.x0 - 2 || g.x > here.x1 + 2)
      pSet(Math.min(here.x1, Math.max(here.x0, g.x)), here.y, g);
    const h = new Date().getHours(),
      list = ['stroll', 'stroll', 'shelf', 'shelf', 'news', 'nap'].concat(
        h >= 22 || h < 7 ? ['nap', 'nap'] : [],
        RV.contains($('bowls')) && $('foodbowl').getClientRects().length ? ['eat'] : [],
        yours() ? ['meet', 'meet', 'meet'] : [],
      ),
      what = any(list.filter((x) => x !== g.last || x === 'stroll'));
    g.last = what;
    DO[what]();
  }

  function leave() {
    const f = ground();
    say(L('Bye! I’m going back to {name}.', { name: them() }), 3500);
    const out = { ...f, x1: f.x1 + 90 };
    g.t = setTimeout(() => go(f, g.spot.k === 'floor' ? g.x : f.x1, () => go(out, out.x1, end)), 2200);
  }
  function end() {
    if (!g) return;
    g.gone = true;
    clearTimeout(g.t);
    clearInterval(g.timer);
    g.w.remove();
    g = null;
  }

  function visit() {
    if (g || !paired() || partnerCopy.on || !looking() || document.body.classList.contains('quiet'))
      return false;
    /* reading together: it's already on the rug (js/47) */
    if (document.querySelector('#roomv .visitor.reader')) return false;
    const lk = partnerData.look,
      pp = lk && typeof lk === 'object' && partnerPet(lk);
    if (!pp) return false;
    const w = el('div', 'catw ppetw guest' + (lk._spirit === '1' ? ' spirit' : '')),
      svg = pp.querySelector('svg');
    w.append(svg);
    if (lk.petName) w.append(el('div', 'pname', String(lk.petName).slice(0, 20)));
    floor.append(w);
    g = {
      w,
      svg,
      pet: lk.pet,
      way: PETWAY[lk.pet] || 'walk',
      x: 0,
      y: 0,
      an: null,
      clock: 0,
      t: 0,
      last: '',
    };
    const me = g,
      f = ground();
    g.spot = f;
    pSet(f.x1 + 90, f.y, g);
    w.addEventListener('click', (e) => {
      e.stopPropagation();
      wake();
      if (!me.an) hop();
      animalSfx(me.pet);
      heart();
    });
    g.timer = setInterval(() => {
      if (document.querySelector('#roomv .visitor.reader')) return end();
      if (!looking() || !onScreen(w)) return;
      /* a visit counts once you've seen a minute of it */
      if (++me.clock === 60) localStorage.setItem(VK, Date.now());
    }, 1000);
    go(f, f.x1 - rnd(20, 90), () => next(100));
    return true;
  }
  window.petVisit = visit;
  window.petGuest = { get: () => g, DO, end, leave }; /* for the tests */

  setTimeout(function again() {
    if (booksReady && Date.now() - (+localStorage.getItem(VK) || 0) > EVERY) visit();
    setTimeout(again, 20000);
  }, 8000);
}
