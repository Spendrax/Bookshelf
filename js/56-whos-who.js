/* ---------- who's who: your own list of characters, one line each, for a book or its whole series.
   Opened from the book's card, or with 👥 beside the reading timer while you read. Only you write in it, so it never
   spoils anything. Each character is kept on the book where you added it (b.cast = [{ n, x, at }]), so it's in your
   backups; a series shows the characters of all its books. It isn't shared with your partner. ---------- */
{
  const norm = (s) =>
    String(s || '')
      .trim()
      .toLowerCase();
  const family = (b) => (b.series ? books.filter((x) => norm(x.series) === norm(b.series)) : [b]);
  const castOf = (b) =>
    family(b)
      .reduce((o, k) => o.concat((k.cast || []).map((c) => ({ c, k }))), [])
      .sort((x, y) => x.c.n.localeCompare(y.c.n, lang));

  async function open(b) {
    const box = el('div', 'castbox'),
      find = el('input'),
      list = el('ul', 'castlist'),
      name = el('input'),
      line = el('input'),
      add = el('button', 'fbtn');
    let editing = null;
    find.type = 'search';
    find.placeholder = L('Find a character');
    name.maxLength = 60;
    name.placeholder = L('Name');
    line.maxLength = 200;
    line.placeholder = L('Who are they?');
    add.type = 'button';
    [find, name, line].forEach((i) => i.setAttribute('aria-label', i.placeholder));

    const draw = () => {
      const all = castOf(b),
        q = norm(find.value);
      find.hidden = all.length < 8;
      add.textContent = L(editing ? 'Save' : '+ Add');
      list.replaceChildren(
        ...all.reduce((out, { c, k }) => {
          if (q && !norm(c.n + ' ' + c.x).includes(q)) return out;
          const li = el('li'),
            t = el('button', 'castrow'),
            rm = el('button', 'castx', '✕');
          t.type = rm.type = 'button';
          t.append(el('b', '', c.n), el('span', '', c.x));
          if (k !== b) t.append(el('small', '', k.title));
          t.onclick = () => {
            editing = c;
            name.value = c.n;
            line.value = c.x;
            draw();
            line.focus();
          };
          rm.setAttribute('aria-label', L('Remove {t}', { t: c.n }));
          rm.onclick = () => {
            k.cast = k.cast.filter((x) => x !== c);
            if (editing === c) editing = null;
            store();
            draw();
          };
          li.append(t, rm);
          return out.concat(li);
        }, []),
      );
      if (!all.length)
        list.append(el('li', 'sub', L('Nobody yet. Add someone the moment you think “wait, who’s that?”')));
    };
    const save = () => {
      const n = name.value.trim(),
        x = line.value.trim();
      if (!n) return name.focus();
      if (editing) Object.assign(editing, { n, x });
      else b.cast = (b.cast || []).concat({ n, x, at: Date.now() });
      editing = null;
      name.value = line.value = '';
      store();
      draw();
      name.focus();
    };
    add.onclick = save;
    find.oninput = draw;
    [name, line].forEach((i) =>
      i.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') (e.preventDefault(), save());
      }),
    );
    draw();
    const form = el('div', 'castadd');
    form.append(name, line, add);
    box.append(find, list, form);
    await ask('👥 ' + L('Who’s who in {t}', { t: b.series || b.title }), L('Done'), L('Close'), () => box);
    /* typed but not added yet: keep it */
    if (name.value.trim()) save();
    const btn = $('castbtn');
    if (btn) btn.textContent = label(b);
  }
  const label = (b) => {
    const n = castOf(b).length;
    return '👥 ' + L('Who’s who') + (n ? ' · ' + n : '');
  };

  const om = openModal;
  openModal = function (b) {
    const r = om.apply(this, arguments);
    const acts = $('bview').querySelector('.bvacts');
    if (b && books.includes(b) && !$('bview').hidden && acts && st(b) !== 'want') {
      const btn = el('button', 'qbtn', label(b));
      btn.type = 'button';
      btn.id = 'castbtn';
      btn.onclick = () => open(b);
      acts.append(btn);
    }
    return r;
  };

  /* beside the timer */
  const pill = el('button', 'castpill', '👥');
  pill.type = 'button';
  pill.setAttribute('aria-label', L('Who’s who'));
  pill.onclick = () => {
    const b = active && books.find((x) => x.id === active.bookId);
    if (b) open(b);
  };
  $('rpstop').before(pill);
}
