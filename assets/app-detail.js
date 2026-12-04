(() => {
  const app = apps.find(a => a.id === document.body.dataset.app);
  if (!app) throw new Error('Unknown app detail page');
  const gallery = document.querySelector('[data-app-gallery]');
  function render(lang) {
    const copy = app.copy[lang];
    const name = appName(app, lang);
    document.querySelector('h1').textContent = name;
    document.querySelector('[data-app-summary]').textContent = copy.summary;
    const overview = document.querySelector('[data-app-overview]');
    if (overview) {
      overview.textContent = copy.overview;
      document.querySelector('[data-app-features]').replaceChildren(...copy.features.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }));
    }
    document.querySelector('[data-app-status]').className = 'badge ' + app.status;
    document.querySelector('[data-app-status]').textContent = tr(lang, 'status_' + app.status);
    document.querySelector('[data-app-status]').hidden = app.showDevelopmentStatus === false;
    const stage = document.querySelector('[data-app-stage]');
    stage.hidden = app.status === 'released' || app.showDevelopmentStatus === false;
    stage.textContent = tr(lang, app.productStage === 'planned' ? 'status_plan' : 'status_dev');
    const availability = document.querySelector('[data-app-availability]');
    availability.hidden = app.showDevelopmentStatus === false;
    const closedTest = app.status === 'soon' && appPages.apps[app.id].closedTesting;
    availability.textContent = availability.hidden ? '' :
      closedTest ? appPages.labels[lang].soon : tr(lang, appAvailabilityKey(app.status));
    const play = document.querySelector('[data-app-play]');
    play.replaceChildren();
    const playUrl = getPlayUrl(app);
    if (playUrl) {
      const link = document.createElement('a');
      link.className = 'btn primary play-link';
      link.href = playUrl;
      link.textContent = tr(lang, 'play_cta');
      link.setAttribute('aria-label', `${tr(lang, 'play_cta')}: ${app.name}`);
      play.appendChild(link);
    }
    if (gallery) {
      const galleryCopy = app.gallery.copy[lang];
      gallery.querySelector('h2').textContent = galleryCopy.title;
      gallery.querySelector('p').textContent = galleryCopy.note;
      gallery.querySelectorAll('figure').forEach((figure, index) => {
        const {caption, alt} = galleryCopy.slides[index];
        figure.querySelector('img').alt = alt;
        figure.querySelector('figcaption').textContent = caption;
      });
    }
    const title = `${name} — ${tr(lang, 'detail_title')} — JN86`;
    document.title = title;
    document.querySelector('meta[name="description"]').content = copy.summary;
    document.querySelector('meta[property="og:description"]').content = copy.summary;
    document.querySelector('meta[property="og:title"]').content = title;
  }
  document.addEventListener('jn86-language', e => render(e.detail));
  render(document.documentElement.lang);
})();
