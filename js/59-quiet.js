/* ---------- quiet room (Customize › Room): one switch that leaves only your books and your animal. The window, clock,
   weather, snow, lights, plant, lamp, bowls, decorations and second animal are hidden, not removed: switching it off
   brings everything back as it was. The mailbox still shows when there's a postcard in it. See css/11-reading.css. */
OPTS.push({
  k: 'quiet',
  l: 'Quiet room',
  i: [
    ['off', 'Off', {}],
    ['on', 'On', {}],
  ],
});
CZ_TABS.find((t) => t[0] === 'room')[2].unshift('quiet');
{
  const set = () => {
    const on = sid('quiet') === 'on';
    if (on === document.body.classList.contains('quiet')) return;
    document.body.classList.toggle('quiet', on);
    /* it was on the window sill, which is gone now: it comes down */
    if (on && catw.dataset.spot === 'sill') moveCat();
  };
  const al = applyLook;
  applyLook = function () {
    const r = al.apply(this, arguments);
    set();
    return r;
  };
  set();
}
