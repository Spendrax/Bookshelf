const V = 'bookshelf-v261';
const FILES = ['./', 'index.html', 'i18n.js', 'i18n/fr.js', 'i18n/es.js', 'i18n/ht.js', 'i18n/pt.js', 'i18n/de.js', 'i18n/it.js', 'css/01-room-and-animal.css', 'css/02-shelves-forms-walls.css', 'css/03-lamp-spines-seasons-clock.css', 'css/04-additions-and-fixes.css', 'css/05-reader-audio-shelves-journal.css', 'css/06-customize-and-layers.css', 'css/07-book-card-and-animal-life.css', 'css/08-tricks-covers-book-extras.css', 'css/09-furniture-partner-icons.css', 'css/10-new-features.css', 'css/11-reading.css', 'js/01-core.js', 'js/02-cover-scan-and-pet-placement.js', 'js/03-animal.js', 'js/04-book-lookup-and-details.js', 'js/05-walls-stats-goals-hexagon.js', 'js/06-backup-sharing-pairing.js', 'js/07-import-and-room.js', 'js/08-reading-timer-and-series.js', 'js/09-small-features.js', 'js/10-ebook-reader.js', 'js/11-shelves-journal-rewards.js', 'js/12-secrets-and-news.js', 'js/13-customize.js', 'js/14-install.js', 'js/15-book-view.js', 'js/16-animal-life.js', 'js/17-calm.js', 'js/18-animal-moves.js', 'js/19-speed-quotes-tricks.js', 'js/20-edition-covers.js', 'js/21-book-extras.js', 'js/22-live-cover-scan.js', 'js/23-safety.js', 'js/24-partner-extras.js', 'js/25-challenge.js', 'js/26-icons.js', 'js/27-comforts.js', 'js/28-reading-extras.js', 'js/29-drive-stay.js', 'js/30-leaderboard.js', 'js/31-weekly-pages.js', 'js/33-streak-freeze.js', 'js/34-photo-quote.js', 'js/35-animal-grows.js', 'js/36-page-notes.js', 'js/37-more-secrets.js', 'js/38-unlock-pop.js', 'js/39-place-decos.js', 'js/40-depth.js', 'js/41-amb-sounds.js', 'js/42-sfx-sounds.js', 'js/43-cozy-life.js', 'js/44-room-grows.js', 'js/45-reading-buddy.js', 'js/46-mailbox.js', 'js/47-read-together.js', 'js/48-secret-animals.js', 'js/49-smooth.js', 'js/50-window-book.js', 'js/51-dusty-crate.js', 'js/52-dreams.js', 'js/53-aging-spines.js', 'js/54-passport.js', 'js/55-back-spine.js', 'js/56-whos-who.js', 'js/57-sealed-guess.js', 'js/58-tonight.js', 'js/59-quiet.js', 'js/60-visitor.js', 'js/61-find-anything.js', 'js/62-calm-animations.js', 'js/63-first-weeks.js', 'js/64-year-together.js', 'js/65-move-furniture.js', 'js/66-audiobook-place.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'badge-96.png', 'icon-512.png', 'icon-maskable-512.png', 'privacy.html', 'terms.html'];
// GitHub Pages lets browsers reuse files for 10 minutes: 'reload' makes a new version cache the new files, not the old ones
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Same-site files: answer from cache instantly (works offline), refresh the cache in the background.
// Other sites (book search, covers) are never touched.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); }
      return r;
    });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => caches.match('index.html'));
  }));
});

// Daily reading reminder (turned on in Customize > More). Android wakes this about once a day.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'read-reminder') return;
  e.waitUntil(new Promise(res => {
    const r = indexedDB.open('my-bookshelf', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => { try { const st = r.result.transaction('kv').objectStore('kv'), g = st.get('remind'), d = st.get('readDay');
      g.onerror = d.onerror = () => res(null); d.onsuccess = () => res({ m: g.result, day: d.result }); } catch (x) { res(null); } };
    r.onerror = () => res(null);
  }).then(x => {
    /* already read today (a reading session or a finished book): no reminder */
    const n = new Date(), today = new Date(n - n.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    if (x && x.day === today) return;
    const m = x && x.m;
    return self.registration.showNotification((m && m.t) || '📚 Time to read!', { body: (m && m.b) || '', icon: 'icon-192.png', badge: 'badge-96.png', tag: 'read-reminder' });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(w => w.length ? w[0].focus() : clients.openWindow('./')));
});
