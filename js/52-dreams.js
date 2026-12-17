/* ---------- your animal's dreams: once a day, a little while after it wakes up from a nap of a few minutes or more,
   it tells you what it dreamed, mixing two books you've read (and their heroes, for the series it knows). ---------- */
{
  /* the hero of a book, for series it knows (from the title, series or author) */
  const HEROES = [
    [/red rising|golden son|morning star|iron gold|dark age|light bringer/, 'Darrow'],
    [/harry potter/, 'Harry'],
    [
      /percy jackson|lightning thief|sea of monsters|titan'?s curse|battle of the labyrinth|last olympian/,
      'Percy',
    ],
    [/sunrise on the reaping/, 'Haymitch'],
    [/hunger games|catching fire|mockingjay/, 'Katniss'],
    [/fourth wing|iron flame|onyx storm/, 'Violet'],
    [/project hail mary/, 'Rocky'],
    [/the martian/, 'Mark Watney'],
    [
      /dungeon crawler|carl's doomsday|feral gods|butcher's masquerade|bedlam bride|parade of horribles/,
      'Princess Donut',
    ],
    [/court of thorns|court of mist|court of wings|court of frost|court of silver/, 'Feyre'],
    [
      /throne of glass|crown of midnight|heir of fire|queen of shadows|empire of storms|kingdom of ash/,
      'Aelin',
    ],
    [/six of crows|crooked kingdom/, 'Kaz'],
    [/the hobbit/, 'Bilbo'],
  ];
  const heroOf = (b) => {
    const t = [b.title, b.series].join(' ').toLowerCase(),
      h = HEROES.find(([rx]) => rx.test(t));
    return h ? h[1] : '';
  };
  /* two different read books, not from the same series */
  const pick = () => {
    const read = books.filter((b) => st(b) === 'read' && b.title);
    if (read.length < 2) return null;
    const a = read[Math.floor(Math.random() * read.length)],
      others = read.filter(
        (b) => b !== a && !(a.series && b.series === a.series) && !(heroOf(a) && heroOf(b) === heroOf(a)),
      ),
      b = others[Math.floor(Math.random() * others.length)];
    return b ? [a, b] : null;
  };
  const dreamText = () => {
    const p = pick();
    if (!p) return '';
    const [A, B] = p,
      a = heroOf(A),
      b = heroOf(B);
    const all = [
      [L('I dreamed I fell asleep on “{B}” and woke up inside “{A}”.'), true],
      [L('I dreamed “{A}” had a different ending. I forgot it when I woke up.'), true],
      [L('I dreamed {a} came over to borrow “{B}”. They never gave it back.'), !!a],
      [L('I dreamed {a} sat on our rug and read “{B}” out loud to me.'), !!a],
      [L('I dreamed {a} and {b} were on the same team. It went… badly.'), !!(a && b)],
    ].reduce((o, [t, ok]) => (ok ? o.concat(t) : o), []);
    return all[Math.floor(Math.random() * all.length)]
      .replace('{A}', A.title)
      .replace('{B}', B.title)
      .replace('{a}', a)
      .replace('{b}', b);
  };

  let fellAsleep = 0;
  new MutationObserver(() => {
    const sleeping = catw.classList.contains('sleeping');
    if (sleeping && !fellAsleep) fellAsleep = Date.now();
    if (sleeping || !fellAsleep) return;
    const slept = Date.now() - fellAsleep;
    fellAsleep = 0;
    const today = new Date().toDateString();
    if (slept < 3 * 60000 || goals.dreamDay === today || partnerCopy.on) return;
    /* a little after waking, unless it's already saying something */
    setTimeout(() => {
      if (catw.classList.contains('sleeping') || catw.querySelector('.psay') || document.hidden) return;
      const t = dreamText();
      if (!t) return;
      goals.dreamDay = today;
      saveGoals();
      const b = el('b', 'psay dreamsay', '💭 ' + t);
      catw.append(b);
      setTimeout(() => b.remove(), 8000);
    }, 4500);
  }).observe(catw, { attributes: true, attributeFilter: ['class'] });
  window.petDream = dreamText;
}
