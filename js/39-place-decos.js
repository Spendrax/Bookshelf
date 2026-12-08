/* ---------- decorations you place yourself: every one you've unlocked can go anywhere in the room, and on the
   Goals and Stats walls too.
   In Customize › Furniture, tap a decoration to put it in the room, then drag it where you want it: let go and it
   falls onto the surface under it (a bookcase, a shelf, the window sill, the floor, a card on a wall), like the animal.
   Hold it at the left or right edge of the screen and the room turns to the next wall.
   Drag it down into the Customize drawer (or tap it again in the list) to take it away.
   Kept in look._decos as [{ k, a, x, y, w, n }]: k the decoration; w the wall ('goals', 'stats', or none for the
   room); a the thing it sits on (see SPOTS; on a wall 'card' with n its number, or 'wfloor'); x where along it
   (0 to 1); y how far below that thing's top its bottom edge is, in pixels. Decorations move with what they sit
   on, so they stay on their bookcase when shelves grow. ---------- */
{
  const SPOTS = {
    read: '.scene>.case:not(.small)',
    want: '#wantcase',
    hold: '#holdcase',
    window: '.window',
    floor: '.floor',
    /* anywhere else: the room itself */
    room: '',
  };
  const ORDER = ['window', 'want', 'hold', 'read', 'floor', 'room'];
  const WALLV = { goals: () => GV, stats: () => SV };
  const placed = () => (Array.isArray(look._decos) ? look._decos : []);
  const save = (list) => {
    look._decos = list.slice(0, 40);
    czSaveLook();
    markChange && markChange();
  };
  const editing = () => $('lov').classList.contains('on');
  const drawerTop = () => $('lov').querySelector('.pnl').getBoundingClientRect().top;
  /* the wall you're looking at, and its scrolling box */
  const here = () => (view === 'goals' || view === 'stats' ? view : 'room');
  const box = () => (here() === 'room' ? RV : WALLV[here()]());

  /* the one decoration you could choose before becomes the first placed one, where it used to sit */
  if (look._deco && !Array.isArray(look._decos)) {
    const cs = document.querySelector(SPOTS.read);
    look._decos = [{ k: look._deco, a: 'read', x: cs ? Math.min(0.9, 123 / cs.clientWidth) : 0.3, y: 2 }];
    look._deco = '';
    czSaveLook();
  }

  const svgOf = (d) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 46 50');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = d[3];
    return s;
  };
  const putOn = (host, d, p, i, mine) => {
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    const s = svgOf(d);
    s.setAttribute('class', 'pdeco');
    s.dataset.i = i;
    s.style.left = Math.max(0, Math.min(1, +p.x || 0)) * 100 + '%';
    s.style.top = Math.max(-400, Math.min(4000, +p.y || 0)) + 'px';
    if (mine) s.addEventListener('pointerdown', dcGrab);
    /* your mailbox opens when tapped (outside Customize) */
    if (d[0] === 'mailbox') {
      s.classList.add('pmail');
      if (mine) s.addEventListener('click', () => !editing() && window.openMailbox && openMailbox());
    }
    host.append(s);
  };

  /* draws the room's decorations into a room (yours, or your partner's copy of theirs) */
  const dcPlaceIn = function (root, list, mine) {
    root.querySelectorAll('.pdeco').forEach((e) => e.remove());
    list.forEach((p, i) => {
      if (p.w) return;
      const d = DECOS.find((x) => x[0] === p.k),
        host = p.a === 'room' ? root : SPOTS[p.a] && root.querySelector(SPOTS[p.a]);
      if (d && host && (!mine || decoOk(d))) putOn(host, d, p, i, mine);
    });
  };
  window.placeDecosIn = dcPlaceIn;
  /* the ones on the Goals or Stats wall, put back each time that wall is drawn */
  const drawWall = (w) => {
    if (partnerCopy.on) return;
    const root = WALLV[w]();
    root.querySelectorAll('.pdeco').forEach((e) => e.remove());
    placed().forEach((p, i) => {
      if (p.w !== w) return;
      const d = DECOS.find((x) => x[0] === p.k),
        host =
          p.a === 'card'
            ? root.querySelectorAll('.card')[+p.n || 0]
            : p.a === 'wfloor'
              ? root.querySelector('.wallfloor')
              : root;
      if (d && host && decoOk(d)) putOn(host, d, p, i, true);
    });
  };
  const draw = () => {
    dcPlaceIn(RV, placed(), true);
    ['goals', 'stats'].forEach((w) => {
      try {
        drawWall(w);
      } catch (e) {}
    });
  };

  /* never half off the edge */
  const keepIn = (x) => Math.max(0.06, Math.min(0.94, x));
  /* where it sits on a thing: measured from inside its frame (the window has a thick one) */
  const onThing = (h, x, line) => {
    const r = h.getBoundingClientRect(),
      left = r.left + h.clientLeft,
      top = r.top + h.clientTop;
    return { x: keepIn((x - left) / (h.clientWidth || 1)), y: Math.round(line - top) };
  };
  /* gravity, like the animal: a decoration let go in the air falls onto the first surface under it */
  const dcSpotAt = function (x, y) {
    const ps = perches(),
      w = here();
    if (w === 'room') {
      const hc = $('holdcase'),
        sill = RV.querySelector('.window .sill');
      if (hc && hc.offsetParent) {
        const r = hc.getBoundingClientRect();
        ps.push({ el: hc, kind: 'hold', r, line: r.top + 2 });
      }
      /* the animal's line for the sill is where its feet go; a decoration stands on the sill's real top edge */
      ps.forEach((p) => {
        if (p.kind === 'sill' && sill) p.line = sill.getBoundingClientRect().top + 1;
      });
    }
    const best =
      ps.reduce(
        (b, p) => {
          if (x < p.r.left + 4 || x > p.r.right - 4) return b;
          const d = p.line - y;
          return d >= -26 && d < b.d ? { p, d } : b;
        },
        { p: null, d: 1e9 },
      ).p || ps.find((p) => p.kind === 'floor' || p.kind === 'wfloor');
    if (!best) return null;
    if (w !== 'room') {
      const root = box();
      if (best.kind === 'card')
        return {
          w,
          a: 'card',
          n: [...root.querySelectorAll('.card')].indexOf(best.el),
          ...onThing(best.el, x, best.line),
        };
      const wf = root.querySelector('.wallfloor');
      return wf ? { w, a: 'wfloor', ...onThing(wf, x, best.line) } : null;
    }
    for (const a of ORDER) {
      const h = a !== 'room' && RV.querySelector(SPOTS[a]);
      if (h && (h === best.el || h.contains(best.el))) return { a, ...onThing(h, x, best.line) };
    }
    const r = RV.getBoundingClientRect();
    return {
      a: 'room',
      x: keepIn((x - r.left) / (RV.clientWidth || 1)),
      y: Math.round(best.line - r.top + RV.scrollTop),
    };
  };

  /* dragging, only while Customize is open. What you carry is a copy pinned to the screen, so it stays under your
     finger while the room scrolls or turns to another wall; the decoration itself waits, hidden, until you let go. */
  let drag = null;
  const dcGrab = function (e) {
    if (!editing()) return;
    e.preventDefault();
    e.stopPropagation();
    const s = e.currentTarget,
      r = s.getBoundingClientRect(),
      c = s.cloneNode(true);
    c.classList.add('dragging');
    c.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;transform:none;margin:0`;
    document.body.append(c);
    s.style.visibility = 'hidden';
    drag = {
      s,
      c,
      i: +s.dataset.i,
      gx: e.clientX - r.left,
      gy: e.clientY - r.top,
      dx: e.clientX - (r.left + r.width / 2),
      dy: e.clientY - r.bottom,
      cx: e.clientX,
      cy: e.clientY,
      side: 0,
    };
    addEventListener('pointermove', dcMove);
    addEventListener('pointerup', dcDrop);
    addEventListener('pointercancel', dcDrop);
    requestAnimationFrame(dcEdge);
  };
  const dcMove = function (e) {
    if (!drag) return;
    drag.cx = e.clientX;
    drag.cy = e.clientY;
    drag.c.style.left = e.clientX - drag.gx + 'px';
    drag.c.style.top = e.clientY - drag.gy + 'px';
    drag.c.classList.toggle('bin', e.clientY > drawerTop());
  };
  /* the view follows what you carry: near the top of the screen it scrolls up, just above the drawer it scrolls
     down (over the drawer itself is where you let go to take a decoration away); held at the left or right edge,
     the room turns to the next wall (Goals on the left, Stats on the right) */
  const dcEdge = function (now) {
    if (!drag) return;
    const bottom = drawerTop(),
      y = drag.cy,
      band = 70;
    let v = 0;
    if (y < band) v = -Math.ceil(((band - y) / band) * 14);
    else if (y > bottom - band && y < bottom) v = Math.ceil(((y - (bottom - band)) / band) * 14);
    if (v) box().scrollTop += v;
    const side = y < bottom ? (drag.cx < 28 ? -1 : drag.cx > innerWidth - 28 ? 1 : 0) : 0;
    if (side !== drag.side) {
      drag.side = side;
      drag.since = now;
    } else if (side && now - drag.since > 550 && !turning()) {
      const to = WALLS[view] + side;
      if (to >= -1 && to <= 1) turnTo(to, WALLS[view]);
      drag.since = now + 900;
    }
    requestAnimationFrame(dcEdge);
  };
  const dcDrop = function (e) {
    if (!drag) return;
    const { s, c, i, dx, dy } = drag;
    drag = null;
    removeEventListener('pointermove', dcMove);
    removeEventListener('pointerup', dcDrop);
    removeEventListener('pointercancel', dcDrop);
    c.remove();
    s.style.visibility = '';
    const list = placed().slice(),
      overDrawer = e.clientY > drawerTop();
    if (overDrawer) list.splice(i, 1);
    else if (!turning()) {
      const sp = dcSpotAt(e.clientX - dx, e.clientY - dy);
      if (sp) list[i] = { k: list[i].k, ...sp };
    }
    save(list);
    draw();
    /* it falls the rest of the way down */
    const ne = !overDrawer && box().querySelector('.pdeco[data-i="' + i + '"]');
    if (ne) {
      const fall = e.clientY - dy - ne.getBoundingClientRect().bottom;
      if (fall < -4 && ne.animate)
        ne.animate([{ translate: '0 ' + fall + 'px' }, { translate: '0 0' }], {
          duration: Math.min(520, 140 + Math.sqrt(-fall) * 22),
          easing: 'cubic-bezier(.55,0,1,.45)',
        });
    }
    dcRefreshPicker();
    try {
      sfx('pop');
    } catch (err) {}
  };

  /* a new one goes on top of the Read bookcase, side by side with the others, and the room turns to it;
     from there you drag it wherever you like */
  const dcAddOne = function (k) {
    const n = placed().length,
      away = here() !== 'room';
    if (away) go(0);
    save(placed().concat({ k, a: 'read', x: 0.15 + (n % 6) * 0.14, y: 2 }));
    draw();
    CZ_AT._newdeco = '.pdeco[data-i="' + n + '"]';
    setTimeout(() => czShow('_newdeco'), away ? 1000 : 0);
  };

  /* the list in Customize › Furniture: tap to add or take away */
  let picker = null;
  const dcRefreshPicker = function () {
    if (!picker || !picker.isConnected) return;
    const on = new Set(placed().map((p) => p.k));
    picker.querySelectorAll('.czt').forEach((b) => b.setAttribute('aria-pressed', on.has(b.dataset.v)));
  };
  window.decoPicker = () => {
    const items = decoList().map((x) => [x[0], L(x[1]), null, x[2]]);
    picker = czGroup('_deco', L('Decorations'), items, '', (k) => {
      const list = placed(),
        at = list.findIndex((p) => p.k === k);
      if (at >= 0) {
        save(list.filter((_, j) => j !== at));
        draw();
      } else dcAddOne(k);
      dcRefreshPicker();
    });
    picker.append(
      el(
        'p',
        'czhint',
        L(
          'Tap a decoration to put it in the room, then drag it anywhere, even to the Goals and Stats walls (hold it at the edge of the screen). Drag it into this drawer to take it away.',
        ),
      ),
    );
    dcRefreshPicker();
    return picker;
  };

  /* drawn with the room and with each wall, and editable while Customize is open */
  const rr = roomRewards;
  roomRewards = function () {
    const r = rr.apply(this, arguments);
    try {
      dcPlaceIn(RV, placed(), true);
    } catch (e) {}
    return r;
  };
  const rg = renderGoals,
    rs = renderStats;
  renderGoals = function () {
    const r = rg.apply(this, arguments);
    try {
      drawWall('goals');
    } catch (e) {}
    return r;
  };
  renderStats = function () {
    const r = rs.apply(this, arguments);
    try {
      drawWall('stats');
    } catch (e) {}
    return r;
  };
  new MutationObserver(() => document.body.classList.toggle('decoedit', editing())).observe($('lov'), {
    attributes: true,
    attributeFilter: ['class'],
  });
  try {
    draw();
  } catch (e) {}
}
