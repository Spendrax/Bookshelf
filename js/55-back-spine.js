/* ---------- the back and the spine, when you scan or add a book.
   Online, nearly every picture is a front cover. Open Library sometimes has more than one picture for an exact
   edition (found by its ISBN): a tall narrow one is taken as the spine, and an upright one that doesn't look like the
   front as the back. For the rest, a bar under the result walks you through it: a photo of the back, then of the
   spine (each opens the camera and is cut out by itself). Nothing you already added is ever replaced. ---------- */
{
  let turn = 0;
  const bar = el('div', 'sidebar');
  const PARTS = [
    ['back', 'Photo of the back'],
    ['spine', 'Photo of the spine'],
  ];
  /* what's still missing, as buttons; the bar goes away once both are there */
  const drawBar = () => {
    const left = PARTS.filter(([k]) => !draft[k]);
    if (!left.length) return bar.remove();
    bar.replaceChildren(
      ...left.map(([k, l]) => {
        const b = el('button', 'fbtn', '📷 ' + L(l));
        b.type = 'button';
        b.onclick = () => document.querySelector(`#slots .slot[data-k="${k}"] .cam`).click();
        return b;
      }),
    );
  };

  const load = (u) =>
    new Promise((res) => {
      const i = new Image();
      i.crossOrigin = 'anonymous';
      i.onload = () => res(i);
      i.onerror = () => res(null);
      i.src = u;
      setTimeout(() => res(null), 8000);
    });
  /* the same comparison as the edition search (js/20): under 1 is the same picture, over 2 clearly another one */
  const unlike = (a, b) => coverMatch.dist(coverMatch.sig(a), coverMatch.sig(b)) > 2;

  const findOnline = async (isbn, mine) => {
    const e = await tfetch(`https://openlibrary.org/isbn/${isbn}.json`, 6000).catch(() => ({})),
      extra = (e.covers || []).filter((c) => c > 0).slice(1, 6);
    if (!extra.length) return;
    const front = draft.cover && (await load(draft.cover)),
      got = [];
    for (const c of extra) {
      const im = await load(`https://covers.openlibrary.org/b/id/${c}-L.jpg?default=false`);
      if (!im || im.naturalHeight < 300) continue;
      const shape = im.naturalWidth / im.naturalHeight,
        k = shape < 0.3 ? 'spine' : front && shape > 0.5 && shape < 0.9 && unlike(im, front) ? 'back' : '';
      if (!k || got.includes(k)) continue;
      const blob = await fetch(im.src)
        .then((r) => r.blob())
        .catch(() => null);
      /* the form was closed or another book was picked meanwhile, or you took your own photo */
      if (!mine()) return;
      if (!blob || draft[k]) continue;
      draft[k] = await shrink(blob, k === 'spine' ? 400 : 900);
      got.push(k);
    }
    if (!got.length || !mine()) return;
    pv();
    toast(
      '📖 ' +
        L(
          got.length > 1
            ? 'Found the back and the spine online too.'
            : got[0] === 'back'
              ? 'Found the back online too.'
              : 'Found the spine online too.',
        ) +
        ' ' +
        L('Not the right one? Tap Remove under it.'),
    );
  };

  const sides = () => {
    if (!$('title').value.trim() || !$('ov').classList.contains('on')) return;
    drawBar();
    if (!draft.back || !draft.spine) $('st').after(bar);
    const t = ++turn,
      isbn = toIsbn13($('isbn').value || ''),
      d = draft;
    if (isbn && navigator.onLine !== false && !(draft.back && draft.spine))
      findOnline(isbn, () => t === turn && d === draft && $('ov').classList.contains('on')).catch(() => {});
  };
  const pk = pick;
  pick = async function () {
    const r = await pk.apply(this, arguments);
    sides();
    return r;
  };
  const p0 = pv;
  pv = function () {
    const r = p0.apply(this, arguments);
    if (bar.isConnected) drawBar();
    return r;
  };
  /* a new form starts without the bar */
  const om = openModal;
  openModal = function () {
    turn++;
    bar.remove();
    return om.apply(this, arguments);
  };
}
