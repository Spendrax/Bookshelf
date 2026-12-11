/* ---------- more secret animals, like the dragon: each one is found by reading certain books.
   The first time, a little moment says what you found and asks if it should be your animal (it never switches by
   itself). Once found, they're in Customize › Animal and as the second animal.
   Some are drawn from scratch (unicorn, fae sprite, robot); the others are an animal you know, changed:
   the phoenix and the raven are the bird, the kitsune is the fox (with more tails), the ghost cat is the cat
   and the hellhound pup is the dog. ---------- */
{
  /* the shapes every animal uses: .c coat, .c2 light parts, .d dark parts, .st lines, .eye blinks, .head moves.
     The ones drawn here have their head group and their "pose" group written in already (js/02 adds them to the
     others before this file runs). */
  const head = (origin, svg) =>
    `<g class="head" style="transform-box:view-box;transform-origin:${origin}">${svg}</g>`;
  const line = 'style="stroke:var(--cat-st,var(--a2));stroke-width:.6;stroke-opacity:.5"';

  const UNICORN =
    '<g class="pose unicorn"><ellipse cx="32" cy="54.7" rx="20" ry="2.1" fill="rgba(0,0,0,.16)"/>' +
    '<g class="tail"><path class="c" d="M46 36c6-1 11 3 11 10c0 4-2 7-5 8c1-4 0-8-3-11c-1-2-2-4-3-7z"/></g>' +
    `<rect class="c2" x="40" y="44" width="4.2" height="9.8" rx="1.6" ${line}/><rect class="c2" x="45.4" y="44" width="4.2" height="9.8" rx="1.6" ${line}/>` +
    `<g class="body"><ellipse class="c2" cx="34" cy="40.5" rx="15" ry="9" ${line}/></g>` +
    `<rect class="c2" x="21" y="44" width="4.2" height="9.8" rx="1.6" ${line}/><rect class="c2" x="26.4" y="44" width="4.2" height="9.8" rx="1.6" ${line}/>` +
    '<path class="d" d="M21 52.2h4.2v2.4h-4.2zM26.4 52.2h4.2v2.4h-4.2zM40 52.2h4.2v2.4H40zM45.4 52.2h4.2v2.4h-4.2z"/>' +
    `<path class="c2" d="M19.4 41L21.6 24L30.6 22.4L32 40z" ${line}/>` +
    '<path class="c" d="M26.6 12.6c6 1 9.6 6 8.6 13c-.4 6-2.4 11-4.4 15.4c-1.8-5-3.6-10-4.6-15c-1-5-.6-9.4.4-13.4z"/>' +
    head(
      '25px 30px',
      `<ellipse class="c2" cx="19" cy="21" rx="8.5" ry="7" ${line}/><ellipse class="c2" cx="12" cy="25" rx="5.4" ry="4.4" ${line}/>` +
        '<ellipse cx="11" cy="25.6" rx="3.6" ry="2.6" fill="#f3c6d3" opacity=".5"/><circle cx="8.8" cy="24.6" r=".75" fill="#8a6a7a"/>' +
        '<path class="nose" d="M8.6 27.6q2 1.2 4 .4" fill="none" stroke-width=".8" stroke-linecap="round"/>' +
        `<path class="c2" d="M22.4 15.6l2.6-6.4 1.8 7z" ${line}/><path d="M23.4 14.8l1.5-3.6 1 3.9z" fill="#f3c6d3"/>` +
        '<path d="M18.2 14.4L19.6 2.4l2.8 11.4z" fill="#f2c14a" stroke="#d29a2a" stroke-width=".5" stroke-linejoin="round"/>' +
        '<path d="M18.6 11.6l3-1.4M19 8.4l2.2-1M19.3 5.4l1.4-.7" stroke="#d29a2a" stroke-width=".5" stroke-linecap="round"/>' +
        '<path class="c" d="M16.6 15.4c2-3.4 6.4-4.4 9.6-2.2c-2 0-3.2 2-3.2 4c-2-2-4.2-2.2-6.4-1.8z"/>' +
        '<circle cx="20.4" cy="24" r="1.8" fill="#f0a6c0" opacity=".5"/>' +
        '<g class="eye"><ellipse cx="15.6" cy="20.2" rx="1.8" ry="2.2"/><circle cx="16.2" cy="19.4" r=".7" fill="#fff"/></g>' +
        '<path d="M13.8 18.2l-1.2-.8M14.6 17.6l-.6-1.1" stroke="#333" stroke-width=".5" stroke-linecap="round"/>',
    ) +
    '</g>';

  const WING = 'fill="#d8f3ff" fill-opacity=".6" stroke="#fff" stroke-width=".6"';
  const SPRITE =
    '<g class="pose sprite"><ellipse cx="29" cy="54.7" rx="7" ry="1.6" fill="rgba(0,0,0,.12)"/><g class="gfl">' +
    `<g class="sfwing"><path d="M30 30C38 18 48 18 47 26C46 32 38 32 30 31z" ${WING}/><path d="M30 32C38 34 44 40 40 44C36 46 32 40 30 33z" ${WING}/>` +
    `<path d="M28 30C20 18 10 18 11 26C12 32 20 32 28 31z" ${WING}/><path d="M28 32C20 34 14 40 18 44C22 46 26 40 28 33z" ${WING}/></g>` +
    '<path d="M25.5 45v4.6M32.5 45v4.6" style="stroke:var(--a3)" stroke-width="1.8" stroke-linecap="round" fill="none"/>' +
    '<circle class="d" cx="25.5" cy="50.2" r="1.2"/><circle class="d" cx="32.5" cy="50.2" r="1.2"/>' +
    '<g class="body"><path class="c" d="M24.4 30.6h9.2l4.4 13.4q-9 3-18 0z"/><path class="d" d="M20 44q9 3 18 0l-.6 1.6q-8.4 2.6-16.8 0z" opacity=".6"/></g>' +
    '<path d="M24.6 32.6l-3.8 5.2M33.4 32.6l3.8 5.2" style="stroke:var(--a3)" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
    head(
      '29px 30px',
      '<path class="d" d="M21 24c-1-8 4-12.6 8-12.6s9 4.6 8 12.6c-.6 4-2 6.4-2 6.4H23s-1.4-2.4-2-6.4z"/>' +
        '<path class="c2" d="M22 21.4l-4.8-3.6 5.2.4zM36 21.4l4.8-3.6-5.2.4z"/><circle class="c2" cx="29" cy="22" r="7"/>' +
        '<path class="d" d="M22 20.4c1-5 4-7.2 7-7.2s6 2.2 7 7.2c-3-2-5-3-7-1.2c-2-1.8-5-.8-7 1.2z"/>' +
        '<g class="eye"><ellipse cx="26.4" cy="23" rx="1.1" ry="1.4"/><circle cx="26.8" cy="22.5" r=".45" fill="#fff"/></g>' +
        '<g class="eye"><ellipse cx="31.6" cy="23" rx="1.1" ry="1.4"/><circle cx="32" cy="22.5" r=".45" fill="#fff"/></g>' +
        '<circle cx="24.6" cy="25.2" r="1.2" fill="#f0a6c0" opacity=".6"/><circle cx="33.4" cy="25.2" r="1.2" fill="#f0a6c0" opacity=".6"/>' +
        '<path class="nose" d="M27.8 26.2q1.2.9 2.4 0" fill="none" stroke-width=".7" stroke-linecap="round"/>' +
        '<circle cx="33.6" cy="14.6" r="1.7" fill="#ffd3e8"/><circle cx="33.6" cy="14.6" r=".65" fill="#f6c84a"/>',
    ) +
    '<g class="sfspark"><circle cx="14" cy="14" r=".9" fill="#fff6b0"/><circle cx="45" cy="12" r=".7" fill="#fff6b0"/><circle cx="47" cy="38" r=".8" fill="#fff6b0"/></g>' +
    '</g></g>';

  const SCREEN = 'fill="none" stroke="#5ef0ff" stroke-linecap="round"';
  const ROBOT =
    '<g class="pose robot"><ellipse cx="28" cy="54.7" rx="16" ry="2.1" fill="rgba(0,0,0,.16)"/>' +
    '<rect class="d" x="20" y="46" width="3" height="5"/><rect class="d" x="33" y="46" width="3" height="5"/>' +
    '<rect class="d" x="17" y="50" width="9" height="4.6" rx="2"/><rect class="d" x="30" y="50" width="9" height="4.6" rx="2"/>' +
    '<g class="body"><rect class="d" x="10" y="32" width="5" height="12" rx="2.5"/><rect class="d" x="41" y="32" width="5" height="12" rx="2.5"/>' +
    '<rect class="c" x="14" y="29" width="28" height="19" rx="6"/><rect class="c2" x="20" y="33" width="16" height="10" rx="2"/>' +
    '<circle class="rled" cx="24" cy="38" r="1.6" fill="#ff6b6b"/><circle class="rled" cx="28" cy="38" r="1.6" fill="#ffd54a"/><circle class="rled" cx="32" cy="38" r="1.6" fill="#5ef0a0"/></g>' +
    '<rect class="d" x="25" y="26" width="6" height="4"/>' +
    head(
      '28px 28px',
      '<path class="st" d="M28 8.4V3.6" stroke-width="1.4" fill="none"/><circle class="rlight" cx="28" cy="2.8" r="2" fill="#ff6b6b"/>' +
        '<rect class="d" x="10.5" y="14" width="3" height="7" rx="1.4"/><rect class="d" x="42.5" y="14" width="3" height="7" rx="1.4"/>' +
        '<rect class="c" x="13" y="8" width="30" height="19" rx="5"/><rect x="16" y="11" width="24" height="13" rx="3" fill="#1d2733"/>' +
        /* its screen face: normal, happy (read today) and asleep */
        '<g class="rf-n"><g class="eye"><rect x="20" y="14" width="3.6" height="5" rx="1.6" fill="#5ef0ff"/></g><g class="eye"><rect x="32.4" y="14" width="3.6" height="5" rx="1.6" fill="#5ef0ff"/></g>' +
        `<path d="M25.6 20.6q2.4 1.6 4.8 0" ${SCREEN} stroke-width="1"/></g>` +
        `<g class="rf-h"><path d="M19.8 18.4q2-3.4 4 0M32.2 18.4q2-3.4 4 0" ${SCREEN} stroke-width="1.3"/><path d="M24.8 20q3.2 2.8 6.4 0" ${SCREEN} stroke-width="1.1"/></g>` +
        `<g class="rf-z"><path d="M19.8 17.8h4M32.2 17.8h4" ${SCREEN} stroke-width="1.2"/><path d="M36.4 12.6h2l-2 2.4h2" ${SCREEN} stroke-width=".7"/></g>`,
    ) +
    '</g>';

  /* the animals you know, changed: a different class on the pose group gives each one its glow and colours */
  const restyle = (svg, cls, swap) =>
    Object.entries(swap || {}).reduce(
      (s, [a, b]) => s.split(a).join(b),
      svg.replace('<g class="pose">', '<g class="pose ' + cls + '"><g class="gfl">') + '</g>',
    );
  const PHOENIX = restyle(ANIMALS.bird[1], 'phoenix', {
    /* a tail of flames instead of feathers, and flames on its head */
    [ANIMALS.bird[1].match(/<g class="btail">.*?<\/g>/)[0]]:
      '<g class="btail"><path d="M37 40c8-1 15 2 21 9c-4-.6-7 0-9 2c-1-4-6-7-12-7z" fill="#ffb02e"/>' +
      '<path class="c" d="M37 37c9-3 16-2 22 3c-4 .4-6 2-7 4c-3-4-9-5-15-3z"/><path d="M36 43c6 2 10 6 12 12c-3-2-6-2-8-1c0-4-2-8-4-11z" fill="#ffd25a"/></g>',
    '<g class="bob">':
      '<g class="bob"><path d="M23 9c-1-4 1-7 4-8c-1 3 0 5 2 6c0-2 1-3 3-4c-1 3 0 6-2 8z" fill="#ffb02e"/>',
  });
  const RAVEN = restyle(ANIMALS.bird[1], 'raven', {
    '#f6bd45': '#5a5a63',
    '#d9952a': '#3c3c44',
    '#d69a4a': '#34343a',
    '#f6a56b': 'transparent',
  });
  const GHOST = restyle(ANIMALS.cat[1], 'gcat');
  const HOUND = restyle(ANIMALS.dog[1], 'hound');
  /* the kitsune: the fox with one more tail for every 10 fantasy books read (up to 9), fanned out behind it */
  const FOX = ANIMALS.fox[1],
    FOXTAIL = FOX.match(/<g class="tail">.*?<\/g>/)[0];
  const fantasyRead = () =>
    books.reduce(
      (n, b) =>
        st(b) === 'read' && typeof bookGenres === 'function' && bookGenres(b).includes('Fantasy') ? n + 1 : n,
      0,
    );
  const kitsune = () => {
    const n = Math.min(9, 1 + Math.floor(fantasyRead() / 10));
    let tails = '';
    /* fanned from leaning over its back (-35°) to a little behind (+12°), around the base of the tail */
    for (let i = n - 1; i >= 0; i--)
      tails += `<g style="transform-box:view-box" transform="rotate(${n > 1 ? 12 - (47 * i) / (n - 1) : 0} 41 47)">${FOXTAIL}</g>`;
    return restyle(FOX.replace(FOXTAIL, tails), 'kitsune');
  };

  /* [id, name, colours, how it moves, speed, its sound, the books that bring it, a genre that also does (3 books),
      what you see when it's found] */
  const SECRET = [
    [
      'phoenix',
      'Phoenix',
      '--a:#e8552b;--a2:#a8321b;--a3:#ffd25a',
      'fly',
      0,
      'chirp',
      /phoenix|firebird|fire bird|harry potter|rowling/,
      '',
      '🔥 A little pile of ash on your shelf just burst into flames… a baby phoenix!',
    ],
    [
      'unicorn',
      'Unicorn',
      '--a:#c58fe0;--a2:#8a5ab0;--a3:#fbf8ff',
      'walk',
      60,
      'pop',
      /unicorn|fairy ?tale|once upon a|cinderella|snow white|sleeping beauty|ella enchanted|stardust|beauty and the beast/,
      'Romance+Fantasy',
      '🦄 Something with a sparkly horn is peeking out from behind your books… a unicorn!',
    ],
    [
      'sprite',
      'Fae sprite',
      '--a:#7fd6b5;--a2:#3f9e7c;--a3:#ffe3cf',
      'fly',
      0,
      'pop',
      /\bfae\b|faerie|fairy|fairies|court of thorns|court of mist|court of wings|court of frost|court of silver|cruel prince|wicked king|queen of nothing|folk of the air|sarah j\.? maas|holly black|throne of glass/,
      '',
      '✨ A tiny light is flitting around your room… a fae sprite!',
    ],
    [
      'kitsune',
      'Kitsune',
      '--a:#f6efe2;--a2:#d08a3c;--a3:#ffd9a0',
      'jump',
      130,
      'yip',
      /kitsune|myth|folklore|circe|song of achilles|ariadne|elektra|norse|the poppy war|six crimson cranes|moon goddess|spirited away/,
      '',
      '🦊 A fox with a second tail came to visit… a kitsune! It grows one more tail for every 10 fantasy books you read.',
    ],
    [
      'robot',
      'Little robot',
      '--a:#a9bccf;--a2:#5f7286;--a3:#e3ebf3',
      'walk',
      40,
      'beep',
      /robot|murderbot|all systems red|klara and the sun|android|cyborg|asimov|martha wells/,
      'Science fiction',
      '🤖 Beep boop! A little robot rolled out of your bookshelf.',
    ],
    [
      'ghostcat',
      'Ghost cat',
      '--a:#e6ecf7;--a2:#9aa9c4;--a3:#ffffff',
      'fly',
      0,
      'purr',
      /ghost|haunt|gothic|stephen king|shirley jackson|dracula|frankenstein|hill house|coraline|graveyard book/,
      'Horror',
      '👻 Something see-through is purring in the corner… a ghost cat!',
    ],
    [
      'raven',
      'Raven',
      '--a:#2c2c35;--a2:#17171d;--a3:#4c4c5c',
      'fly',
      0,
      'chirp',
      /six of crows|crooked kingdom|shadow and bone|siege and storm|ruin and rising|king of scars|rule of wolves|leigh bardugo|raven|edgar allan poe/,
      '',
      '🪶 A raven landed on your window sill… Keep an eye on your shiny things!',
    ],
    [
      'hellhound',
      'Hellhound pup',
      '--a:#2b2727;--a2:#141111;--a3:#3d3535',
      'walk',
      70,
      'boof',
      /percy jackson|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian|rick riordan|heroes of olympus/,
      '',
      '🐾 A big black puppy with glowing eyes followed you home… a hellhound pup!',
    ],
  ];
  const DRAW = {
    unicorn: UNICORN,
    sprite: SPRITE,
    robot: ROBOT,
    phoenix: PHOENIX,
    raven: RAVEN,
    ghostcat: GHOST,
    hellhound: HOUND,
  };
  /* where hats and outfits go: the ones built on an animal you know use that animal's places */
  const LIKE = { phoenix: 'bird', raven: 'bird', kitsune: 'fox', ghostcat: 'cat', hellhound: 'dog' };
  const OWN = {
    unicorn: [
      [21, 12.5, 0.75, 0],
      [25.5, 31, 0.75, 0],
    ],
    sprite: [
      [29, 13.5, 0.55, 0],
      [29, 31.5, 0.55, 0],
    ],
    robot: [
      [28, 9, 0.9, 0],
      [28, 30, 0.9, 0],
    ],
  };
  /* these keep their own colours (a blue raven or an orange ghost would look wrong): the Colour choice is hidden
     for them and doesn't reach their drawing. The phoenix (flames), unicorn (mane), sprite (dress) and robot can be
     recoloured. */
  const OWNCOLOUR = ['kitsune', 'ghostcat', 'raven', 'hellhound'];
  const cf = coatFree;
  coatFree = (id) => !OWNCOLOUR.includes(id) && cf(id);
  const petOpts = OPTS.find((o) => o.k === 'pet').i;
  SECRET.forEach(([id, name, colours, way, speed, sound]) => {
    ANIMALS[id] = [
      colours +
        (OWNCOLOUR.includes(id)
          ? ';--cat:initial;--cat-st:initial;--cat-eye:initial;--cat-nose:initial'
          : ''),
      DRAW[id] || '',
    ];
    if (id === 'kitsune') Object.defineProperty(ANIMALS.kitsune, 1, { get: kitsune });
    petOpts.splice(petOpts.length - 1, 0, [id, name, {}]);
    PETNAME[id] = [name.toLowerCase(), '✨'];
    PETWAY[id] = way;
    if (speed) PETSPEED[id] = speed;
    PETHEAD[id] = LIKE[id] ? PETHEAD[LIKE[id]] : OWN[id][0];
    PETBODY[id] = LIKE[id] ? PETBODY[LIKE[id]] : OWN[id][1];
    ANSFX[id] = sound;
  });

  /* found = a book brought it once (kept in goals, so it comes back with a backup) */
  const found = () => (Array.isArray(goals.secretPets) ? goals.secretPets : []);
  const pOk = petOk;
  petOk = (id) => (SECRET.some((s) => s[0] === id) ? found().includes(id) : pOk(id));
  /* a genre brings it after 3 books ("Romance+Fantasy": books that are both, romantasy) */
  const inGenre = (b, g) =>
    st(b) === 'read' &&
    typeof bookGenres === 'function' &&
    g.split('+').every((x) => bookGenres(b).includes(x));
  const genreBook = (g) =>
    g && books.filter((b) => inGenre(b, g)).length >= 3 ? books.find((b) => inGenre(b, g)) : null;
  const bookFor = (rx, g) =>
    books.find(
      (b) =>
        (st(b) === 'read' || (b.reads || []).some((r) => r.finished)) &&
        rx.test([b.title, b.series, b.author].join(' ').toLowerCase()),
    ) || genreBook(g);

  /* one find at a time: several books on your shelves can bring several animals, they come one after the other */
  const checkNew = () => {
    if (partnerCopy.on) return;
    for (const [id, , , , , , rx, g, msg] of SECRET) {
      if (found().includes(id)) continue;
      const b = bookFor(rx, g);
      if (!b) continue;
      goals.secretPets = found().concat(id);
      saveGoals();
      unlockQ = unlockQ.then(async () => {
        while (typeof askDone === 'function') await new Promise((r) => setTimeout(r, 800));
        try {
          sfx('unlock');
        } catch (e) {}
        const yes = await ask(L(msg), L('Make it my animal'), L('Not now'), () =>
          el(
            'p',
            'sub',
            L('Because you read “{t}”. You’ll find it with the other animals in Customize › Animal.', {
              t: b.title,
            }),
          ),
        );
        if (yes) {
          look.pet = id;
          /* in its own colours first (a colour picked for another animal would turn the phoenix blue) */
          look.coat = 'def';
          czSaveLook();
          try {
            applyLook();
            moveCat();
            buildPanel();
          } catch (e) {}
        }
      });
      return;
    }
  };
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      checkNew();
    } catch (e) {}
    return r;
  };

  /* the raven takes a shiny decoration now and then (only for show: nothing is changed or saved),
     and gives it back when you tap it */
  let loot = null;
  const petName = () => (look.petName || '').trim() || L('The raven');
  const giveBack = (quiet) => {
    if (!loot) return;
    loot.classList.remove('stolen');
    loot = null;
    if (!quiet) toast('✨ ' + L('{name} gave it back.', { name: petName() }));
  };
  window.ravenSteal = () => {
    if (loot && (!loot.isConnected || sid('pet') !== 'raven')) giveBack(true);
    if (loot || sid('pet') !== 'raven' || view !== 'room' || document.hidden) return false;
    const ds = [...document.querySelectorAll('#roomv .pdeco:not(.stolen)')];
    if (!ds.length) return false;
    loot = ds[Math.floor(Math.random() * ds.length)];
    loot.classList.add('stolen');
    toast('🪶 ' + L('{name} took something shiny! Tap it to get it back.', { name: petName() }));
    return true;
  };
  setInterval(() => Math.random() < 0.3 && ravenSteal(), 60000);
  document.querySelector('.cat').addEventListener('click', () => giveBack(false));

  /* the room was first drawn before these animals existed: draw it again, so a secret animal you chose is there */
  try {
    applyLook();
  } catch (e) {}
}
