/* ---------- move the furniture: the bed, the bowls, the "Didn't finish" crate and the armchair can stand on the Goals
   wall (left), in the room, or on the Stats wall (right), to keep the room with your books less crowded.
   In Customize › Furniture, tap a wall; or, while Customize is open, drag a piece along the floor and hold it at the
   edge of the screen to turn to the next wall, like a decoration.
   Your animal eats and sleeps wherever its things are. The bed comes out only at night until you move it; after that it
   stays out all day.
   Kept in look._furn as { bed: { w, x } }: w the wall, x where along the floor (0 to 1; none = its usual place).
   Your partner still sees every piece in your room (furnHome, used by js/06). ---------- */
{
  /* [key, name, its elements, its width, where it goes on Goals and on Stats (the rug is in the middle of Goals)] */
  const PIECES = [
    [
      'bed',
      'Bed',
      () => [...document.querySelectorAll('.petbed')].filter(own),
      78,
      { goals: 0.95, stats: 0.95 },
    ],
    ['bowls', 'Food and water bowls', () => [$('bowls')], 122, { goals: 0.04, stats: 0.04 }],
    ['crate', '“Didn’t finish” crate', () => [$('dnfcase')], 0, { goals: 0.95, stats: 0.5 }],
    [
      'chair',
      'Armchair',
      () => [...document.querySelectorAll('.armchair')].filter(own),
      104,
      { goals: 0.55, stats: 0.55 },
    ],
  ];
  /* not the copies in your partner's room */
  function own(e) {
    return !PRV || !PRV.contains(e);
  }
  const all = () => (look._furn && typeof look._furn === 'object' ? look._furn : {});
  const at = (k) => all()[k] || null;
  const save = (k, v) => {
    look._furn = { ...all(), [k]: v };
    if (!v) delete look._furn[k];
    czSaveLook();
    markChange && markChange();
  };

  const put = ([k, , els, w, spots]) => {
    const p = at(k),
      wall = p && ['goals', 'stats'].includes(p.w) ? p.w : 'room',
      floor = floorOf(wall).el,
      x = p && (isFinite(p.x) && p.x !== null ? p.x : spots[wall]);
    els().forEach((e) => {
      if (e.parentElement !== floor) floor.append(e);
      e.classList.toggle('out', k === 'bed' && !!p);
      const wide = w || e.offsetWidth || 200;
      e.style.left = x == null ? '' : `calc(${Math.max(0, Math.min(1, x)).toFixed(3)} * (100% - ${wide}px))`;
      e.style.right = x == null ? '' : 'auto';
    });
  };
  const putAll = () => {
    PIECES.forEach(put);
    /* a wall's floor is hidden from screen readers while it's only a floor, not when there are bowls or books on it */
    ['goals', 'stats'].forEach((w) => {
      const f = floorOf(w).el;
      if (f.querySelector('button')) f.removeAttribute('aria-hidden');
      else f.setAttribute('aria-hidden', 'true');
    });
  };
  const moveTo = (piece, v) => {
    /* asleep in a bed that moves: it wakes up first */
    if (piece[0] === 'bed') catw.classList.remove('sleeping', 'inbed');
    if (piece[0] === 'bowls') {
      eatTok++;
      catw.classList.remove('eating', 'waiting');
    }
    save(piece[0], v);
    putAll();
    petNext(4000);
  };

  /* ---- Customize › Furniture ---- */
  const cur = (k) => {
    const p = at(k);
    return p ? p.w || 'room' : k === 'bed' ? 'night' : 'room';
  };
  const has = ([k]) =>
    k === 'chair'
      ? document.body.classList.contains('grown-chair')
      : k === 'crate' || (sid('pet') !== 'none' && (k !== 'bowls' || sid('bowls') === 'show'));
  let box = null;
  window.furnPicker = () => {
    box = el('div', 'furnbox');
    PIECES.filter(has).forEach((piece) => {
      const [k, name] = piece,
        g = czGroup(
          '_furn',
          L(name),
          [
            ...(k === 'bed' ? [['night', L('Room, at night')]] : []),
            ['goals', L('Left: Goals')],
            ['room', L('Room')],
            ['stats', L('Right: Stats')],
          ],
          cur(k),
          (v) => {
            if (v === cur(k)) return;
            moveTo(piece, v === 'night' || (v === 'room' && k !== 'bed') ? null : { w: v });
            refresh();
            /* turn to where it went, so you see it */
            const wall = v === 'night' ? 'room' : v;
            if (view !== wall && !turning() && ['room', 'goals', 'stats'].includes(view)) turnTo(WALLS[wall]);
            setTimeout(() => showPiece(piece), view === wall ? 60 : 950);
          },
        );
      g.dataset.piece = k;
      box.append(g);
    });
    box.append(
      el(
        'p',
        'czhint',
        L(
          'You can also drag these along the floor. Hold one at the edge of the screen to turn to the next wall.',
        ),
      ),
    );
    return box;
  };
  const refresh = () => {
    if (!box || !box.isConnected) return;
    box.querySelectorAll('.czg').forEach((g) => {
      const v = cur(g.dataset.piece);
      g.querySelectorAll('.czt').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v));
    });
  };
  /* brings it above the drawer, and makes it blink once */
  const drawerTop = () => $('lov').querySelector('.pnl').getBoundingClientRect().top;
  const showPiece = ([, , els]) => {
    const e = els()[0],
      w = wallEl(WALLS[view]);
    if (!w.contains(e)) return;
    const r = e.getBoundingClientRect(),
      low = $('lov').classList.contains('on') ? drawerTop() : innerHeight;
    if (r.bottom > low - 10 || r.top < 60)
      w.scrollTo({ top: w.scrollTop + r.bottom - low + 30, behavior: reduce ? 'auto' : 'smooth' });
    e.classList.remove('czpulse');
    void e.offsetWidth;
    e.classList.add('czpulse');
    setTimeout(() => e.classList.remove('czpulse'), 800);
  };

  /* ---- dragging, only while Customize is open. You carry a copy pinned to the screen; the piece waits, hidden ---- */
  let carry = null;
  const grab = (e) => {
    if (!document.body.classList.contains('decoedit') || carry || turning()) return;
    const piece = PIECES.find(([, , els]) => els().some((x) => x === e.target || x.contains(e.target)));
    if (!piece) return;
    e.preventDefault();
    e.stopPropagation();
    const els = piece[2](),
      r = els[0].getBoundingClientRect(),
      c = el('div', 'furncopy');
    c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    /* every part of it: the bed is two pieces, its back and its front */
    els.forEach((x) => {
      const q = x.getBoundingClientRect(),
        part = x.cloneNode(true);
      part.removeAttribute('id');
      part.style.cssText = `position:absolute;left:${q.left - r.left}px;top:${q.top - r.top}px;right:auto;width:${q.width}px;height:${q.height}px;margin:0`;
      c.append(part);
    });
    document.body.append(c);
    els.forEach((x) => (x.style.visibility = 'hidden'));
    carry = {
      piece,
      els,
      c,
      w: r.width,
      gx: e.clientX - r.left,
      x: e.clientX,
      id: e.pointerId,
      side: 0,
      since: 0,
    };
    requestAnimationFrame(edge);
  };
  const move = (e) => {
    if (!carry || e.pointerId !== carry.id) return;
    carry.x = e.clientX;
    carry.moved = true;
    carry.c.style.left = e.clientX - carry.gx + 'px';
  };
  const edge = (now) => {
    if (!carry) return;
    const side = carry.x < 28 ? -1 : carry.x > innerWidth - 28 ? 1 : 0;
    if (side !== carry.side) {
      carry.side = side;
      carry.since = now;
    } else if (side && now - carry.since > 550 && !turning()) {
      const to = WALLS[view] + side;
      if (to >= -1 && to <= 1) turnTo(to, WALLS[view]);
      carry.since = now + 900;
    }
    requestAnimationFrame(edge);
  };
  const drop = (e) => {
    if (!carry || e.pointerId !== carry.id) return;
    const { piece, els, c, w, gx, moved } = carry;
    carry = null;
    c.remove();
    els.forEach((x) => (x.style.visibility = ''));
    if (!moved) return;
    /* let go in the middle of a turn: it goes to the wall you were turning to */
    const wall = ['goals', 'room', 'stats'][Math.max(-1, Math.min(1, Math.round(cam))) + 1],
      x = (e.clientX - gx) / Math.max(1, innerWidth - w);
    moveTo(piece, { w: wall, x: Math.max(0, Math.min(1, x)) });
    refresh();
    try {
      sfx('pop');
    } catch (err) {}
  };
  document.addEventListener('pointerdown', grab, true);
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerup', drop);
  document.addEventListener('pointercancel', drop);
  document.addEventListener('touchmove', (e) => carry && e.preventDefault(), { passive: false });
  /* a drag must not also fill the bowl or open a book */
  document.addEventListener(
    'click',
    (e) => {
      if (document.body.classList.contains('decoedit') && e.target.closest('#bowls, #dnfcase')) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );

  /* your partner's copy of your floor: whatever stands on another wall is put back in it, in its usual place */
  window.furnHome = (floor) => {
    PIECES.forEach(([, , els]) =>
      els().forEach((e) => {
        const there = [...floor.children].find((x) => (e.id ? x.id === e.id : x.className === e.className));
        const c = there || floor.appendChild(e.cloneNode(true));
        c.style.left = c.style.right = '';
        c.classList.remove('out');
      }),
    );
  };

  /* drawn again when your look changes (Reset, a restored backup) */
  const al = applyLook;
  applyLook = function () {
    const r = al.apply(this, arguments);
    putAll();
    return r;
  };
  putAll();
}
