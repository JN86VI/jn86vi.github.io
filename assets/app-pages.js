(() => {
  const id = document.body.dataset.app || document.body.dataset.policyApp;
  const entry = appPages.apps[id];
  if (!entry) throw new Error(`Missing extended app content: ${id}`);
  if (document.body.dataset.policyApp && !document.querySelector('link[rel~="icon"]')) {
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    favicon.href = document.querySelector('.brand-logo').src;
    document.head.appendChild(favicon);
  }
  function render(lang) {
    const text = entry.copy[lang];
    const labels = appPages.labels[lang];
    if (!text || !labels) throw new Error(`Missing extended translation: ${id}/${lang}`);
    document.querySelectorAll('[data-detail-label]').forEach(e => { e.textContent = labels[e.dataset.detailLabel]; });
    document.querySelectorAll('[data-detail]').forEach(e => { e.textContent = text[e.dataset.detail]; });
    if (entry.privacyMode === 'preliminary' && document.body.dataset.policyApp) {
      const app = apps.find(a => a.id === id);
      const name = appName(app, lang);
      const notice = appPages.preliminaryLabels[lang];
      document.querySelector('[data-policy-name]').textContent = name;
      document.querySelectorAll('[data-preliminary]').forEach(e => {
        e.textContent = notice[e.dataset.preliminary];
      });
      const date = document.querySelector('time');
      date.textContent = new Intl.DateTimeFormat(lang, {dateStyle: 'long', timeZone: 'UTC'})
        .format(new Date(date.dateTime + 'T00:00:00Z'));
      document.title = `${name} — ${notice.title} — JN86`;
      document.querySelector('meta[name="description"]').content = `${notice.title} — ${name}. ${text.purpose}`;
      return;
    }
    document.querySelectorAll('[data-policy-shared]').forEach(e => { e.textContent = labels[e.dataset.policyShared]; });
    const app = apps.find(a => a.id === id);
    document.title = `${app.name} — ${labels.privacyTitle} — JN86`;
  }
  document.addEventListener('jn86-language', e => render(e.detail));
  render(document.documentElement.lang);
})();
