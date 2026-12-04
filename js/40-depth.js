/* ---------- depth: the animal walks sometimes in front of the room's things (plant, lamp, book stack, bowls,
   decorations) and sometimes behind them. Each walk picks a side; while carried or flying it is always in front. ---------- */
{
  let was = '';
  new MutationObserver(() => {
    const c = catw.className;
    const walking = /\bwalking\b/.test(c) && !/\bwalking\b/.test(was);
    /* only touch the class when it really changes: even a no-op change counts as a change and would call this again */
    const set = (on) => on !== catw.classList.contains('behind') && catw.classList.toggle('behind', on);
    if (/\b(dragging|travel|ghost)\b/.test(c)) set(false);
    /* a new walk: behind the things about 4 times in 10 */
    else if (walking) set(Math.random() < 0.4);
    was = catw.className;
  }).observe(catw, { attributes: true, attributeFilter: ['class'] });
}
