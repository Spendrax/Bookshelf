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
{
  const box = el('button', 'mailbox');
  box.type = 'button';
  box.innerHTML =
    '<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M30 44v24" stroke="#5a3a22" stroke-width="5"/><path d="M8 18a14 14 0 0 1 28 0v26H8z" fill="#2f5d8a"/><path d="M36 18h12a8 8 0 0 1 8 8v18H36z" fill="#3a6fa3"/><path d="M8 18a14 14 0 0 1 28 0" fill="none" stroke="#244a6e" stroke-width="2"/><rect x="12" y="26" width="18" height="3" rx="1.5" fill="#1d3b58"/><g class="flag"><path d="M52 40V14" stroke="#7a5230" stroke-width="2.5"/><path d="M52 14h-12v8h12z" fill="#d1202f"/></g></svg>';
  box.setAttribute('aria-label', L('Mailbox'));
  $('win').append(box);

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
    box.hidden = !paired() || partnerCopy.on;
    box.classList.toggle('mail', !box.hidden && unread() > 0);
    box.title = L('Mailbox');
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

  box.onclick = async () => {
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
      const before = box.classList.contains('mail');
      draw();
      if (!before && box.classList.contains('mail'))
        toast(
          '📬 ' +
            L('{name} sent you a postcard! Tap the mailbox by the window.', {
              name: pName() || L('Your partner'),
            }),
        );
    } catch (e) {}
    return r;
  };
  draw();
}
