/* ---------- more secrets, found by reading:
   · decorations for more popular books, and for genres (5 books read in a genre)
   · secret coat colours for your animal, each from a book
   · "forms" around your animal, like the silver spirit: golden dust, embers, fae shimmer, stardust, shadows
   Each one stays hidden in Customize until you've read a book that unlocks it. ---------- */

/* a "test" that looks like a pattern but counts your books in a genre: lets genre decorations sit with the book ones */
const genreTest = (g, n = 5) => ({
  test: () =>
    books.reduce(
      (c, b) =>
        st(b) === 'read' && typeof bookGenres === 'function' && bookGenres(b).includes(g) ? c + 1 : c,
      0,
    ) >= n,
});
{
  const SHADOW = '<ellipse cx="23" cy="47" rx="14" ry="2.6" fill="rgba(0,0,0,.18)"/>';
  const MORE = [
    /* popular books */
    [
      'greenlight',
      'Green light on the dock',
      /great gatsby|fitzgerald/,
      SHADOW +
        '<path d="M8 47h30" stroke="#6b4a2c" stroke-width="3"/><path d="M23 46V14" stroke="#3b3b3b" stroke-width="2.4"/><circle cx="23" cy="11" r="9" fill="#5fe08a" opacity=".3"/><rect x="19" y="7" width="8" height="8" rx="2" fill="#5fe08a" stroke="#2f2f2f" stroke-width="1.2"/>',
    ],
    [
      'sandworm',
      'Sandworm',
      /\bdune\b|frank herbert|arrakis/,
      '<path d="M4 47q9-7 19-2t19 0v4H4z" fill="#d9b27c"/><path d="M15 46q-2-22 10-30q9-4 11 6" fill="none" stroke="#b88a52" stroke-width="7" stroke-linecap="round"/><circle cx="35" cy="21" r="4.6" fill="#7a4a2a"/><path d="M32 18l-1.5-2M35 16.5v-2.4M38 18l1.5-2M39.5 21h2.2M32 24l-1.5 1.8" stroke="#f3e6cc" stroke-width="1" stroke-linecap="round"/><path d="M17 30q4 1 6-1M18 37q4 1 6-1" stroke="#9c7040" stroke-width="1" fill="none"/>',
    ],
    [
      'rosedome',
      'Rose under glass',
      /little prince|petit prince|saint-exup/,
      '<rect x="11" y="43" width="24" height="5" rx="1.5" fill="#6b4a2c"/><path d="M13 43V24a10 10 0 0 1 20 0v19" fill="#dff0f8" fill-opacity=".35" stroke="#cfe6f2" stroke-width="1.4"/><path d="M23 43V29" stroke="#3f6b35" stroke-width="1.6"/><path d="M23 37q4-2 5 1q-4 1-5-1z" fill="#4e8a3f"/><circle cx="23" cy="26" r="4.2" fill="#c8324a"/><path d="M15 26q1-6 5-8" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>',
    ],
    [
      'apple',
      'Red apple',
      /twilight|new moon|eclipse|breaking dawn|midnight sun|stephenie meyer/,
      SHADOW +
        '<path d="M23 18c-5-4-14-2-14 9c0 10 7 19 14 17c7 2 14-7 14-17c0-11-9-13-14-9z" fill="#b3172a"/><path d="M14 26q1-5 5-6" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55"/><path d="M23 18q0-6 3-9" stroke="#4a2c17" stroke-width="2" fill="none"/><path d="M25 12q6-4 9 0q-5 3-9 0z" fill="#4e8a3f"/>',
    ],
    [
      'vials',
      'Metal vials',
      /mistborn|well of ascension|hero of ages|stormlight|way of kings|brandon sanderson/,
      SHADOW +
        '<rect x="12" y="20" width="6" height="26" rx="3" fill="#cfd8de" fill-opacity=".6" stroke="#8a96a3"/><rect x="20" y="16" width="6" height="30" rx="3" fill="#cfd8de" fill-opacity=".6" stroke="#8a96a3"/><rect x="28" y="22" width="6" height="24" rx="3" fill="#cfd8de" fill-opacity=".6" stroke="#8a96a3"/><path d="M12.5 34h5v9a2.5 2.5 0 0 1-5 0zM20.5 30h5v13a2.5 2.5 0 0 1-5 0zM28.5 36h5v7a2.5 2.5 0 0 1-5 0z" fill="#9aa5ae"/><circle cx="15" cy="38" r=".9" fill="#2b2b2b"/><circle cx="23" cy="35" r=".9" fill="#2b2b2b"/><circle cx="31" cy="40" r=".9" fill="#2b2b2b"/><path d="M12 19h6M20 15h6M28 21h6" stroke="#6b4a2c" stroke-width="2"/>',
    ],
    [
      'tent',
      'Striped circus tent',
      /night circus|erin morgenstern|caraval/,
      SHADOW +
        '<path d="M23 8L6 30h34z" fill="#f4f1ea"/><path d="M23 8L12 30h5.5zM23 8l5.5 22H34z" fill="#26262c"/><path d="M8 30h30v16H8z" fill="#f4f1ea"/><path d="M13 30h5v16h-5zM23 30h5v16h-5zM33 30h5v16h-5z" fill="#26262c"/><path d="M20 46v-9a3 3 0 0 1 6 0v9z" fill="#b3262f"/><path d="M23 8V2l5 2-5 2" fill="#b3262f" stroke="#26262c" stroke-width=".8"/>',
    ],
    [
      'whale',
      'White whale',
      /moby.dick|herman melville/,
      '<path d="M3 47q10-4 20 0t20 0v3H3z" fill="#3c6f9e"/><path d="M8 38c0-9 8-15 18-15c9 0 14 6 14 12c0 6-6 9-14 9H14c-4 0-6-2-6-6z" fill="#eef1f3" stroke="#aab6c0"/><path d="M38 34l6-6v10z" fill="#eef1f3" stroke="#aab6c0"/><circle cx="16" cy="33" r="1.3" fill="#2b2b2b"/><path d="M12 38q5 2 10 0" stroke="#aab6c0" fill="none"/><path d="M22 21q-2-6 0-9M22 21q3-5 6-6" stroke="#8fc3ea" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
    ],
    [
      'balloon',
      'Red balloon',
      /stephen king|\bit\b.*king|pennywise|the shining|pet sematary|carrie/,
      SHADOW +
        '<path d="M23 26q-3 8 1 12t-1 9" stroke="#e9e2d2" stroke-width="1" fill="none"/><ellipse cx="23" cy="15" rx="9.5" ry="11.5" fill="#d1202f"/><path d="M21.5 26.5h3l-1.5 2z" fill="#a3141f"/><path d="M17 10q2-5 6-5" stroke="#fff" stroke-width="1.8" fill="none" opacity=".6"/>',
    ],
    [
      'chest',
      'Treasure chest',
      /treasure island|robert louis stevenson|one piece|pirates/,
      SHADOW +
        '<path d="M8 28h30v18H8z" fill="#8a5a2e"/><path d="M8 28q0-12 15-12t15 12z" fill="#a06a36"/><path d="M8 28h30" stroke="#5c3a1c" stroke-width="2"/><path d="M14 16.6V46M32 16.6V46" stroke="#d9a520" stroke-width="2.4"/><rect x="20.5" y="25" width="5" height="7" rx="1" fill="#f2c230"/><circle cx="17" cy="18" r="1.6" fill="#f2c230"/><circle cx="29" cy="19" r="1.3" fill="#f2c230"/><path d="M23 17l1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2-.3z" fill="#fff6c8"/>',
    ],
    [
      'slippers',
      'Ruby slippers',
      /wizard of oz|wonderful wizard|l\. frank baum|wicked/,
      SHADOW +
        '<path d="M5 45q0-8 7-9q4 0 7 5l3 4z" fill="#c2182f"/><path d="M24 45q0-8 7-9q4 0 7 5l3 4z" fill="#c2182f"/><path d="M5 45h17M24 45h17" stroke="#7e0f1e" stroke-width="2.2"/><path d="M13 39l1 1.4M9 41l1 .8M32 39l1 1.4M28 41l1 .8" stroke="#ffd0d8" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="36" r="2" fill="#ff6b7f"/><circle cx="31" cy="36" r="2" fill="#ff6b7f"/>',
    ],
    [
      'laurel',
      'Laurel wreath',
      /song of achilles|circe|madeline miller|odyssey|iliad|homer/,
      '<rect x="12" y="44" width="22" height="4" rx="1.5" fill="#e9e2d2"/><path d="M23 42c-10-1-15-9-13-20M23 42c10-1 15-9 13-20" fill="none" stroke="#8a7a2a" stroke-width="1.6"/><g fill="#c9a23c"><ellipse cx="11" cy="24" rx="2" ry="4" transform="rotate(-20 11 24)"/><ellipse cx="11.5" cy="31" rx="2" ry="4" transform="rotate(-45 11.5 31)"/><ellipse cx="15" cy="37" rx="2" ry="4" transform="rotate(-70 15 37)"/><ellipse cx="35" cy="24" rx="2" ry="4" transform="rotate(20 35 24)"/><ellipse cx="34.5" cy="31" rx="2" ry="4" transform="rotate(45 34.5 31)"/><ellipse cx="31" cy="37" rx="2" ry="4" transform="rotate(70 31 37)"/></g>',
    ],
    [
      'medallion',
      'Wolf medallion',
      /witcher|sapkowski|blood of elves|last wish|sword of destiny/,
      SHADOW +
        '<path d="M23 3v10" stroke="#8a96a3" stroke-width="1.4" stroke-dasharray="1.6 1"/><circle cx="23" cy="28" r="14" fill="#9aa5ae" stroke="#5f6870" stroke-width="1.6"/><path d="M15 22l3 6-1 5 6 5 6-5-1-5 3-6-5 3h-6z" fill="#4a535b"/><circle cx="20.5" cy="28" r="1" fill="#e2453a"/><circle cx="25.5" cy="28" r="1" fill="#e2453a"/>',
    ],
    /* genres: 5 books read in one */
    [
      'crystal',
      'Crystal ball',
      genreTest('Fantasy'),
      '<path d="M14 47h18l-3-7H17z" fill="#6b4a2c"/><circle cx="23" cy="26" r="14" fill="#8a6fd1" fill-opacity=".55" stroke="#c7b8f0" stroke-width="1.2"/><circle cx="23" cy="26" r="7" fill="#e3d8ff" opacity=".35"/><path d="M14 20q3-6 9-7" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><circle cx="27" cy="29" r="1" fill="#fff"/><circle cx="20" cy="31" r=".7" fill="#fff"/>',
    ],
    [
      'planet',
      'Little planet',
      genreTest('Science fiction'),
      SHADOW +
        '<circle cx="23" cy="25" r="11" fill="#e08a4e"/><path d="M13 21q10 3 20-1M12.5 28q10 3 21-1" stroke="#c46a32" stroke-width="2" fill="none"/><ellipse cx="23" cy="25" rx="19" ry="5" fill="none" stroke="#f2d08a" stroke-width="2" transform="rotate(-14 23 25)"/><circle cx="38" cy="9" r="1.2" fill="#fff6c8"/><circle cx="7" cy="14" r=".9" fill="#fff6c8"/>',
    ],
    [
      'candle',
      'Candlestick',
      genreTest('Mystery', 5),
      SHADOW +
        '<ellipse cx="23" cy="45" rx="10" ry="2.6" fill="#a87c1c"/><path d="M21 44V34h4v10z" fill="#c9a23c"/><path d="M14 35h18" stroke="#c9a23c" stroke-width="2.4" stroke-linecap="round"/><rect x="19" y="16" width="8" height="18" rx="1" fill="#f4efe4"/><path d="M23 16v-2.5" stroke="#2b2b2b" stroke-width="1"/><path d="M23 5q4 4 0 8.5q-4-4.5 0-8.5z" fill="#ffb23e"/><circle cx="23" cy="10" r="7" fill="#ffd77a" opacity=".25"/>',
    ],
    [
      'letters',
      'Love letters',
      genreTest('Romance'),
      SHADOW +
        '<rect x="8" y="26" width="26" height="18" rx="1.5" fill="#f4e6d4" transform="rotate(-8 21 35)"/><rect x="12" y="24" width="26" height="18" rx="1.5" fill="#fbf3e6" stroke="#d9c4a6"/><path d="M12 24l13 10 13-10" fill="none" stroke="#d9c4a6" stroke-width="1.2"/><path d="M25 37s-4-2.4-4-5a2.2 2.2 0 0 1 4-1.2 2.2 2.2 0 0 1 4 1.2c0 2.6-4 5-4 5z" fill="#c8324a"/>',
    ],
    [
      'raven',
      'Raven',
      genreTest('Horror'),
      '<path d="M10 47h26" stroke="#5a3a22" stroke-width="3" stroke-linecap="round"/><path d="M14 44c2-9 6-16 13-17c4 0 6 2 6 5l5 1-5 2c0 6-4 9-10 9z" fill="#26262c"/><path d="M27 27c-2-5 0-10 4-11c-1 4 0 7 2 9" fill="#26262c"/><path d="M14 44l-6 2 7-6" fill="#26262c"/><circle cx="31" cy="30.5" r="1" fill="#e2c94a"/><path d="M20 44l-1 3M24 44l1 3" stroke="#3b3b3b" stroke-width="1.2"/>',
    ],
    [
      'hourglass',
      'Hourglass',
      genreTest('Historical fiction'),
      SHADOW +
        '<path d="M12 5h22M12 46h22" stroke="#6b4a2c" stroke-width="3" stroke-linecap="round"/><path d="M15 6c0 10 6 13 8 19.5c2-6.5 8-9.5 8-19.5zM15 45c0-10 6-13 8-19.5c2 6.5 8 9.5 8 19.5z" fill="#dff0f8" fill-opacity=".4" stroke="#b9ae98"/><path d="M18 11h10l-5 9zM16.5 44c1-5 4-8 6.5-9 2.5 1 5.5 4 6.5 9z" fill="#d9b27c"/><path d="M23 25.5v8" stroke="#d9b27c" stroke-width=".9"/>',
    ],
  ];
  BOOKDECOS.push(...MORE);
  DECOS.push(...MORE);
}

/* ---------- secret coats: a colour for your animal from a book you read ---------- */
const SECRET_COATS = [
  [
    'phoenix',
    'Phoenix',
    /harry potter/,
    { '--cat': '#d2452c', '--cat-st': '#8f2a18', '--cat-eye': '#f2c230' },
  ],
  [
    'mockingjay',
    'Mockingjay',
    /hunger games|catching fire|mockingjay|songbirds and snakes|sunrise on the reaping/,
    { '--cat': '#2b2b31', '--cat-st': '#c9a23c', '--cat-eye': '#f2c230', '--cat-nose': '#c9a23c' },
  ],
  [
    'direwolf',
    'Direwolf',
    /game of thrones|clash of kings|storm of swords|feast for crows|dance with dragons|song of ice and fire|george r\.? ?r\.? martin/,
    { '--cat': '#a9b0b8', '--cat-st': '#6c737c', '--cat-eye': '#f2d64b' },
  ],
  [
    'starlit',
    'Starlit night',
    /court of thorns|court of mist|court of wings|court of frost|court of silver|acotar/,
    { '--cat': '#2c2f5a', '--cat-st': '#16183a', '--cat-eye': '#cfd8ff' },
  ],
  [
    'cheshire',
    'Cheshire',
    /alice'?s adventures|wonderland|looking.glass|lewis carroll|alice au pays/,
    { '--cat': '#b06fc2', '--cat-st': '#6e3f84', '--cat-eye': '#f2d64b' },
  ],
  [
    'golden',
    'Gold',
    /red rising|golden son|morning star|iron gold|dark age|light bringer|pierce brown/,
    { '--cat': '#d9b13b', '--cat-st': '#9c7a1c', '--cat-eye': '#f6e27a' },
  ],
  [
    'desert',
    'Desert sand',
    /\bdune\b|frank herbert|arrakis/,
    { '--cat': '#d9b27c', '--cat-st': '#a87a45', '--cat-eye': '#3f7fe0' },
  ],
  [
    'shadow',
    'Shadow',
    /shadow and bone|siege and storm|ruin and rising|six of crows|crooked kingdom|leigh bardugo/,
    { '--cat': '#3a3540', '--cat-st': '#1e1b24', '--cat-eye': '#c9c2ff' },
  ],
  [
    'seagreen',
    'Sea green',
    /percy jackson|heroes of olympus|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian|rick riordan/,
    { '--cat': '#3ba59a', '--cat-st': '#227066' },
  ],
  [
    'shire',
    'Shire green',
    /lord of the rings|the hobbit|fellowship of the ring|two towers|return of the king|tolkien|seigneur des anneaux/,
    { '--cat': '#6f8f3e', '--cat-st': '#4a6326' },
  ],
];
const coatOk = (id) => {
  const c = SECRET_COATS.find((x) => x[0] === id);
  return !c || readMatch(c[2]);
};
{
  const o = OPTS.find((x) => x.k === 'coat');
  o.i.push(...SECRET_COATS.map(([id, name, , vars]) => [id, name, vars]));
  SECRET_COATS.forEach((c) => Object.keys(c[3]).forEach((v) => ALLV.includes(v) || ALLV.push(v)));
}

/* ---------- forms: something around your animal, like the silver spirit ---------- */
const FORMS = [
  [
    'dust',
    'Golden dust',
    /golden compass|northern lights|subtle knife|amber spyglass|book of dust|his dark materials|philip pullman/,
  ],
  ['embers', 'Embers', /hunger games|catching fire|mockingjay|fourth wing|iron flame|onyx storm|empyrean/],
  [
    'fae',
    'Fae shimmer',
    /court of thorns|court of mist|court of wings|cruel prince|wicked king|queen of nothing|throne of glass|fae/,
  ],
  ['stars', 'Stardust', /stardust|neil gaiman|little prince|petit prince|night circus|starless sea/],
  [
    'shade',
    'Shadows',
    /shadow and bone|siege and storm|ruin and rising|six of crows|crooked kingdom|mistborn|shadow/,
  ],
];
const formsOpen = () => FORMS.reduce((out, f) => (readMatch(f[2]) ? out.concat([f]) : out), []);
const formOn = () => {
  const f = FORMS.find((x) => x[0] === look._form);
  return f && readMatch(f[2]) && sid('pet') !== 'none' ? f[0] : '';
};
{
  const fx = el('i', 'formfx');
  catw.append(fx);
  const paint = () => {
    const on = formOn();
    FORMS.forEach(([k]) => catw.classList.toggle('form-' + k, k === on));
  };
  const al = applyLook;
  applyLook = function () {
    const r = al.apply(this, arguments);
    try {
      paint();
    } catch (e) {}
    return r;
  };
  try {
    paint();
  } catch (e) {}

  /* a new coat or form you just unlocked: told once */
  const SEEN = 'bookshelf-secrets2';
  const cu = checkUnlocks;
  checkUnlocks = async function () {
    const r = await cu.apply(this, arguments);
    try {
      let seen = [];
      try {
        seen = JSON.parse(localStorage.getItem(SEEN) || '[]');
      } catch (e) {}
      const fresh = [...SECRET_COATS, ...FORMS].reduce(
        (out, x) => (!seen.includes(x[0]) && readMatch(x[2]) ? out.concat([x]) : out),
        [],
      );
      if (fresh.length) {
        localStorage.setItem(SEEN, JSON.stringify(seen.concat(fresh.map((x) => x[0]))));
        /* coats have 4 parts (with their colours), forms 3 */
        const { coats, forms } = fresh.reduce(
          (o, x) => (o[x.length === 4 ? 'coats' : 'forms'].push(L(x[1])), o),
          { coats: [], forms: [] },
        );
        if (coats.length) toast('🎨 ' + L('Secret colour for your animal: {n}', { n: coats.join(', ') }));
        if (forms.length)
          setTimeout(
            () =>
              toast(
                '✨ ' +
                  L('A new form for your animal: {n}. Find it in Customize › Animal.', {
                    n: forms.join(', '),
                  }),
              ),
            coats.length ? 3400 : 0,
          );
        try {
          buildPanel();
        } catch (e) {}
      }
    } catch (e) {}
    return r;
  };
}
