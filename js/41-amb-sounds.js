/* ---------- background sounds while you read, from real recordings (sounds/amb-*.mp3, one-minute loops whose end
   flows back into their start). The phone-made sounds stay as a stand-in while a recording loads, or if it
   can't. Each recording is downloaded the first time you pick it, then kept for offline use. Adds the café. ---------- */
{
  const FILES = {
    rain: 'sounds/amb-rain.mp3',
    fire: 'sounds/amb-fire.mp3',
    night: 'sounds/amb-crickets.mp3',
    cafe: 'sounds/amb-cafe.mp3',
  };
  /* how loud each one plays under your reading */
  const LOUD = { rain: 0.45, fire: 0.6, night: 0.5, cafe: 0.6 };
  AMBS.splice(AMBS.indexOf('night') + 1, 0, 'cafe');
  AMBI.cafe = '☕';
  AMBL.cafe = 'Background sound: café';

  const bufs = {},
    loading = {};
  let want = '';
  const load = (k) =>
    loading[k] ||
    (loading[k] = fetch(FILES[k])
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.arrayBuffer();
      })
      .then((b) => new Promise((ok, no) => AC.decodeAudioData(b, ok, no)))
      .then((b) => (bufs[k] = b))
      .catch((e) => {
        delete loading[k];
        throw e;
      }));

  const play = (k) => {
    ambStop();
    const g = AC.createGain(),
      src = AC.createBufferSource();
    g.gain.value = 0;
    g.connect(AC.destination);
    g.gain.linearRampToValueAtTime(LOUD[k], AC.currentTime + 2);
    src.buffer = bufs[k];
    src.loop = true;
    src.connect(g);
    src.start();
    amb = { g, src, t: 0 };
  };

  const synth = ambStart,
    stop = ambStop;
  ambStop = function () {
    want = '';
    return stop.apply(this, arguments);
  };
  ambStart = function (kind) {
    if (!FILES[kind]) return synth(kind);
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    if (!AC) AC = new C();
    if (AC.state === 'suspended') AC.resume();
    if (bufs[kind]) {
      play(kind);
      want = kind;
      return;
    }
    /* the phone-made one meanwhile (the café has none: quiet until it's ready) */
    if (kind === 'cafe') ambStop();
    else synth(kind);
    want = kind;
    load(kind)
      .then(() => {
        if (want !== kind) return;
        play(kind);
        want = kind;
      })
      .catch(() => {});
  };
  try {
    drawAmb();
  } catch (e) {}
}
