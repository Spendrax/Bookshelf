/* ---------- streak freezes: one missed day doesn't break your reading streak.
   You earn one for every 500 hearts (you can hold 2). When you miss a single day, one is used by itself and that day
   counts as read for the streak. Kept in goals: frzBase (hearts when this started, so everyone starts with one),
   frzUsed (the days it saved). ---------- */
{
  const EVERY = 500,
    HOLD = 2;
  const used = () => (Array.isArray(goals.frzUsed) ? goals.frzUsed : []);
  function freezes() {
    const h = +goals.hearts || 0;
    if (goals.frzBase == null) {
      goals.frzBase = h - EVERY;
      saveGoals();
    }
    const earned = Math.floor((h - goals.frzBase) / EVERY);
    return Math.max(0, Math.min(HOLD, earned - used().length));
  }
  const dayStr = (d) => dayOf(d);
  const shift = (k, n) => {
    const d = new Date(k + 'T12:00:00');
    d.setDate(d.getDate() + n);
    return dayStr(d);
  };

  /* the saved days count as read days: added as empty sessions only while the streak is counted */
  const si = streakInfo;
  streakInfo = function () {
    const fake = used().map((k) => ({ bookId: '', start: new Date(k + 'T12:00:00').getTime(), min: 0, frz: 1 }));
    sessions.push(...fake);
    try {
      return si.apply(this, arguments);
    } finally {
      sessions.splice(sessions.length - fake.length, fake.length);
    }
  };

  /* yesterday was missed but the day before was read: a freeze saves it */
  function autoFreeze() {
    if (partnerCopy.on || !sessions.length) return;
    const read = new Set(sessions.map((x) => dayOf(x.start)));
    allReads().forEach((b) => b.finished && read.add(b.finished));
    used().forEach((k) => read.add(k));
    const y = shift(today(), -1);
    if (read.has(y) || !read.has(shift(y, -1)) || !freezes()) return;
    goals.frzUsed = used().concat(y).slice(-50);
    saveGoals();
    setTimeout(() => toast('🧊 ' + L('A streak freeze saved your streak yesterday.')), 600);
  }

  const sc = streakCard;
  streakCard = function () {
    try {
      autoFreeze();
    } catch (e) {}
    const c = sc.apply(this, arguments);
    if (partnerCopy.on) return c;
    const n = freezes(),
      h = +goals.hearts || 0,
      next = EVERY - ((((h - goals.frzBase) % EVERY) + EVERY) % EVERY);
    c.append(
      el(
        'p',
        'sub frz mine',
        '🧊 ' +
          L('Streak freezes: {n}', { n }) +
          (n < HOLD ? ' · ' + L('next one in {h} hearts', { h: nf(next) }) : ''),
      ),
    );
    return c;
  };
}
