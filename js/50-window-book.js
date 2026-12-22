/* ---------- the window shows the book you're reading: its world takes over the view (behind the clouds and the
   weather, in front of the sun and moon), and goes dark with the sky at night.
   Red Rising: the red dunes of Mars and a domed city. Harry Potter: the castle over the lake. Percy Jackson: the camp
   by the sea. The Hunger Games: the arena's forest and the Cornucopia. Fourth Wing: the mountains, with a dragon.
   Project Hail Mary: space. Dungeon Crawler Carl: the dungeon's mouth. Any other book: hills in its own colour.
   The book is the one you started last among those you're reading. Your partner's window shows theirs. ---------- */
{
  /* drawings fill the inside of the window (132 × 192); the ground is in the lower half, under the crossbar */
  const pines = (y, h, fill) => {
    let d = `M0 192V${y}`;
    for (let x = 0; x <= 132; x += 8) d += `L${x + 4} ${y - h + ((x * 7) % 5)}L${x + 8} ${y}`;
    return `<path d="${d}V192z" fill="${fill}"/>`;
  };
  const SCENES = [
    [
      /red rising|golden son|morning star|iron gold|dark age|light bringer|pierce brown/,
      '#c4472c',
      '<circle cx="96" cy="44" r="6" fill="#f1d3c0" opacity=".8"/><path d="M0 150Q30 132 60 146T132 138V192H0z" fill="#9c3220"/>' +
        '<path d="M34 150V126h4v24M44 150V132h3v18M27 150V138h3v12" fill="#6b1e14"/>' +
        '<path d="M16 150A24 18 0 0 1 66 150z" fill="rgba(255,220,200,.22)" stroke="#f3b9a0" stroke-width=".7"/>' +
        '<path d="M0 168Q40 152 80 166T132 160V192H0z" fill="#7a2416"/>',
    ],
    [
      /harry potter|hogwarts|rowling/,
      '',
      '<path d="M0 150L22 120L40 140L62 110L84 138L104 118L132 146V192H0z" fill="#3a4658"/>' +
        '<g fill="#232b38"><path d="M46 128h50v32H46zM50 108h8v30h-8zM66 100h10v40H66zM84 114h7v26h-7z"/>' +
        '<path d="M48 108L54 94L60 108zM64 100L71 82L78 100zM82 114L87.5 102L93 114z"/></g>' +
        '<g fill="#ffd77a"><rect x="69.5" y="110" width="2" height="3"/><rect x="72" y="120" width="2" height="3"/><rect x="53" y="118" width="2" height="3"/>' +
        '<rect x="86.6" y="124" width="2" height="3"/><rect x="60" y="138" width="2" height="3"/><rect x="80" y="140" width="2" height="3"/></g>' +
        '<path d="M0 158Q66 152 132 158V192H0z" fill="#34506e"/>',
    ],
    [
      /percy jackson|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian|heroes of olympus|riordan/,
      '',
      '<path d="M0 146Q34 124 70 142T132 134V192H0z" fill="#5b8a44"/>' +
        '<path d="M26 118L35 142H17z" fill="#2f5a2e"/><path d="M25 142h2v6h-2z" fill="#5a3a22"/>' +
        '<g fill="#efe8d8"><path d="M68 128L90 118L112 128zM70 128h40v3H70zM68 145h44v3H68z"/>' +
        '<path d="M73 131h2.4v14H73zM80 131h2.4v14H80zM87 131h2.4v14H87zM94 131h2.4v14H94zM101 131h2.4v14h-2.4zM107 131h2.4v14h-2.4z"/></g>' +
        '<path d="M0 164Q66 158 132 164V192H0z" fill="#4d86b3"/>',
    ],
    [
      /hunger games|catching fire|mockingjay|songbirds and snakes|sunrise on the reaping|suzanne collins/,
      '#3b5d3a',
      pines(150, 20, '#2f4a2c') +
        '<ellipse cx="66" cy="166" rx="44" ry="11" fill="#8a9b5a"/>' +
        '<path d="M52 164C56 150 78 148 86 158C80 156 70 158 66 166z" fill="#c9a23a"/>' +
        pines(192, 22, '#1f331e'),
    ],
    [
      /fourth wing|iron flame|onyx storm|empyrean|rebecca yarros/,
      '#56607a',
      '<path d="M0 150L16 116L26 132L42 96L58 128L70 110L88 138L104 104L120 128L132 120V192H0z" fill="#4b5160"/>' +
        '<path d="M42 96L37 106L42 103L47 108zM104 104L99 113L104 110L108 115z" fill="#e8edf3"/>' +
        '<path d="M96 150V124h6v-6h4v6h6v-8h4v8h2v26z" fill="#2a2e37"/>' +
        '<path d="M30 64L40 59L46 50L49 58L58 55L50 62L46 67L40 64z" fill="#1c1f26"/><path d="M40 64L33 70" stroke="#1c1f26" stroke-width="1.4"/>' +
        '<path d="M0 170Q50 160 132 170V192H0z" fill="#363a45"/>',
    ],
    [
      /project hail mary|andy weir|the martian/,
      '#0a0f2a',
      '<g fill="#fff"><circle cx="14" cy="24" r=".8"/><circle cx="40" cy="12" r=".6"/><circle cx="70" cy="30" r=".7"/><circle cx="112" cy="18" r=".8"/>' +
        '<circle cx="24" cy="70" r=".6"/><circle cx="60" cy="90" r=".7"/><circle cx="120" cy="96" r=".6"/><circle cx="8" cy="120" r=".7"/><circle cx="100" cy="150" r=".6"/></g>' +
        '<circle cx="96" cy="62" r="14" fill="#c98a4a"/><ellipse cx="96" cy="62" rx="24" ry="5" fill="none" stroke="#e8c48a" stroke-width="1.6" transform="rotate(-18 96 62)"/>' +
        '<path d="M24 136h34l6 4-6 4H24z" fill="#cfd6e0"/><path d="M30 126h4v28h-4zM46 128h3v24h-3z" fill="#6f87a8"/>' +
        '<circle cx="22" cy="140" r="2.4" fill="#ffb347" opacity=".9"/>',
    ],
    [
      /dungeon crawler|matt dinniman|carl's doomsday|gate of the feral gods|butcher's masquerade|bedlam bride|parade of horribles/,
      '#2b2230',
      '<path d="M0 192V100H132V192z" fill="#7d7168"/>' +
        '<path d="M0 112h132M0 128h36M96 128h36M0 144h36M96 144h36M0 160h36M96 160h36M0 176h36M96 176h36M18 100v12M60 100v12M110 100v12M14 128v16M120 128v16M22 144v16M112 144v16M10 160v16M122 160v16" stroke="#4a413c" stroke-width="1.4"/>' +
        '<path d="M30 192V124A36 36 0 0 1 102 124V192H94V124A28 28 0 0 0 38 124V192z" fill="#a39586" stroke="#4a413c" stroke-width="1"/>' +
        '<path d="M38 192V124A28 28 0 0 1 94 124V192z" fill="#140f14"/>' +
        '<path d="M42 192v-8h48v8zM46 184v-7h40v7zM50 177v-6h32v6z" fill="#5d534c" stroke="#2a2422" stroke-width=".8"/>' +
        '<path d="M16 134h4v13h-4zM112 134h4v13h-4z" fill="#5a3a22"/>',
      /* the torches, their light on the stones, and the System's message */
      '<defs><radialGradient id="blglow"><stop offset="0" stop-color="#ffb24a" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="18" cy="129" r="25" fill="url(#blglow)"/><circle cx="114" cy="129" r="25" fill="url(#blglow)"/>' +
        '<g class="blflame"><path d="M18 118c5 6 5 9 4 13a4.4 4.4 0 0 1-8 0c-1-4 1-7 4-13z" fill="#ff8a1f"/><path d="M18 125c2.4 3 2.4 5 1.6 7a2 2 0 0 1-3.2 0c-.8-2 0-4 1.6-7z" fill="#ffe08a"/></g>' +
        '<g class="blflame"><path d="M114 118c5 6 5 9 4 13a4.4 4.4 0 0 1-8 0c-1-4 1-7 4-13z" fill="#ff8a1f"/><path d="M114 125c2.4 3 2.4 5 1.6 7a2 2 0 0 1-3.2 0c-.8-2 0-4 1.6-7z" fill="#ffe08a"/></g>' +
        '<rect x="76" y="50" width="44" height="22" rx="2" fill="rgba(40,110,220,.6)" stroke="#9cd2ff" stroke-width="1.2"/>' +
        '<path d="M81 57h30M81 62h34M81 67h20" stroke="#e6f4ff" stroke-width="1.6"/>',
    ],
  ];
  /* any other book: two hills in darker shades of its colour, under a sky tinted with it */
  const shade = (hex, f) => {
    const n = parseInt((hex || '#777777').replace('#', '').slice(0, 6), 16) || 0x777777,
      c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * f));
    return `rgb(${c.join(',')})`;
  };
  const sceneFor = (b) => {
    const t = [b.title, b.series, b.author].join(' ').toLowerCase(),
      s = SCENES.find(([rx]) => rx.test(t));
    if (s) return [s[1], s[2], s[3]];
    return [
      b.color || '',
      `<path d="M0 150Q40 128 80 146T132 140V192H0z" fill="${shade(b.color, 0.62)}"/>` +
        `<path d="M0 168Q50 154 100 166T132 162V192H0z" fill="${shade(b.color, 0.42)}"/>`,
    ];
  };
  /* the book: the one you started last among those you're reading */
  const current = (list) =>
    list
      .filter((b) => st(b) === 'reading')
      .sort((a, b) => String(b.started || '').localeCompare(String(a.started || '')))[0];

  const paint = (w, list) => {
    const sky = w && w.querySelector('.sky');
    if (!sky) return;
    const b = current(list),
      old = sky.querySelector('.bookland');
    if (!b) return old && old.remove();
    const key = [b.title, b.color].join('|');
    let land = old;
    if (!land) {
      land = document.createElement('div');
      land.className = 'bookland';
      land.setAttribute('aria-hidden', 'true');
      const orb = sky.querySelector('.orb');
      orb ? orb.after(land) : sky.prepend(land);
    }
    if (land.dataset.key !== key) {
      const [tint, art, lit] = sceneFor(b),
        svg = (x, c) =>
          `<svg class="${c}" viewBox="0 0 132 192" preserveAspectRatio="xMidYMax slice">${x}</svg>`;
      land.dataset.key = key;
      land.style.setProperty('--bltint', tint || 'transparent');
      /* what gives its own light (torches…) is drawn apart, so the night doesn't dim it */
      land.innerHTML = svg(art, 'blart') + (lit ? svg(lit, 'bllit') : '');
    }
    /* dark with the sky: night by the real sun, or a night sky picked in Customize */
    const sky1 = getComputedStyle(w).getPropertyValue('--sky1').trim();
    land.classList.toggle('dark', w.dataset.phase === 'night' || (/^#/.test(sky1) && lum(sky1) < 70));
  };
  const mine = () => !partnerCopy.on && paint($('win'), books);
  const rn = render;
  render = function () {
    const r = rn.apply(this, arguments);
    try {
      mine();
    } catch (e) {}
    return r;
  };
  /* the partner's room is a copy of yours: their window gets their book */
  const rp = renderPartner;
  renderPartner = function () {
    const r = rp.apply(this, arguments);
    try {
      PRV.querySelectorAll('.bookland').forEach((x) => x.remove());
      if (partnerData && partnerData.books) paint(PRV.querySelector('.window'), partnerData.books);
    } catch (e) {}
    return r;
  };
  /* the sky changes with the time of day */
  setInterval(() => {
    try {
      mine();
    } catch (e) {}
  }, 300000);
  try {
    mine();
  } catch (e) {}
}
