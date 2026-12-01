/* ---------- a quote from a photo of the page: the text is read on the phone (Tesseract, loaded the first time
   you use it) and put in the quote box, where you keep just the lines you want. The photo never leaves the phone. ---------- */
{
  const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
    LANGS = { en: 'eng', fr: 'fra+eng', es: 'spa+eng', pt: 'por+eng', de: 'deu+eng', it: 'ita+eng', ht: 'fra+eng' };
  let loading = null;
  const load = () =>
    loading ||
    (loading = new Promise((ok, no) => {
      if (window.Tesseract) return ok(window.Tesseract);
      const s = document.createElement('script');
      s.src = TESS;
      s.onload = () => ok(window.Tesseract);
      s.onerror = () => {
        loading = null;
        no(new Error('load'));
      };
      document.head.append(s);
    }));

  const pick = el('input');
  pick.type = 'file';
  pick.accept = 'image/*';
  pick.capture = 'environment';
  pick.hidden = true;
  const btn = el('button', 'fbtn qphoto', '📷 ' + L('From a photo'));
  btn.type = 'button';
  btn.onclick = () => pick.click();
  $('qtext').closest('label').after(btn, pick);

  /* lines from the page joined back into sentences: words cut at the end of a line are put back together */
  const tidy = (t) =>
    String(t || '')
      .replace(/-\n(?=\p{Ll})/gu, '')
      .replace(/\s*\n\s*/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();

  pick.onchange = async () => {
    const f = pick.files && pick.files[0];
    pick.value = '';
    if (!f) return;
    btn.disabled = true;
    const was = btn.textContent;
    btn.textContent = '⏳ ' + L('Reading the page…');
    try {
      const T = await load();
      const r = await T.recognize(f, LANGS[lang] || 'eng');
      const text = tidy(r && r.data && r.data.text);
      if (!text) throw new Error('empty');
      const q = $('qtext');
      q.value = (q.value.trim() ? q.value.trim() + ' ' : '') + text.slice(0, 1500);
      q.focus();
      toast(L('Keep only the lines you want, then save.'));
    } catch (e) {
      toast(
        e && e.message === 'empty'
          ? L('No text found. Try a sharper, closer photo.')
          : L('Couldn’t read the photo. Check your connection and try again.'),
      );
    } finally {
      btn.disabled = false;
      btn.textContent = was;
    }
  };
}
