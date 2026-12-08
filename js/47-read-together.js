/* ---------- reading together: when you and your partner are in a reading session at the same time, their
   animal comes to your room and sits on the rug beside yours until one of you stops.
   While you read, your shared file says so (now: { since, book }, renewed every 4 minutes as a heartbeat) and
   their file is checked every 90 seconds. A heartbeat older than 9 minutes counts as stopped. ---------- */
const readingNow = () => {
  if (!active) return null;
  const b = books.find((x) => x.id === active.bookId);
  return { since: active.start, at: Date.now(), book: b ? String(b.title || '').slice(0, 80) : '' };
};
{
  let guest = null,
    beat = null,
    poll = null;
  const theyRead = () => {
    const n = paired() && partnerData.now;
    return !!(n && typeof n === 'object' && Date.now() - (+n.at || 0) < 9 * 6e4);
  };
  const together = () => !!active && theyRead();

  const arrive = () => {
    if (guest || partnerCopy.on || view !== 'room' || !paired()) return;
    const pp = partnerPet(partnerData.look);
    const floor = document.querySelector('#roomv > .floor'),
      rug = floor && floor.querySelector('.rug');
    if (!pp || !floor) return;
    pp.classList.add('visitor', 'reader');
    floor.append(pp);
    guest = pp;
    requestAnimationFrame(() => requestAnimationFrame(() => pp.classList.add('in')));
    const n = partnerData.now,
      who = pName() || L('Your partner');
    setTimeout(() => {
      const b = el(
        'b',
        'psay',
        n.book ? L('Reading “{t}” with you!', { t: n.book }) : L('Reading with you!'),
      );
      pp.append(b);
      setTimeout(() => b.remove(), 5000);
    }, 2200);
    toast('📖 ' + L('{name} is reading too: their animal came to read beside yours.', { name: who }));
    /* yours joins it on the rug */
    try {
      const way = petWay();
      if (way !== 'walk' || GROUND.includes(catw.dataset.spot))
        rug && rug.offsetParent ? placePet(rug, 'rug', 0.25) : placePet(floor, 'floor', 0.4);
    } catch (e) {}
  };
  const leave = () => {
    const g = guest;
    if (!g) return;
    guest = null;
    g.classList.add('out');
    g.classList.remove('in');
    setTimeout(() => g.remove(), 3200);
  };
  const check = () => (together() ? arrive() : leave());

  /* while you read: your heartbeat goes out, and their file is looked at often */
  const start = () => {
    clearInterval(beat);
    clearInterval(poll);
    if (!paired()) return;
    shareSoon();
    beat = setInterval(() => active && shareSoon(), 4 * 6e4);
    poll = setInterval(() => {
      if (!active || document.hidden) return;
      partnerRefresh().then(check);
    }, 9e4);
    partnerRefresh().then(check);
  };
  const stop = () => {
    clearInterval(beat);
    clearInterval(poll);
    leave();
    /* tell their app you stopped */
    setTimeout(shareSoon, 500);
  };
  const s0 = startSession;
  startSession = function () {
    const r = s0.apply(this, arguments);
    try {
      start();
    } catch (e) {}
    return r;
  };
  $('rpstop').addEventListener('click', () => {
    try {
      stop();
    } catch (e) {}
  });
  const rp = renderPartner;
  renderPartner = function () {
    const r = rp.apply(this, arguments);
    try {
      if (active) check();
    } catch (e) {}
    return r;
  };
}
