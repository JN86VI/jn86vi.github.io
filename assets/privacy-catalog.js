(() => {
  function render(lang) {
    const labels = appPages.labels[lang];
    document.querySelectorAll('[data-privacy]').forEach(element => {
      element.textContent = labels[element.dataset.privacy];
    });
  }
  document.addEventListener('jn86-language', event => render(event.detail));
  render(document.documentElement.lang);
})();
