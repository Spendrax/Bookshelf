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
  /* the phoenix: drawn on its own, a long-legged firebird with a crest of flames, a tail of three long flame
     feathers and embers drifting up from it */
  const PHOENIX =
    '<g class="pose phx"><ellipse cx="30" cy="54.7" rx="13" ry="1.9" fill="rgba(0,0,0,.16)"/>' +
    '<g class="tail"><path d="M36 40C46 40 54 44 59 52C53 49 48 48 44 49C42 45 39 42 36 40z" fill="#ffb02e"/>' +
    '<path class="c" d="M35 37C46 34 55 36 60 42C54 41 49 42 46 44C43 40 39 38 35 37z"/>' +
    '<path d="M36 42C42 46 46 51 47 56C44 53 41 52 38 52C38 48 37 45 36 42z" fill="#ffd25a"/>' +
    '<path d="M44 38.6C49 38.4 53 39.4 56 41.4M42 43.4C46 44.6 50 46.8 53 49.6" stroke="#ffe7a0" stroke-width=".5" fill="none" opacity=".7"/></g>' +
    '<path d="M27.6 45.4v7.8M32 45.4v7.8" stroke="#8a3a12" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M25.8 53.4h3.6M30.2 53.4h3.6" stroke="#8a3a12" stroke-width="1.2" stroke-linecap="round"/>' +
    '<g class="body"><path class="c" d="M18 30C18 22 26 20 32 26C38 31 40 38 37 43C34 47 24 48 20 44C17 40 17 35 18 30z"/>' +
    '<path class="c2" d="M20 33C21 40 25 45 31 45.4C26 43 23 38 22.4 31.6z"/>' +
    '<path class="d" d="M25 30C32 26 41 28 45 34C41 33 39 35 40 38C37 36 35 38 35 41C32 38 29 38 27 39C25 36 24 33 25 30z"/>' +
    '<path d="M28 31.6C32 30.4 37 31.4 40.6 34M27.6 35C30.6 34.4 33.4 35 35.4 37" stroke="#ffd25a" stroke-width=".6" fill="none" opacity=".75"/></g>' +
    head(
      '22px 27px',
      '<path d="M19.4 12.4C18 7.6 20 3.4 24 1.2C23 4.2 24 7 26.2 8.2C26 5.2 28 3 31 2C29.2 5 29.2 9 26.4 12.4z" fill="#ffb02e"/>' +
        '<path class="c" d="M17.2 13.4C15.2 9.4 16 5.4 19.2 3.2C19 6.4 20.2 9.2 22.4 11.2z"/>' +
        '<path class="c" d="M16 24C14 28 18 31 22 30.6L25 27L23 20z"/><circle class="c" cx="18.4" cy="19" r="7"/>' +
        '<path d="M11.8 17.8C9 18.6 7.6 20.8 8.2 23.2C9.4 21.6 11.2 21.4 12.8 21.6z" fill="#f2c14a" stroke="#b8862a" stroke-width=".4" stroke-linejoin="round"/>' +
        '<path d="M18.4 17.2C20.2 16.4 22.4 16.8 24 18.6" stroke="#ffd25a" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
        '<g class="eye"><circle cx="16.4" cy="17.8" r="1.7" fill="#2a1408"/><circle cx="17" cy="17.2" r=".6" fill="#fff"/></g>',
    ) +
    '<g class="phem"><circle cx="52" cy="38" r=".8" fill="#ffd25a"/><circle cx="57" cy="45" r=".6" fill="#ffb02e"/><circle cx="47" cy="50" r=".7" fill="#ffd25a"/></g>' +
    '</g>';
  const RAVEN = restyle(ANIMALS.bird[1], 'raven', {
    '#f6bd45': '#5a5a63',
    '#d9952a': '#3c3c44',
    '#d69a4a': '#34343a',
    '#f6a56b': 'transparent',
  });
  const GHOST = restyle(ANIMALS.cat[1], 'gcat');
  /* the hellhound pup: drawn on its own, a chunky black puppy with huge paws, a spiky ridge, little horns,
     floppy ears and a tail tipped with embers, and glowing eyes */
  const EMBER = '#ff7a1a';
  const HOUND =
    '<g class="pose hound"><ellipse cx="31" cy="54.7" rx="19" ry="2.1" fill="rgba(0,0,0,.18)"/>' +
    `<g class="tail"><path class="c" d="M45 41C50 40 54 35 53 28C55 30 57 34 56 38C55 43 50 46 45 45z"/><path d="M53 28.4C52 24.4 54 21.4 57 20.4C56 23.4 57 26.4 56 29.4z" fill="${EMBER}"/></g>` +
    '<rect class="d" x="40.4" y="42" width="6.4" height="10" rx="2"/><ellipse class="d" cx="43.8" cy="52.8" rx="4.4" ry="2.3"/>' +
    '<rect class="d" x="27.4" y="43" width="6" height="9" rx="2"/><ellipse class="d" cx="30.4" cy="52.8" rx="4.2" ry="2.2"/>' +
    '<g class="body"><path class="c" d="M25 33.4l1.6-4 2.2 3 1.8-4 2.2 3 1.8-4 2.2 3 1.8-3.4 2 3 1.8-2.2 1.6 3.4z"/>' +
    '<ellipse class="c" cx="35" cy="40" rx="13.4" ry="9.6"/><path d="M27 44.6q6 3 13 1" stroke="' +
    EMBER +
    '" stroke-width=".7" fill="none" opacity=".5"/></g>' +
    '<rect class="c" x="34.4" y="42" width="6.6" height="10" rx="2"/><ellipse class="c" cx="37.8" cy="52.8" rx="4.8" ry="2.5"/>' +
    '<rect class="c" x="20.6" y="42" width="7" height="10" rx="2"/><ellipse class="c" cx="23.6" cy="52.8" rx="5.2" ry="2.6"/>' +
    '<path d="M20.4 53.6v-1.4M23.2 54v-1.6M26 53.6v-1.4M34.6 53.6v-1.4M37.6 54v-1.6" stroke="#0c0a0a" stroke-width=".6" stroke-linecap="round"/>' +
    head(
      '21px 34px',
      '<path class="d" d="M12 18.4C13 13.4 17 12.4 19 15.4z"/><ellipse class="c" cx="18" cy="26" rx="11" ry="10"/>' +
        '<path d="M14.6 17.6l1-4.2 2.2 3.8zM21.4 16.4l2-3.8 1.2 4.2z" fill="#5a2a1a"/>' +
        '<ellipse class="c2" cx="10.6" cy="30" rx="6.2" ry="4.6"/><ellipse cx="6.4" cy="28.4" rx="2.1" ry="1.6" fill="#0c0a0a"/>' +
        '<path d="M7 32q3 2.4 6 .4" stroke="#0c0a0a" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M9.4 32.8q1.6 4.4 3.4.2z" fill="#e46a78"/>' +
        '<g class="eye"><ellipse cx="12.6" cy="24.4" rx="1.9" ry="2.2"/><circle cx="12.9" cy="23.9" r=".55" fill="#fff3c0"/></g>' +
        '<g class="eye"><ellipse cx="19" cy="24" rx="2" ry="2.3"/><circle cx="19.3" cy="23.5" r=".6" fill="#fff3c0"/></g>' +
        '<path class="d" d="M22 17C26 14 31 16 31 21C31 26 28 30 25 31C25 26 24 21 22 17z"/>' +
        `<path d="M25 31C26 29 28 28 29.6 28C28.6 30 27 31.4 25 31z" fill="${EMBER}" opacity=".85"/>`,
    ) +
    '<g class="hhsmoke"><circle cx="30" cy="29" r="1.4" fill="#6a6262" opacity=".5"/><circle cx="38" cy="28" r="1.1" fill="#6a6262" opacity=".45"/></g>' +
    '</g>';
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
      /chamber of secrets|phoenix|firebird|fire bird/,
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
      /battle of the labyrinth/,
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
  const LIKE = { raven: 'bird', kitsune: 'fox', ghostcat: 'cat' };
  const OWN = {
    phoenix: [
      [19.4, 12.6, 0.6, 0],
      [22, 27, 0.6, 0],
    ],
    hellhound: [
      [18.6, 17.4, 0.95, 0],
      [24.6, 34.6, 0.9, 0],
    ],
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
