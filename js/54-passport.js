/* ---------- book passport: for a paper book you lend. You get a card with a QR code to slip inside it; whoever has
   the book scans it and says "I have it now" with their first name. Your shelf then shows who has it ("Lent to"
   fills itself in) and the whole trip in the book's passport, until it's back home.
   Kept on the app's helper (server/bookshelf-drive-worker.js, /pp): the title, the author, first names and dates.
   The card's QR code points to this app with ?pp=<id>; only your phone has the key that says "it's back home". ---------- */
{
  const PP = GWK + '/pp',
    APP = location.origin + location.pathname;
  const rnd = (n) => {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return [...a].map((x) => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join('');
  };
  const call = async (body) => {
    const r = await fetch(PP, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error || 'offline');
    return j;
  };
  const day = (t) => new Date(t).toLocaleDateString(lang, { day: 'numeric', month: 'short' });
  /* the trip, most recent first */
  const trailList = (p) => {
    const ul = el('ul', 'pptrail');
    p.trail
      .slice()
      .reverse()
      .slice(0, 8)
      .forEach((s, i) =>
        ul.append(
          el(
            'li',
            i ? '' : 'now',
            (s.n === p.o
              ? i
                ? L('At home with {name}', { name: s.n })
                : L('Home with {name}', { name: s.n })
              : s.n) +
              ' · ' +
              day(s.at),
          ),
        ),
      );
    return ul;
  };
  const nameInput = (v) => {
    const i = el('input');
    i.className = 'ppname';
    i.maxLength = 24;
    i.placeholder = L('Your first name');
    i.value = v || '';
    return i;
  };

  /* the card: the book's colour, its title, and the QR code */
  const qrLib = () =>
    window.qrcode
      ? Promise.resolve()
      : new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
          s.onload = res;
          s.onerror = rej;
          document.head.append(s);
        });
  const card = async (b) => {
    await qrLib();
    const q = qrcode(0, 'M');
    q.addData(APP + '?pp=' + b.passport.id);
    q.make();
    const W = 1000,
      H = 560,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#2b1f1b';
    g.fillRect(0, 0, W, H);
    g.fillStyle = b.color || '#7a5a3a';
    g.fillRect(48, 48, 92, H - 96);
    g.fillStyle = 'rgba(255,255,255,.25)';
    g.fillRect(124, 48, 6, H - 96);
    g.fillStyle = '#f4ead8';
    g.font = 'bold 44px Georgia, serif';
    const words = String(b.title).split(' '),
      lines = words.reduce((o, w) => {
        const t = (o[o.length - 1] ? o[o.length - 1] + ' ' : '') + w;
        if (o.length && g.measureText(t).width <= 420) o[o.length - 1] = t;
        else o.push(w);
        return o;
      }, []);
    lines.slice(0, 3).forEach((t, i) => g.fillText(t, 176, 110 + i * 52));
    g.font = '26px Georgia, serif';
    g.fillStyle = '#cbbfa8';
    if (b.author) g.fillText(b.author, 176, 110 + Math.min(3, lines.length) * 52 + 4);
    g.fillStyle = '#f4ead8';
    g.font = 'bold 28px sans-serif';
    g.fillText(L('This book is on a journey.'), 176, 390);
    g.font = '24px sans-serif';
    g.fillStyle = '#e6d9c2';
    g.fillText(L('Scan me to tell {name} you have it.', { name: b.passport.o }), 176, 430);
    g.font = '20px sans-serif';
    g.fillStyle = '#9c8f7a';
    g.fillText('My Bookshelf', 176, H - 56);
    /* the code, on white with a margin */
    const n = q.getModuleCount(),
      S = 380,
      cell = Math.floor((S - 40) / n),
      x0 = W - 48 - S,
      y0 = (H - S) / 2;
    g.fillStyle = '#fff';
    g.fillRect(x0, y0, S, S);
    g.fillStyle = '#111';
    const off = (S - cell * n) / 2;
    for (let r = 0; r < n; r++)
      for (let k = 0; k < n; k++)
        if (q.isDark(r, k)) g.fillRect(x0 + off + k * cell, y0 + off + r * cell, cell, cell);
    return c;
  };
  const share = async (b) => {
    let c;
    try {
      c = await card(b);
    } catch (e) {
      return toast(L('The card needs the internet the first time. Try again online.'));
    }
    const blob = await new Promise((r) => c.toBlob(r, 'image/png')),
      name =
        'passport-' +
        String(b.title)
          .replace(/[^\p{L}\p{N}]+/gu, '-')
          .slice(0, 40) +
        '.png',
      file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: b.title });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast(L('Card saved. Print it or keep it on your phone, and slip it in the book.'));
  };

  /* who has it now: "Lent to" on your shelf follows the passport */
  const follow = (b, p) => {
    b.ppTrail = p.trail;
    const last = p.trail[p.trail.length - 1],
      away = last && last.n !== p.o;
    let changed = false;
    if (away && (b.lentTo !== last.n || !b.ppLent)) {
      b.lentTo = last.n;
      b.lentOn = new Date(last.at).toISOString().slice(0, 10);
      b.ppLent = true;
      changed = true;
    } else if (!away && b.ppLent) {
      b.lentTo = '';
      b.lentOn = '';
      b.ppLent = false;
      changed = true;
    }
    return changed;
  };
  const sync = async (force) => {
    let changed = false;
    for (const b of books) {
      if (!b.passport || (!force && Date.now() - (b.ppChecked || 0) < 3 * 36e5)) continue;
      try {
        changed = follow(b, await call({ op: 'get', id: b.passport.id })) || changed;
        b.ppChecked = Date.now();
      } catch (e) {}
    }
    if (changed) {
      store();
      render();
    }
  };

  /* your book's passport: make one, or see its trip */
  const open = async (b) => {
    if (!b.passport) {
      let inp;
      const yes = await ask(
        L('Make a passport for “{t}”?', { t: b.title }),
        L('Make it'),
        L('Not now'),
        () => {
          const d = el('div');
          d.append(
            el(
              'p',
              'sub',
              L(
                'You get a card with a QR code to slip in the book. Whoever has it scans it to say so, and your shelf shows who has it now.',
              ),
            ),
            (inp = nameInput(goals.ppMe || ownerName())),
          );
          return d;
        },
      );
      const o = inp && inp.value.trim();
      if (!yes || !o) return;
      const p = { id: rnd(20), key: rnd(24), o };
      try {
        await call({ op: 'new', id: p.id, key: p.key, t: b.title, a: b.author || '', o });
      } catch (e) {
        return toast(
          e.message === 'bad_name'
            ? L('Use just a first name, please.')
            : L('Couldn’t reach the passport office. Try again online.'),
        );
      }
      goals.ppMe = o;
      saveGoals();
      b.passport = p;
      store();
      return share(b);
    }
    let p;
    try {
      p = await call({ op: 'get', id: b.passport.id });
      if (follow(b, p)) (store(), render());
    } catch (e) {
      p = { o: b.passport.o, trail: b.ppTrail || [] };
    }
    const last = p.trail[p.trail.length - 1],
      away = last && last.n !== p.o;
    let home = false;
    const again = await ask(
      '🛂 ' + L('“{t}”: its journey', { t: b.title }),
      L('Share the card again'),
      L('Close'),
      () => {
        const d = el('div');
        d.append(trailList(p));
        if (away) {
          const h = el('button', 'fbtn', '🏠 ' + L('It’s back home'));
          h.type = 'button';
          h.onclick = () => {
            home = true;
            $('askno').click();
          };
          d.append(h);
        }
        return d;
      },
    );
    if (again) return share(b);
    if (home) {
      try {
        if (follow(b, await call({ op: 'home', id: b.passport.id, key: b.passport.key })))
          (store(), render());
        toast('🏠 ' + L('Welcome home, “{t}”!', { t: b.title }));
      } catch (e) {
        toast(L('Couldn’t reach the passport office. Try again online.'));
      }
    }
  };

  /* the button, under "Lent to" in the book's form (for a book already on your shelves) */
  const btn = el('button', 'fbtn ppbtn', '🛂 ' + L('Book passport'));
  btn.type = 'button';
  btn.id = 'ppbtn';
  btn.onclick = () => cur && open(cur);
  $('lendL').after(btn);
  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    btn.hidden = !b || !books.includes(b);
    btn.textContent = '🛂 ' + (b && b.passport ? L('Its journey') : L('Book passport'));
    return r;
  };

  /* someone scanned a card: say you have the book (or, if it's your own book, see its journey) */
  const scanned = new URLSearchParams(location.search).get('pp');
  if (scanned && /^[a-z0-9]{16,40}$/.test(scanned)) {
    history.replaceState(null, '', location.pathname + location.hash);
    setTimeout(async () => {
      const mine = books.find((b) => b.passport && b.passport.id === scanned);
      if (mine) return open(mine);
      let p;
      try {
        p = await call({ op: 'get', id: scanned });
      } catch (e) {
        return toast(L('Couldn’t reach the passport office. Try again online.'));
      }
      let inp;
      const yes = await ask(
        '🛂 ' + L('“{t}” is on a journey', { t: p.t }),
        L('I have it now'),
        L('Close'),
        () => {
          const d = el('div');
          d.append(
            el(
              'p',
              'sub',
              L('This copy belongs to {name}. Say you have it, so they know where it is.', { name: p.o }),
            ),
            trailList(p),
            (inp = nameInput(goals.ppMe)),
          );
          return d;
        },
      );
      const n = inp && inp.value.trim();
      if (!yes || !n) return;
      try {
        await call({ op: 'hold', id: scanned, name: n });
        goals.ppMe = n;
        saveGoals();
        toast('📖 ' + L('Thanks! {name} can see that you have it.', { name: p.o }));
      } catch (e) {
        toast(
          e.message === 'bad_name'
            ? L('Use just a first name, please.')
            : L('Couldn’t reach the passport office. Try again online.'),
        );
      }
    }, 2500);
  }
  setTimeout(() => sync(false), 9000);
  window.ppSync = sync;
}
