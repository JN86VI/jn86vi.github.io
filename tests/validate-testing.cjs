/* Run against the static preview using BASE_URL, BROWSER_PATH and optional OUTPUT_DIR. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {chromium} = require('playwright');
const copy = require('../assets/testing-copy.json');
const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:8766/');
const testingUrl = new URL('testing.html', base).href;
const canonical = 'https://jn86vi.github.io/testing.html';
const group = 'https://groups.google.com/g/jn86-android-closed-testing';
const support = 'jn86apps@outlook.com';
const labels = {
  en: 'Testing', hu: 'Tesztelés', de: 'Tests', es: 'Pruebas',
  fr: 'Tests', 'pt-BR': 'Testes', pl: 'Testy', it: 'Test'
};
const approval = /approve|jóváhagy|Genehmigung|apruebe|approbation|aprovação|zgodę|approvazione/i;
const play = 'https://play.google.com';
const testUrl = `${play}/apps/testing/example.closedtest`;
const installUrl = `${play}/store/apps/details?id=example.closedtest`;
const currentApps = [
  ['material-calculator', 'hu.jn86.materialcalculator'],
  ['fraction-calculator', 'hu.jn86.fractioncalculator'],
];
const registry = [
  {appId:'fraction-calculator', active:true, optInUrl:testUrl, installUrl},
  {appId:'material-calculator', active:true, optInUrl:`${play}/apps/testing/example.noinstall`, installUrl:null},
  {appId:'mini-games', active:false, optInUrl:testUrl, installUrl},
  {appId:'unit-converter', active:true, optInUrl:null, installUrl},
  {appId:'ott-e', active:true, optInUrl:`${play}/console/example.closedtest`, installUrl},
  {appId:'age-date-toolkit', active:true, optInUrl:`${play}/apps/testing/example.other`, installUrl},
  {appId:'dialer', active:true, optInUrl:`${play}.example/apps/testing/example.closedtest`, installUrl},
  {appId:'last-done', active:true, optInUrl:testUrl + '?redirect=https://example.com', installUrl},
  {appId:'sound-meter', active:true, optInUrl:`${play}/apps/testing/example.sound`, installUrl:'javascript:void(0)'},
];

function fixtureHtml() {
  const script = [
    'import json, runpy, sys',
    'generator = runpy.run_path(sys.argv[1])',
    'args = json.load(sys.stdin)',
    'print(generator["testing_page"](generator["app_data"](), args["registry"], args["copy"]))',
  ].join('\n');
  const generated = spawnSync('python3', ['-c', script, path.join(__dirname, '../scripts/build-details.py')],
    {input:JSON.stringify({registry, copy}), encoding:'utf8'});
  assert.equal(generated.status, 0, generated.stderr);
  return generated.stdout;
}

async function menuLinks(page, lang) {
  const links = page.locator('.site-header [data-testing-nav]');
  assert.deepEqual(await links.allTextContents(), [labels[lang], labels[lang]], page.url());
  assert.deepEqual(await links.evaluateAll(nodes => nodes.map(node => node.href)), [testingUrl, testingUrl], page.url());
}

async function currentCards(page) {
  const cards = page.locator('[data-testing-app]');
  assert.deepEqual(await cards.evaluateAll(nodes => nodes.map(node => node.dataset.testingApp)),
    currentApps.map(([id]) => id));
  for (const [id, packageName] of currentApps) {
    const card = page.locator(`[data-testing-app="${id}"]`);
    assert.equal(await card.locator('[data-testing-text="join"]').getAttribute('href'),
      `${play}/apps/testing/${packageName}`);
    assert.equal(await card.locator('[data-testing-text="install"]').getAttribute('href'),
      `${play}/store/apps/details?id=${packageName}`);
  }
}

async function localizedPage(page, lang) {
  assert.equal(await page.locator('html').getAttribute('lang'), lang);
  assert.equal(await page.title(), copy[lang].title + ' — JN86');
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), canonical);
  assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title());
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    assert.equal(await page.locator(selector).getAttribute('content'), copy[lang].description);
  }
  const translated = await page.locator('main [data-testing-text]').evaluateAll(nodes =>
    nodes.map(node => [node.dataset.testingText, node.textContent]));
  for (const [key, value] of translated) assert.equal(value, copy[lang][key], `${lang}/${key}`);
  assert.equal(await page.locator('.testing-steps li').count(), 3);
  assert.match(await page.locator('[data-testing-text="groupApproval"]').textContent(), approval);
  assert.match(await page.locator('[data-testing-text="account"]').textContent(), /Google/);
  assert.doesNotMatch(await page.locator('main').innerText(), /\b14\b/);
  assert.match(await page.locator('[data-testing-text="browser"]').textContent(), /Facebook.*Messenger.*Chrome/);
  const groups = page.locator('main a[href^="https://groups.google.com/"]');
  assert.equal(await groups.count(), 1);
  assert.equal(await groups.getAttribute('href'), group);
  assert(await groups.isVisible());
  const notice = page.locator('.testing-steps li:first-child a + .testing-group-notice');
  assert.equal(await notice.count(), 1);
  assert(await notice.isVisible());
  assert.equal(await notice.locator('strong').textContent(), copy[lang].groupNoticeTitle);
  assert.equal(await notice.locator('span').textContent(), copy[lang].groupNotice);
  const buttonBox = await groups.boundingBox();
  const noticeBox = await notice.boundingBox();
  assert(noticeBox.y >= buttonBox.y + buttonBox.height);
  assert(noticeBox.y - buttonBox.y - buttonBox.height <= 24, `${lang}: group notice separated from button`);
  assert.deepEqual(await page.locator('main').innerText().then(s => s.match(/[\w.+-]+@[\w.-]+\.[a-z]+/gi)), [support]);
  assert.equal(await page.locator('main a[href^="mailto:"]').getAttribute('href'), 'mailto:' + support);
  assert.equal(await page.locator('main a[data-testing-text="privacy"]').getAttribute('href'), 'privacy.html');
  const active = await page.locator('[data-testing-app]').count();
  assert.equal(await page.locator('.testing-empty').isVisible(), active === 0);
  assert.equal(await page.locator('main [data-testing-text="join"]').count(), active);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), lang + ' overflow');
  await menuLinks(page, lang);
}

(async () => {
  const browser = await chromium.launch({executablePath:process.env.BROWSER_PATH || '/usr/bin/google-chrome'});
  const report = {languageLayouts:0, noScriptLayouts:0, fixtureLayouts:0, navChecks:0, pageErrors:[]};
  const output = process.env.OUTPUT_DIR;
  try {
    const page = await browser.newPage({locale:'en-US'});
    page.on('pageerror', error => report.pageErrors.push(error.message));
    for (const width of [320, 768, 921, 1440]) {
      await page.setViewportSize({width,height:950});
      assert.equal((await page.goto(new URL('index.html', base).href)).status(), 200);
      await page.selectOption('#languageSelect', 'hu');
      await menuLinks(page, 'hu');
      const nav = width <= 920 ? '.mobile-nav' : '.nav';
      if (width <= 920) {
        await page.locator('.menu-toggle').click();
        assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
      }
      await page.locator(`${nav} [data-testing-nav]`).click();
      await page.waitForURL(testingUrl);
      assert.equal(await page.locator('#languageSelect').inputValue(), 'hu');
      assert.equal(await page.locator('.nav [aria-current="page"]').count(), 1);
      for (const lang of Object.keys(labels)) {
        await page.selectOption('#languageSelect', lang);
        await localizedPage(page, lang);
        await currentCards(page);
        report.languageLayouts++;
      }
      if (width <= 920) {
        await page.locator('.menu-toggle').click();
        assert(await page.locator('.mobile-nav [aria-current="page"]').isVisible());
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
        assert(await page.locator('.menu-toggle').evaluate(node => node === document.activeElement));
      }
      report.navChecks++;
    }

    // The test page is exercised with navigation and copy loaded from the actual site.
    // The synthetic registry is used only to render an isolated fixture response.
    const fixture = fixtureHtml();
    const noScripts = await browser.newContext({javaScriptEnabled:false, locale:'hu-HU'});
    const plain = await noScripts.newPage();
    for (const width of [320, 768, 1440]) {
      await plain.setViewportSize({width,height:950});
      assert.equal((await plain.goto(testingUrl)).status(), 200);
      await localizedPage(plain, 'en');
      await currentCards(plain);
      assert(await plain.locator(width <= 920 ? '.mobile-nav [aria-current]' : '.nav [aria-current]').isVisible());
      report.noScriptLayouts++;
    }
    for (const [subject, language] of [[plain, 'en'], [page, 'hu']]) {
      await subject.route(testingUrl, route => route.fulfill({contentType:'text/html; charset=utf-8', body:fixture}));
      await subject.goto(testingUrl);
      if (subject === page) await subject.selectOption('#languageSelect', language);
      assert.equal(await subject.locator('.testing-empty').count(), 0);
      const cards = subject.locator('[data-testing-app]');
      assert.deepEqual(await cards.evaluateAll(nodes => nodes.map(node => node.dataset.testingApp)),
        ['fraction-calculator','material-calculator','age-date-toolkit','sound-meter']);
      const fixtureCard = cards.filter({has:subject.locator('h3', {hasText:'Fraction Calculator'})});
      assert.equal(await fixtureCard.locator('img').getAttribute('src'), 'assets/icons/fraction-calculator.png');
      assert.equal(await fixtureCard.locator('[data-testing-text="details"]').getAttribute('href'), 'apps/fraction-calculator.html');
      assert.equal(await fixtureCard.locator('[data-testing-text="join"]').getAttribute('href'), testUrl);
      assert.equal(await fixtureCard.locator('[data-testing-text="install"]').getAttribute('href'), installUrl);
      assert.equal(await cards.locator('[data-testing-text="install"]').count(), 1);
      assert.equal(await cards.locator('[data-testing-text="join"]').count(), 4);
      const appPage = await browser.newPage();
      await appPage.goto(new URL('apps/fraction-calculator.html', base).href);
      await appPage.selectOption('#languageSelect', language);
      assert.equal(await fixtureCard.locator('[data-testing-summary]').textContent(),
        await appPage.locator('[data-app-summary]').textContent());
      await appPage.close();
      await localizedPage(subject, language);
      await subject.unroute(testingUrl);
      report.fixtureLayouts++;
    }
    if (output) {
      fs.mkdirSync(output, {recursive:true});
      for (const [width, height, filename] of [[390,844,'mobil-hu'],[1440,1000,'asztali-hu']]) {
        await page.setViewportSize({width,height});
        await page.goto(testingUrl);
        await page.selectOption('#languageSelect', 'hu');
        await page.screenshot({path:path.join(output, filename+'.png'), fullPage:true, animations:'disabled'});
      }
    }
    assert.deepEqual(report.pageErrors, []);
    console.log(JSON.stringify({...report, result:'PASS'}));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
