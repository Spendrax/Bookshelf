/* ---------- calm animations (Customize › More): when the phone struggles or its battery is low, the snow, the leaves, the
   blinking lights and the animals' idle movements rest by themselves, and come back when it's better. Walks, jumps and
   everything you tap still move. "Always" and "Never" are there for people who'd rather decide. See css/11-reading.css ---------- */
OPTS.push({
  k: 'calm',
  l: 'Calm animations',
  i: [
    ['auto', 'When the phone needs it', {}],
    ['on', 'Always', {}],
    ['off', 'Never', {}],
  ],
});
CZ_TABS.find((t) => t[0] === 'more')[2].splice(3, 0, 'calm');
{
  const REST = 10 * 60e3; /* after a slow moment, try again this much later */
  let low = false,
    slowUntil = 0,
    slowRuns = 0,
    touched = 0;
  const set = () => {
    const k = sid('calm'),
      on = k === 'on' || (k === 'auto' && (low || Date.now() < slowUntil));
    if (on !== document.body.classList.contains('resting')) document.body.classList.toggle('resting', on);
  };
  const al = applyLook;
  applyLook = function () {
    const r = al.apply(this, arguments);
    set();
    return r;
  };
  set();

  /* the battery (Android and computers; iPhones don't tell) */
  if (navigator.getBattery)
    navigator
      .getBattery()
      .then((b) => {
        const look = () => {
          const was = low;
          low = !b.charging && b.level <= 0.2;
          set();
          if (
            low &&
            !was &&
            sid('calm') === 'auto' &&
            localStorage.getItem('bookshelf-calm-told') !== today()
          ) {
            localStorage.setItem('bookshelf-calm-told', today());
            toast('💤 ' + L('Low battery: the room’s animations are resting.'));
          }
        };
        b.addEventListener('levelchange', look);
        b.addEventListener('chargingchange', look);
        look();
      })
      .catch(() => {});

  /* how smooth it is: one second of frames, every 15 seconds, while the room is just sitting there. Three bad
     samples in a row, so one busy moment doesn't count. */
  ['pointerdown', 'pointermove', 'scroll'].forEach((t) =>
    document.addEventListener(t, () => (touched = Date.now()), { capture: true, passive: true }),
  );
  const still = () =>
    view === 'room' &&
    !turning() &&
    !document.hidden &&
    !document.querySelector('.ov.on') &&
    Date.now() - touched > 1500;
  setInterval(() => {
    set();
    if (sid('calm') !== 'auto' || document.body.classList.contains('resting') || !still()) return;
    const t0 = performance.now();
    let last = t0,
      n = 0,
      bad = 0;
    requestAnimationFrame(function f(t) {
      n++;
      if (t - last > 50) bad++;
      last = t;
      if (t - t0 < 1000) return requestAnimationFrame(f);
      if (!still()) return;
      slowRuns = bad / n > 0.2 ? slowRuns + 1 : 0;
      if (slowRuns < 3) return;
      slowRuns = 0;
      slowUntil = Date.now() + REST;
      set();
    });
  }, 15000);
}
