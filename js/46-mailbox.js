/* ---------- a mailbox on the wall, for postcards between you and your partner.
   Tap it to read their postcards or write one: a short note and a little drawing made with your finger.
   Your postcards go out with your shared file (the last 10, as { id, at, x: text, d: drawing as a small PNG });
   theirs come in with theirs. The flag goes up when one you haven't read is waiting. ---------- */
const CARDK = 'bookshelf-cards',
  CARDSEEN = 'bookshelf-cards-seen';
const myCards = () => (Array.isArray(jget(CARDK, [])) ? jget(CARDK, []) : []).slice(-10);
/* your shared file goes up now (quietly: never a sign-in window), instead of with the next backup */
const shareSoon = () => {
  try {
    if (!paired() || !shareId() || !driveSilent()) return;
    gQuiet = true;
    shareUpload()
      .catch(() => {})
      .finally(() => (gQuiet = false));
  } catch (e) {}
};
/* the mailbox is one of your decorations: it stands on a surface you choose (Customize › Furniture ›
   Decorations, drag it anywhere), in the colour you choose (Customize › Furniture › Mailbox colour).
   Outside Customize, tapping it opens it. */
const MAILC = {
  blue: ['#2f5d8a', '#3a6fa3', '#244a6e'],
  red: ['#a8323a', '#c0434b', '#7e2229'],
  green: ['#3f7a4e', '#4f9160', '#2c5a38'],
  wood: ['#8a5a2e', '#a06a36', '#5c3a1c'],
};
const mailSvg = (c) => {
  const [a, b, d] = MAILC[c] || MAILC.blue;
  return `<path d="M14 49h18" stroke="#4a2c17" stroke-width="2.5" stroke-linecap="round"/><path d="M23 30v18" stroke="#5a3a22" stroke-width="3.5"/><path d="M10 14a8 8 0 0 1 16 0v16H10z" fill="${a}"/><path d="M26 14h7a5 5 0 0 1 5 5v11H26z" fill="${b}"/><path d="M10 14a8 8 0 0 1 16 0" fill="none" stroke="${d}" stroke-width="1.4"/><rect x="12.5" y="19" width="11" height="2" rx="1" fill="${d}"/><g class="flag"><path d="M36 28V12" stroke="#7a5230" stroke-width="1.6"/><path d="M36 12h-7v5h7z" fill="${c === 'red' ? '#f2c230' : '#d1202f'}"/></g>`;
};
OPTS.push({
  k: 'mailc',
  l: 'Mailbox colour',
  i: [
    ['blue', 'Blue', {}],
    ['red', 'Red', {}],
    ['green', 'Green', {}],
    ['wood', 'Wood', {}],
  ],
});
CZ_TABS.find((t) => t[0] === 'furn')[2].push('mailc');
{
  /* a decoration like the others, open once you're paired; its drawing follows the colour you chose */
  const md = ['mailbox', 'Mailbox', { test: () => paired() }];
  Object.defineProperty(md, 3, { get: () => mailSvg(sid('mailc')) });
  DECOS.push(md);
  const boxes = () => document.querySelectorAll('#roomv .pmail');

  const theirs = () =>
    paired() && Array.isArray(partnerData.cards)
      ? partnerData.cards.reduce((o, c) => {
          /* only what a postcard can be: a short text and a small PNG drawing */
          if (!c || typeof c.id !== 'string' || c.id.length > 40) return o;
          const x = typeof c.x === 'string' ? c.x.slice(0, 200) : '',
            d =
              typeof c.d === 'string' &&
              /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(c.d) &&
              c.d.length < 80000
                ? c.d
                : '';
          return x || d ? o.concat({ id: c.id, at: +c.at || 0, x, d }) : o;
        }, [])
      : [];
  const seen = () => jget(CARDSEEN, []);
  const unread = () => theirs().reduce((n, c) => n + (seen().includes(c.id) ? 0 : 1), 0);
  const draw = () => {
    const on = paired() && unread() > 0;
    boxes().forEach((b) => b.classList.toggle('mail', on));
  };
  /* once paired, the mailbox stands on the floor at the right until you move it */
  const placeFirst = () => {
    if (!paired() || look._mailPlaced) return;
    look._mailPlaced = 1;
    look._decos = (Array.isArray(look._decos) ? look._decos : []).concat({
      k: 'mailbox',
      a: 'floor',
      x: 0.94,
      y: 12,
    });
    czSaveLook();
    roomRewards();
  };

  /* a postcard as you'll see it */
  const cardView = (c, from) => {
    const p = el('div', 'pcard');
    if (c.d) {
      const im = el('img');
      im.src = c.d;
      im.alt = '';
      p.append(im);
    }
    if (c.x) p.append(el('p', '', c.x));
    p.append(el('small', '', from + (c.at ? ' · ' + new Date(c.at).toLocaleDateString(lang) : '')));
    return p;
  };

  /* the little drawing pad: draw with your finger, three colours, start over */
  const pad = () => {
    const wrap = el('div', 'pcpad'),
      cv = el('canvas');
    cv.width = 480;
    cv.height = 280;
    const g = cv.getContext('2d');
    g.fillStyle = '#fbf3e6';
    g.fillRect(0, 0, cv.width, cv.height);
    g.lineCap = g.lineJoin = 'round';
    g.lineWidth = 6;
    let col = '#3a2416',
      last = null,
      drew = false;
    const at = (e) => {
      const r = cv.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * cv.width, ((e.clientY - r.top) / r.height) * cv.height];
    };
    cv.style.touchAction = 'none';
    cv.onpointerdown = (e) => {
      cv.setPointerCapture(e.pointerId);
      last = at(e);
    };
    cv.onpointermove = (e) => {
      if (!last) return;
      const p = at(e);
      g.strokeStyle = col;
      g.beginPath();
      g.moveTo(last[0], last[1]);
      g.lineTo(p[0], p[1]);
      g.stroke();
      last = p;
      drew = true;
    };
    cv.onpointerup = cv.onpointercancel = () => (last = null);
    const tools = el('div', 'pctools');
    ['#3a2416', '#c8324a', '#2f6db3', '#3f8f4e'].forEach((c) => {
      const b = el('button', 'pccol');
      b.type = 'button';
      b.style.background = c;
      b.setAttribute('aria-label', L('Colour'));
      b.onclick = () => (col = c);
      tools.append(b);
    });
    const clr = el('button', 'pcclr', L('Start over'));
    clr.type = 'button';
    clr.onclick = () => {
      g.fillStyle = '#fbf3e6';
      g.fillRect(0, 0, cv.width, cv.height);
      drew = false;
    };
    tools.append(clr);
    wrap.append(cv, tools);
    /* the drawing, made small, or nothing if you didn't draw */
    wrap.png = () => {
      if (!drew) return '';
      const s = el('canvas');
      s.width = 240;
      s.height = 140;
      s.getContext('2d').drawImage(cv, 0, 0, 240, 140);
      return s.toDataURL('image/png');
    };
    return wrap;
  };

  async function write() {
    const ta = el('textarea'),
      p = pad(),
      body = el('div', 'optbox');
    ta.maxLength = 200;
    ta.rows = 3;
    ta.placeholder = L('A few words…');
    ta.style.width = '100%';
    body.append(p, ta);
    const ok = await ask(
      '💌 ' + L('A postcard for {name}', { name: pName() || L('your partner') }),
      L('Send'),
      L('Cancel'),
      () => body,
    );
    if (!ok) return;
    const x = ta.value.trim().slice(0, 200),
      d = p.png();
    if (!x && !d) return;
    jset(
      CARDK,
      myCards()
        .concat({ id: 'c' + Date.now().toString(36), at: Date.now(), x, d })
        .slice(-10),
    );
    markChange();
    shareSoon();
    toast('💌 ' + L('Sent! {name} will find it in their mailbox.', { name: pName() || L('your partner') }));
    try {
      sfx('flip');
    } catch (e) {}
  }

  window.openMailbox = async () => {
    const list = theirs().sort((a, b) => b.at - a.at);
    const view = () => {
      const w = el('div', 'pclist');
      if (!list.length) w.append(el('p', 'sub', L('No postcards yet.')));
      list.slice(0, 10).forEach((c) => w.append(cardView(c, pName() || L('your partner'))));
      return w;
    };
    if (list.length) jset(CARDSEEN, [...new Set(seen().concat(list.map((c) => c.id)))].slice(-60));
    draw();
    const go = await ask('📬 ' + L('Your mailbox'), '✏️ ' + L('Write a postcard'), L('Close'), view);
    if (go) write();
  };

  /* their file came in, or yours changed */
  const rp = renderPartner;
  renderPartner = function () {
    const r = rp.apply(this, arguments);
    try {
      const before = unread();
      placeFirst();
      draw();
      if (unread() > before)
        toast(
          '📬 ' +
            L('{name} sent you a postcard! Tap the mailbox by the window.', {
              name: pName() || L('Your partner'),
            }),
        );
    } catch (e) {}
    return r;
  };
  /* the room was drawn again (decorations included): the flag too */
  const rr = roomRewards;
  roomRewards = function () {
    const r = rr.apply(this, arguments);
    try {
      draw();
    } catch (e) {}
    return r;
  };
  /* a new colour: the mailbox is drawn again */
  let col = sid('mailc');
  const al = applyLook;
  applyLook = function () {
    const r = al.apply(this, arguments);
    if (sid('mailc') !== col) {
      col = sid('mailc');
      try {
        roomRewards();
      } catch (e) {}
    }
    return r;
  };
  placeFirst();
  draw();
}
