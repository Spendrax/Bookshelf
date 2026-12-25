/* ---------- the "Didn't finish" crate gathers dust: the longer a book has been in it, the greyer it gets; after a
   month there's dust on the crate, after three a cobweb in its corner. And now and then, once a book has been in it
   for three months, your animal drags one out and leaves it on the rug: tap it to give it a second chance
   (it goes to Want to read) or put it back. It asks about a book at most every two months, and about one book a day. ---------- */
{
  const DAY = 864e5;
  /* when a book went into the crate (books put there before this existed count from today) */
  const since = (b) => (Date.now() - (b.dnfAt || Date.now())) / DAY;
  const dustUp = () => {
    if (partnerCopy.on) return;
    let changed = false;
    const dnf = books.reduce((o, b) => {
      if (st(b) !== 'dnf') {
        if (b.dnfAt) (delete b.dnfAt, (changed = true));
        return o;
      }
      if (!b.dnfAt) ((b.dnfAt = Date.now()), (changed = true));
      return o.concat(b);
    }, []);
    if (changed) store();
    const crate = $('dnfcase');
    if (!crate) return;
    /* the books themselves: greyer with time (a little after a month, more after six) */
    const byId = bookMap();
    crate.querySelectorAll('.bk').forEach((el) => {
      const b = byId.get(el.dataset.id),
        d = b ? since(b) : 0;
      el.dataset.dust = d > 180 ? '2' : d > 30 ? '1' : '';
    });
    const oldest = dnf.reduce((m, b) => Math.max(m, since(b)), 0);
    crate.dataset.dust = oldest > 90 ? '2' : oldest > 30 ? '1' : '';
    if (!crate.querySelector('.cobweb'))
      crate.insertAdjacentHTML(
        'afterbegin',
        '<svg class="cobweb" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="rgba(235,235,240,.7)" stroke-width=".7">' +
          '<path d="M0 0L38 2M0 0L30 22M0 0L14 36M0 0L2 38"/>' +
          '<path d="M10 .6Q8 6 7.8 6.8Q5 8.6 3.6 9.6Q1.6 9.8.4 10"/><path d="M20 1.2Q16 10 15.4 13.4Q9 17.4 7 19.4Q3 19.6.8 20"/>' +
          '<path d="M29 1.6Q24 14 23 17.8Q14 25 10.6 28.6Q5 29.2 1.4 29.4"/></g></svg><i class="cdust" aria-hidden="true"></i>',
      );
  };

  /* a second chance */
  let shown = null;
  const chance = () => {
    if (partnerCopy.on || shown || view !== 'room' || document.hidden) return;
    const today = new Date().toDateString(),
      asked = goals.chance || {};
    if (goals.chanceDay === today) return;
    const b = books
      .filter((x) => st(x) === 'dnf' && since(x) > 90 && Date.now() - (asked[x.id] || 0) > 60 * DAY)
      .sort((x, y) => x.dnfAt - y.dnfAt)[0];
    const rug = document.querySelector('#roomv .rug');
    if (!b || !rug) return;
    goals.chanceDay = today;
    saveGoals();
    const bk = document.createElement('button');
    bk.type = 'button';
    bk.className = 'chancebk';
    bk.style.setProperty('--bk', b.color || '#7a5a3a');
    bk.setAttribute('aria-label', L('Give “{t}” a second chance?', { t: b.title }));
    bk.innerHTML = '<i></i>';
    rug.append(bk);
    shown = bk;
    /* the animal goes over to it */
    try {
      if (!catw.classList.contains('sleeping')) placePet(rug, 'rug', 0.3);
    } catch (e) {}
    bk.onclick = async (e) => {
      e.stopPropagation();
      const months = Math.max(1, Math.round(since(b) / 30));
      const yes = await ask(
        L('Give “{t}” a second chance?', { t: b.title }),
        L('Put it on Want to read'),
        L('Back in the crate'),
        () =>
          el(
            'p',
            'sub',
            L('{name} pulled it out of the crate. You stopped reading it {n} months ago.', {
              name: (look.petName || '').trim() || L('Your animal'),
              n: months,
            }),
          ),
      );
      bk.remove();
      shown = null;
      goals.chance = Object.assign({}, goals.chance, { [b.id]: Date.now() });
      saveGoals();
      if (yes) {
        b.status = 'want';
        delete b.dnfAt;
        store();
        render();
        toast('📚 ' + L('“{t}” is back on Want to read.', { t: b.title }));
      }
    };
  };

  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      dustUp();
      /* the rug is drawn again with the room: the book it pulled out stays on it */
      if (shown && !shown.isConnected) {
        const rug = document.querySelector('#roomv .rug');
        rug ? rug.append(shown) : (shown = null);
      }
    } catch (e) {}
    return r;
  };
  setTimeout(() => {
    try {
      dustUp();
      chance();
    } catch (e) {}
  }, 20000);
  window.secondChance = chance;
}
