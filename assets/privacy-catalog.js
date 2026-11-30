(() => {
  function render(lang) {
    const labels = appPages.labels[lang];
    document.querySelectorAll('[data-privacy]').forEach(element => {
      element.textContent = labels[element.dataset.privacy];
    });
    document.querySelectorAll('[data-localized-names]').forEach(heading => {
      heading.textContent = JSON.parse(heading.dataset.localizedNames)[lang];
    });
  }
  document.addEventListener('jn86-language', event => render(event.detail));
  render(document.documentElement.lang);
})();
