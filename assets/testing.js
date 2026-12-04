(() => {
  const page = document.querySelector('[data-testing-page]');
  const strings = JSON.parse(document.getElementById('testingCopy').textContent);

  function localize(lang) {
    const copy = strings[lang];
    for (const element of page.querySelectorAll('[data-testing-text]')) {
      element.textContent = copy[element.dataset.testingText];
    }
    for (const card of page.querySelectorAll('[data-testing-app]')) {
      const app = apps.find(entry => entry.id === card.dataset.testingApp);
      card.querySelector('[data-testing-summary]').textContent = app.copy[lang].summary;
      for (const link of card.querySelectorAll('[data-testing-text]')) {
        link.setAttribute('aria-label', `${link.textContent}: ${appName(app, lang)}`);
      }
    }
    document.title = `${copy.title} — JN86`;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector).content = copy.description;
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector).content = document.title;
    }
  }

  localize(document.documentElement.lang);
  document.addEventListener('jn86-language', event => localize(event.detail));
})();
