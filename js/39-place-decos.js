/* ---------- decorations you place yourself: every one you've unlocked can go anywhere in the room.
   In Customize › Furniture, tap a decoration to put it in the room, then drag it where you want it: let go and it
   falls onto the surface under it (a bookcase, a shelf, the window sill, the floor), like the animal. Drag it down into the Customize drawer (or tap it again in the list) to take it away.
   Kept in look._decos as [{ k, a, x, y }]: k the decoration, a the thing it sits on (see SPOTS), x where along it
   (0 to 1), y how far below that thing's top its bottom edge is, in pixels. Decorations dcMove with what they sit on,
   so they stay on their bookcase when shelves grow. ---------- */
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
  const placed = () => (Array.isArray(look._decos) ? look._decos : []);
  const save = (list) => {
    look._decos = list.slice(0, 40);
    czSaveLook();
    markChange && markChange();
  };
  const editing = () => $('lov').classList.contains('on');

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

  /* draws the placed decorations into a room (yours, or your partner's copy of theirs) */
  const dcPlaceIn = function (root, list, mine) {
    root.querySelectorAll('.pdeco').forEach((e) => e.remove());
    list.forEach((p, i) => {
      const d = DECOS.find((x) => x[0] === p.k),
        host = p.a === 'room' ? root : SPOTS[p.a] && root.querySelector(SPOTS[p.a]);
      if (!d || !host || (mine && !decoOk(d))) return;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      const s = svgOf(d);
      s.setAttribute('class', 'pdeco');
      s.dataset.i = i;
      s.style.left = Math.max(0, Math.min(1, +p.x || 0)) * 100 + '%';
      s.style.top = Math.max(-400, Math.min(4000, +p.y || 0)) + 'px';
      if (mine) s.addEventListener('pointerdown', dcGrab);
      host.append(s);
    });
  };
  window.placeDecosIn = dcPlaceIn;
  const draw = () => dcPlaceIn(RV, placed(), true);

  /* never half off the edge */
  const keepIn = (x) => Math.max(0.06, Math.min(0.94, x));
  /* gravity, like the animal: a decoration let go in the air falls onto the first surface under it (a bookcase
     top, a shelf, the window sill, the rug or the floor); it is kept on the thing it rests on */
  const dcSpotAt = function (x, y) {
    const ps = perches(),
      hc = $('holdcase'),
      sill = RV.querySelector('.window .sill');
    /* the animal's line for the sill is where its feet go; a decoration stands on the sill's real top edge */
    ps.forEach((p) => {
      if (p.kind === 'sill' && sill) p.line = sill.getBoundingClientRect().top + 1;
    });
    if (hc && hc.offsetParent) {
      const r = hc.getBoundingClientRect();
      ps.push({ el: hc, kind: 'hold', r, line: r.top + 2 });
    }
    const best =
      ps.reduce(
        (b, p) => {
          if (x < p.r.left + 4 || x > p.r.right - 4) return b;
          const d = p.line - y;
          return d >= -26 && d < b.d ? { p, d } : b;
        },
        { p: null, d: 1e9 },
      ).p || ps.find((p) => p.kind === 'floor');
    if (!best) return null;
    for (const a of ORDER) {
      const h = a !== 'room' && RV.querySelector(SPOTS[a]);
      if (h && (h === best.el || h.contains(best.el))) {
        /* measured from inside its frame (the window has a thick one), where its decorations are placed */
        const r = h.getBoundingClientRect(),
          left = r.left + h.clientLeft,
          top = r.top + h.clientTop;
        return { a, x: keepIn((x - left) / (h.clientWidth || 1)), y: Math.round(best.line - top) };
      }
    }
    const r = RV.getBoundingClientRect();
    return {
      a: 'room',
      x: keepIn((x - r.left) / (RV.clientWidth || 1)),
      y: Math.round(best.line - r.top + RV.scrollTop),
    };
  };

  /* dragging, only while Customize is open */
  let drag = null;
  const dcGrab = function (e) {
    if (!editing()) return;
    e.preventDefault();
    e.stopPropagation();
    const s = e.currentTarget,
      r = s.getBoundingClientRect();
    drag = {
      s,
      i: +s.dataset.i,
      dx: e.clientX - (r.left + r.width / 2),
      dy: e.clientY - r.bottom,
      x0: e.clientX,
      y0: e.clientY,
      cx: e.clientX,
      cy: e.clientY,
      top0: RV.scrollTop,
    };
    requestAnimationFrame(dcEdge);
    s.setPointerCapture(e.pointerId);
    s.classList.add('dragging');
    s.addEventListener('pointermove', dcMove);
    s.addEventListener('pointerup', dcDrop);
    s.addEventListener('pointercancel', dcDrop);
  };
  /* it stays under your finger, even while the room scrolls under it */
  const dcFollow = function () {
    const d = drag;
    d.s.style.translate = `${d.cx - d.x0}px ${d.cy - d.y0 + RV.scrollTop - d.top0}px`;
    d.s.classList.toggle('bin', d.cy > $('lov').querySelector('.pnl').getBoundingClientRect().top);
  };
  const dcMove = function (e) {
    if (!drag) return;
    drag.cx = e.clientX;
    drag.cy = e.clientY;
    dcFollow();
  };
  /* the view follows what you carry: near the top of the screen the room scrolls up, just above the drawer it
     scrolls down (further down, over the drawer itself, is where you let go to take a decoration away) */
  const dcEdge = function () {
    if (!drag) return;
    const bottom = $('lov').querySelector('.pnl').getBoundingClientRect().top,
      y = drag.cy,
      band = 70;
    let v = 0;
    if (y < band) v = -Math.ceil(((band - y) / band) * 14);
    else if (y > bottom - band && y < bottom) v = Math.ceil(((y - (bottom - band)) / band) * 14);
    if (v) {
      const before = RV.scrollTop;
      RV.scrollTop += v;
      if (RV.scrollTop !== before) dcFollow();
    }
    requestAnimationFrame(dcEdge);
  };
  const dcDrop = function (e) {
    if (!drag) return;
    const { s, i, dx, dy } = drag;
    drag = null;
    ['pointermove', 'pointerup', 'pointercancel'].forEach((t) =>
      s.removeEventListener(t, t === 'pointermove' ? dcMove : dcDrop),
    );
    const list = placed().slice(),
      overDrawer = e.clientY > $('lov').querySelector('.pnl').getBoundingClientRect().top;
    if (overDrawer) list.splice(i, 1);
    else {
      const sp = dcSpotAt(e.clientX - dx, e.clientY - dy);
      if (sp) list[i] = { k: list[i].k, ...sp };
    }
    save(list);
    draw();
    /* it falls the rest of the way down */
    const ne = !overDrawer && RV.querySelector('.pdeco[data-i="' + i + '"]');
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
      sfx(overDrawer ? 'pop' : 'chirp');
    } catch (err) {}
  };

  /* a new one goes on top of the Read bookcase, side by side with the others, and the room turns to it;
     from there you drag it wherever you like */
  const dcAddOne = function (k) {
    const n = placed().length;
    save(placed().concat({ k, a: 'read', x: 0.15 + (n % 6) * 0.14, y: 2 }));
    draw();
    CZ_AT._newdeco = '.pdeco[data-i="' + n + '"]';
    czShow('_newdeco');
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
          'Tap a decoration to put it in the room, then drag it anywhere. Drag it into this drawer to take it away.',
        ),
      ),
    );
    dcRefreshPicker();
    return picker;
  };

  /* drawn with the room, and editable while Customize is open */
  const rr = roomRewards;
  roomRewards = function () {
    const r = rr.apply(this, arguments);
    try {
      draw();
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
