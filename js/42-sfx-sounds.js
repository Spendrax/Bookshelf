/* ---------- the app's little sounds, from real recordings (sounds/fx-*.mp3, all together about 100 KB): a wooden tap
   for buttons, a page turning, the cat's purr, a small dog's woof, a bird's chirp, an owl's hoot and a chime when
   something unlocks. Loaded once in the background when sounds are on; until then (or without them) the phone-made
   sounds play. ---------- */
{
  /* which recording each sound uses, and how loud */
  const FX = {
    click: ['sounds/fx-click.mp3', 0.6],
    pop: ['sounds/fx-click.mp3', 0.45],
    flip: ['sounds/fx-page.mp3', 0.7],
    purr: ['sounds/fx-purr.mp3', 0.7],
    boof: ['sounds/fx-woof.mp3', 0.55],
    yip: ['sounds/fx-yip.mp3', 0.55],
    oink: ['sounds/fx-oink.mp3', 0.5],
    croak: ['sounds/fx-croak.mp3', 0.55],
    beep: ['sounds/fx-beep.mp3', 0.4],
    'bloop-turtle': ['sounds/fx-bloop-turtle.mp3', 0.5],
    'bloop-axolotl': ['sounds/fx-bloop-axolotl.mp3', 0.5],
    chirp: ['sounds/fx-chirp.mp3', 0.55],
    hoot: ['sounds/fx-hoot.mp3', 0.6],
    unlock: ['sounds/fx-unlock.mp3', 0.5],
    /* the dragon: a snarl when tapped, a rumble when held, a roar for a finished book, a growl hello */
    'dragon-tap': ['sounds/fx-dragon-tap.mp3', 0.55],
    'dragon-pet': ['sounds/fx-dragon-pet.mp3', 0.5],
    'dragon-cheer': ['sounds/fx-dragon-cheer.mp3', 0.55],
    'dragon-hi': ['sounds/fx-dragon-hi.mp3', 0.55],
  };
  const bufs = {};
  let started = false;
  const loadAll = () => {
    if (started) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    if (!AC) AC = new C();
    started = true;
    [...new Set(Object.values(FX).map((f) => f[0]))].forEach((url) =>
      fetch(url)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
        .then((b) => new Promise((ok, no) => AC.decodeAudioData(b, ok, no)))
        .then((b) => (bufs[url] = b))
        .catch(() => {}),
    );
  };
  const synth = sfx;
  sfx = function (kind) {
    if (sid('sound') !== 'on') return;
    const f = FX[kind],
      b = f && bufs[f[0]];
    loadAll();
    /* no recording yet: the phone-made one (the owl and the unlock chime borrow the bird's) */
    if (!b)
      return synth(
        kind === 'hoot' || kind === 'unlock'
          ? 'chirp'
          : /^(dragon|yip|oink|croak|bloop|beep)/.test(kind)
            ? 'pop'
            : kind,
      );
    if (AC.state === 'suspended') AC.resume();
    const g = AC.createGain(),
      src = AC.createBufferSource();
    g.gain.value = f[1];
    g.connect(AC.destination);
    src.buffer = b;
    src.connect(g);
    src.start();
  };
  /* the sound a tapped animal makes, for the other animals in the room too (the second animal, your partner's) */
  /* each animal's own sound; the dragon has one per moment: 'tap', 'pet' (held), 'cheer' (a finished book), 'hi' */
  /* shared, so the secret animals (js/48) can add theirs */
  window.ANSFX = {
    cat: 'purr',
    dog: 'boof',
    bird: 'chirp',
    owl: 'hoot',
    fox: 'yip',
    bunny: 'oink',
    hedgehog: 'oink',
    frog: 'croak',
    turtle: 'bloop-turtle',
    axolotl: 'bloop-axolotl',
  };
  window.animalSfx = (pt, dr) => sfx(pt === 'dragon' ? 'dragon-' + (dr || 'tap') : ANSFX[pt] || 'pop');
  /* tapping the animal again and again: its sound plays on the first tap, stays quiet while you keep going,
     and plays once more when you stop */
  const ANIMAL = /^(purr|boof|yip|oink|croak|bloop|beep|chirp|hoot|dragon-)/;
  let lastTap = 0,
    endT = 0;
  const play = sfx;
  sfx = function (kind) {
    if (!ANIMAL.test(kind)) return play(kind);
    const now = Date.now(),
      busy = now - lastTap < 1000;
    lastTap = now;
    clearTimeout(endT);
    if (!busy) return play(kind);
    endT = setTimeout(() => play(kind), 1000);
  };
  /* fetched a few seconds after the app opens, so they're ready for the first tap */
  setTimeout(() => sid('sound') === 'on' && loadAll(), 3000);
}
