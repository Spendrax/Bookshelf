/* ---------- the animal grows with your hearts, and its mood follows your reading.
   Size: a bit bigger at 5,000, 10,000 and 25,000 hearts (a soft golden glow at the last one).
   Mood: a little ♥ above it on days you read; sleepy eyes and 💤 after 3 days without reading. ---------- */
{
  const SIZES = [
    [25000, 'big3'],
    [10000, 'big2'],
    [5000, 'big1'],
  ];
  const mood = el('i', 'mbub');
  catw.append(mood);

  /* days since you last read (a timed session or a finished book) */
  function daysAway() {
    const last = sessions.reduce((m, x) => Math.max(m, +x.start || 0), 0),
      fin = allReads().reduce((m, b) => (b.finished && b.finished > m ? b.finished : m), '');
    const t = Math.max(last, fin ? new Date(fin + 'T12:00:00').getTime() : 0);
    if (!t) return -1;
    return Math.floor((new Date(today() + 'T12:00:00') - new Date(dayOf(t) + 'T12:00:00')) / 864e5);
  }

  function update() {
    if (!booksReady) return;
    const h = +goals.hearts || 0,
      size = (SIZES.find(([n]) => h >= n) || [0, ''])[1];
    /* only while it's grown up (the young one stays small until 10 books) */
    SIZES.forEach(([, c]) => catw.classList.toggle(c, c === size && !catw.classList.contains('young')));
    const d = daysAway();
    catw.classList.toggle('drowsy', d >= 3);
    catw.classList.toggle('glad', d === 0);
    mood.textContent = d >= 3 ? '💤' : d === 0 ? '♥' : '';
  }
  window.animalMood = update;

  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      update();
    } catch (e) {}
    return r;
  };
  /* reading sessions and hearts change while you're in the app */
  setInterval(() => document.hidden || update(), 6e4);
  document.addEventListener('visibilitychange', () => document.hidden || update());
}
