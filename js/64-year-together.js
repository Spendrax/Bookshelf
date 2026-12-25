/* ---------- your year together: next to "Your year in books", a second picture for you and your partner. Two shelves, one
   each, then what you both read, where you disagreed the most, your busiest month together and who turned more pages.
   Made on this phone from what your partner already shares with you; nothing new is sent. ---------- */
{
  const btn = $('yrus');
  const me = () => ownerName().trim() || L('You'),
    them = () => pName() || L('your partner');
  const theirs = (y) =>
    paired() && partnerData && Array.isArray(partnerData.books)
      ? partnerData.books.filter(
          (b) => b && b.title && b.status === 'read' && (b.finished || '').startsWith(y),
        )
      : [];
  const mine = (y) => allReads().filter((b) => (b.finished || '').startsWith(y));

  /* the lines under the shelves: [title, words] */
  function facts(a, b) {
    const read = partnerData.books.filter((o) => o && o.status === 'read'),
      out = [];
    /* read by both, at least one of you this year */
    const both = books.reduce((l, m) => {
      const o = st(m) === 'read' && read.find((x) => sameBook(x, m));
      return o && (a.some((x) => sameBook(x, m)) || b.includes(o)) ? l.concat({ m, o }) : l;
    }, []);
    if (both.length) out.push([L('You both read'), both.map((p) => p.m.title).join(', ')]);
    const rated = both.reduce(
      (l, p) => (+p.m.stars && +p.o.stars ? l.concat({ ...p, gap: Math.abs(p.m.stars - p.o.stars) }) : l),
      [],
    );
    const worst = rated.slice().sort((p, q) => q.gap - p.gap)[0],
      loved = rated.find((p) => p.gap <= 0.5 && Math.min(p.m.stars, p.o.stars) >= 4);
    const stars = (p) =>
      `${p.m.title}  ·  ${me()} ★${fmtStars(p.m.stars)}, ${them()} ★${fmtStars(p.o.stars)}`;
    if (worst && worst.gap >= 1) out.push([L('Your biggest disagreement'), stars(worst)]);
    if (loved) out.push([L('You both loved'), loved.m.title]);
    const months = a.concat(b).reduce((m, x) => {
      const k = +x.finished.slice(5, 7);
      if (k) m[k] = (m[k] || 0) + 1;
      return m;
    }, {});
    const top = Object.entries(months).sort((p, q) => q[1] - p[1])[0];
    if (top)
      out.push([
        L('Busiest month together'),
        monthLong(top[0] - 1) + '  ·  ' + L(top[1] > 1 ? '{n} books' : '{n} book', { n: top[1] }),
      ]);
    const pages = (l) => l.reduce((s, x) => s + (+x.pages || 0), 0),
      pa = pages(a),
      pb = pages(b);
    if (pa && pb)
      out.push([
        L('Turned the most pages'),
        pa === pb
          ? L('A perfect tie!')
          : (pa > pb ? me() : them()) + '  ·  ' + L('{n} more', { n: nf(Math.abs(pa - pb)) }),
      ]);
    return out;
  }

  async function together(y) {
    const a = mine(y),
      b = theirs(y);
    const { x, c, W, H, wood, wood2, ink, muted, acc } = yrPaper();
    x.textAlign = 'center';
    x.fillStyle = ink;
    x.font = 'bold 66px Georgia, serif';
    x.fillText(fitText(x, L('Our {y} in books', { y }), W - 120), W / 2, 118);
    x.fillStyle = acc;
    x.font = '600 38px Georgia, serif';
    x.fillText(fitText(x, me() + '  ♥  ' + them(), W - 160), W / 2, 176);

    /* two shelves of one bookcase, with a name and a number under each */
    const sx = 90,
      sw = W - 180,
      row = 290;
    x.fillStyle = wood2;
    x.beginPath();
    x.roundRect ? x.roundRect(sx, 210, sw, row * 2 + 18, 14) : x.rect(sx, 210, sw, row * 2 + 18);
    x.fill();
    [
      [me(), a],
      [them(), b],
    ].forEach(([name, list], i) => {
      const top = 228 + i * row,
        base = top + 212;
      x.fillStyle = 'rgba(0,0,0,.38)';
      x.fillRect(sx + 18, top, sw - 36, 212);
      let bx = sx + 30;
      for (const k of list) {
        const bh = Math.round(140 + ((k.h || 180) - 150) * 0.9),
          bw = Math.round(24 + ((k.w || 40) - 30) * 0.5);
        if (bx + bw > sx + sw - 30) break;
        yrSpine(x, k, bx, base, bw, Math.min(200, bh));
        bx += bw + 3;
      }
      x.fillStyle = wood;
      x.fillRect(sx, base, sw, 60);
      x.textAlign = 'center';
      x.fillStyle = '#fff6e4';
      x.font = '600 32px Georgia, serif';
      x.fillText(
        fitText(
          x,
          name + '  ·  ' + L(list.length === 1 ? '{n} book' : '{n} books', { n: nf(list.length) }),
          sw - 60,
        ),
        W / 2,
        base + 41,
      );
    });

    x.textAlign = 'left';
    let ly = 880;
    for (const [k, v] of facts(a, b).slice(0, 5)) {
      x.fillStyle = muted;
      x.font = '600 24px system-ui, sans-serif';
      x.fillText(k.toUpperCase(), 100, ly);
      x.fillStyle = ink;
      x.font = '34px Georgia, serif';
      x.fillText(fitText(x, v, W - 200), 100, ly + 42);
      ly += 86;
    }
    x.textAlign = 'center';
    x.fillStyle = acc;
    x.font = '600 28px system-ui, sans-serif';
    x.fillText(L('My Bookshelf'), W / 2, H - 40);
    btn.hidden = true;
    await yrShow(c, `our-${y}-in-books.png`, L('Our {y} in books', { y }));
  }

  /* offered under your own year's picture (not a month's), when your partner finished something that year too */
  const mr = makeReview;
  makeReview = async function (y) {
    btn.hidden = !(/^\d{4}$/.test(y) && theirs(y).length);
    btn.textContent = '💞 ' + L('Our year together');
    btn.onclick = () => together(y);
    return mr.apply(this, arguments);
  };
  new MutationObserver(() => {
    if (!$('yrov').classList.contains('on')) btn.hidden = true;
  }).observe($('yrov'), { attributes: true, attributeFilter: ['class'] });
  window.yearTogether = together;
}
