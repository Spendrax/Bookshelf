/* ---------- less work for the phone: the Christmas lights and the animal's idle movements (breathing, tail,
   ears) stop while they're out of view, scrolled away on the shelves, and start again as soon as they show.
   Measured on a slowed-down phone: these running out of sight made about 1 frame in 15 stutter while
   nothing at all was happening. Nothing else changes; they just don't move when nobody can see them. ---------- */
{
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle('offview', !e.isIntersecting)),
      { rootMargin: '80px' },
    );
    [$('lights'), $('catw')].forEach((e) => e && io.observe(e));
  }
}

/* ---------- falling snow, leaves and petals hold still for the half second of a turn between walls.
   They move by changing numbers the page has to recompute on every frame, on all three walls at once,
   while those walls are rotating: measured on a slowed-down phone, a turn went from about 1 frame in 4
   stuttering to about 1 in 15 with them paused. They carry on from the same spot when you land. ---------- */
{
  /* the class goes on the three falling layers only: changing a class on the whole page would make the phone
     recheck everything, which is a stutter of its own */
  const hold = (on) => document.querySelectorAll('.leaves').forEach((l) => l.classList.toggle('held', on));
  const ts = turnStart,
    te = turnEnd;
  turnStart = function () {
    hold(true);
    return ts.apply(this, arguments);
  };
  turnEnd = function () {
    const r = te.apply(this, arguments);
    hold(false);
    return r;
  };
}

/* ---------- the stats and goals walls are drawn again in a quiet moment after your books change, one at a time, instead
   of both at the very start of your next turn (that start froze for up to half a second with a few hundred books) ---------- */
{
  let touched = 0;
  ['pointerdown', 'pointermove', 'scroll', 'keydown'].forEach((t) =>
    document.addEventListener(t, () => (touched = Date.now()), { capture: true, passive: true }),
  );
  const quiet = () =>
    view === 'room' && !turning() && !swipe && !drag && !document.hidden && Date.now() - touched > 900;
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 50));
  setInterval(() => {
    if (!quiet() || GV.hidden || !wallsOld(300000)) return;
    const v = dataVer;
    idle(() => {
      if (!quiet() || v !== dataVer) return;
      renderStats();
      setTimeout(() => {
        if (!quiet() || v !== dataVer) return;
        renderGoals();
        wallsDone();
      }, 300);
    }, { timeout: 500 });
  }, 700);
}
