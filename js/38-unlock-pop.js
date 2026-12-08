/* ---------- "You unlocked something": a small window that says what, and why, instead of a passing message.
   Close it, or tap "Show me" to open Customize where the new thing is. Several unlocks wait their turn. ---------- */
let unlockQ = Promise.resolve();
/* why a book secret opened: the first book you read that matches it, or the genre count */
function unlockWhy(rx) {
  if (rx && rx.g) return L('You read {n} {g} books.', { n: rx.n, g: L(rx.g).toLowerCase() });
  const b = books.find(
    (x) =>
      (st(x) === 'read' || (x.reads || []).some((r) => r.finished)) &&
      rx.test([x.title, x.series, x.author].join(' ').toLowerCase()),
  );
  return b ? L('Because you read “{t}”.', { t: b.title }) : '';
}
/* rows: [[name, why], …]; tab: the Customize tab to open with "Show me" (none: no such button) */
function unlockPop(title, rows, tab) {
  unlockQ = unlockQ.then(async () => {
    /* another question is open: wait for it to close */
    while (typeof askDone === 'function') await new Promise((r) => setTimeout(r, 800));
    const list = () => {
      const ul = el('ul', 'unlist');
      rows.forEach(([name, why]) => {
        const li = el('li');
        li.append(el('b', '', name));
        if (why) li.append(el('span', '', why));
        ul.append(li);
      });
      return ul;
    };
    try {
      sfx('unlock');
    } catch (e) {}
    /* with nothing to show, one button is enough */
    $('askno').hidden = !tab;
    const go = await ask(title, tab ? L('Show me') : L('Close'), L('Close'), list);
    $('askno').hidden = false;
    if (go && tab) {
      czTab = tab;
      $('set').click();
    }
  });
  return unlockQ;
}
