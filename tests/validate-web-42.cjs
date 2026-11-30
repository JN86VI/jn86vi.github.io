/* Run against a local HTTP preview or Pages. Save large browser evidence outside the repository. */
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const fixture = require('./fixtures/web-42.json');
const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:8766/');
const output = process.env.OUTPUT_DIR;
const langs = ['en','hu','de','es','fr','pt-BR','pl','it'];
const catalog = [...fixture.legacyIds, ...fixture.apps.map(row => row.slug)];
const fullUrl = route => new URL(route, base).href;
const counts = ['42','3','3','36'];
const mime = {html:/text\/html/i, css:/text\/css/i, js:/(?:javascript|ecmascript)/i, png:/image\/png/, svg:/image\/svg\+xml/};
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const pathFor = process.env.BROWSER_PATH || '/usr/bin/google-chrome';
const labels = JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/app-pages.json'),'utf8'));
const content = JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/app-details.json'),'utf8'));
const errors = [];

function observe(page) {
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.location().url + ' ' + m.text()); });
  page.on('response', r => {
    const url = new URL(r.url());
    if (url.origin !== base.origin || r.status() === 304) return;
    const expected = mime[url.pathname.split('.').pop()];
    if (r.status() >= 400 || (expected && !expected.test(r.headers()['content-type'] || ''))) {
      errors.push([r.status(),url.pathname,r.headers()['content-type']].join(' '));
    }
  });
}
async function visit(page, route) {
  const response = await page.goto(fullUrl(route));
  assert.equal(response.status(), 200, route);
}
async function snap(page, filename) {
  if (output) await page.screenshot({path:path.join(output, filename+'.png'),animations:'disabled'});
}
async function insideViewport(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), page.url());
}

async function legacyContent(page) {
  return page.evaluate(() => ({
    title: document.title,
    text: document.querySelector('main').innerText,
    meta: [...document.querySelectorAll('meta[name="description"],meta[property^="og:"]')].map(e=>e.content),
    links: [...document.querySelectorAll('main a[href]')].map(e=>[e.getAttribute('href'),e.textContent,e.getAttribute('aria-label')]),
    images: [...document.querySelectorAll('main img')].map(e=>[e.getAttribute('src'),e.alt]),
  }));
}

(async () => {
  const browser = await chromium.launch({executablePath:pathFor, headless:true});
  const report = {base:base.href, catalogSize:catalog.length, appLanguages:0, privacyLanguages:0,
    oldRouteLanguages:0, catalogLanguages:0, noScriptRoutes:0, approvedIcons:0};
  if (output) fs.mkdirSync(output,{recursive:true});
  try {
    const page = await browser.newPage({locale:'en-US'});
    observe(page);
    for (const width of [1440,390]) {
      await page.setViewportSize({width,height:width===390?844:960});
      for (const route of ['index.html','apps.html','privacy.html','released.html']) {
        await visit(page,route);
        for (const lang of langs) {
          await page.selectOption('#languageSelect',lang);
          await insideViewport(page);
          if (route==='index.html') {
            assert.deepEqual(await page.locator('[data-app-count]').allTextContents(),counts);
            assert.equal(await page.locator('.showcase-card').count(),3);
          } else if (route==='apps.html') {
            assert.deepEqual(await page.locator('#appGrid article').evaluateAll(nodes=>nodes.map(n=>n.dataset.app)),catalog);
            assert.deepEqual((await page.locator('.app-card h2').allTextContents()).slice(25),fixture.apps.map(a=>a.names[lang]));
          } else if (route==='privacy.html') {
            assert.deepEqual(await page.locator('a[href^="privacy/"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),catalog.map(id=>'privacy/'+id+'.html'));
            assert.deepEqual(await page.locator('[data-localized-names]').allTextContents(),fixture.apps.map(a=>a.names[lang]));
            assert.equal(await page.locator('[data-privacy="catalogIntro"]').textContent(),labels.labels[lang].catalogIntro);
          } else {
            assert.equal(await page.locator('.app-card').count(),3);
            assert.equal(await page.locator('.app-card .play-link').count(),3);
          }
          report.catalogLanguages++;
        }
        if (route==='apps.html') {
          await page.selectOption('#languageSelect','hu');
          await page.locator('.app-card').first().scrollIntoViewIfNeeded();
          await snap(page,'catalog-start-'+width);
          await page.locator('.app-card').last().scrollIntoViewIfNeeded();
          await snap(page,'catalog-end-'+width);
        }
      }
      for (const row of fixture.apps) {
        await visit(page,'apps/'+row.slug+'.html');
        for (const lang of langs) {
          await page.selectOption('#languageSelect',lang);
          assert.equal(await page.locator('h1').textContent(),row.names[lang]);
          assert.equal(await page.locator('[data-app-summary]').textContent(),labels.apps[row.slug].copy[lang].purpose);
          assert.equal(await page.locator('[data-app-availability]').textContent(),content.labels[lang].planned);
          assert.equal(await page.locator('a[href*="play.google.com"]').count(),0);
          const image = page.locator('.detail-icon');
          assert(await image.evaluate(e=>e.complete && e.naturalWidth===512));
          assert((await page.title()).startsWith(row.names[lang]));
          await insideViewport(page);
          report.appLanguages++;
        }
        await page.selectOption('#languageSelect','hu');
        await snap(page,row.slug+'-'+width);
        await page.locator('main a[href="../privacy/'+row.slug+'.html"]').click();
        await page.waitForLoadState('load');
        assert.equal(new URL(page.url()).pathname,'/privacy/'+row.slug+'.html');
        for (const lang of langs) {
          await page.selectOption('#languageSelect',lang);
          const values = labels.preliminaryLabels[lang];
          assert(await page.locator('[data-policy-name]').isVisible());
          assert.equal(await page.locator('[data-policy-name]').textContent(),row.names[lang]);
          for (const key of ['title','status','final','updated']) {
            assert.equal(await page.locator('[data-preliminary="'+key+'"]').innerText(),values[key]);
          }
          assert.equal(await page.locator('[data-detail="purpose"]').innerText(),labels.apps[row.slug].copy[lang].purpose);
          assert.equal(await page.locator('time').getAttribute('datetime'),labels.apps[row.slug].updated);
          assert.equal(await page.locator('main a[href="mailto:jn86apps@outlook.com"]').count(),1);
          assert.equal(await page.locator('main a[href="../contact.html"]').count(),1);
          assert((await page.title()).startsWith(row.names[lang]));
          await insideViewport(page);
          report.privacyLanguages++;
        }
        if (row.slug==='health-diary' || row.slug==='warehouse-robot') {
          await page.selectOption('#languageSelect','hu');
          await snap(page,row.slug+'-privacy-'+width);
        }
        await page.locator('main a[href="../apps/'+row.slug+'.html"]').click();
        await page.waitForLoadState('load');
        assert.equal(await page.locator('h1').textContent(),row.names[await page.locator('html').getAttribute('lang')]);
      }
    }
    // Independently request each served new icon without a cache-busting test URL.
    for (const row of fixture.apps) {
      const r=await page.request.get(fullUrl('assets/icons/'+row.slug+'.png'));
      assert.equal(r.status(),200);
      assert.match(r.headers()['content-type'],mime.png);
      assert.equal(digest(await r.body()),row.sha256);
      report.approvedIcons++;
    }
    // Old apps use both shared and dedicated privacy renderers and different selectors.
    const baseline = process.env.BASELINE_URL ? await browser.newPage({viewport:{width:390,height:844}}) : null;
    if (baseline) {
      const fixed = new Date('2026-11-30T12:00:00Z');
      await baseline.clock.setFixedTime(fixed);
      await page.clock.setFixedTime(fixed);
      report.legacyComparisons = 0;
    }
    for (const id of fixture.legacyIds) {
      for (const folder of ['apps','privacy']) {
        await visit(page,folder+'/'+id+'.html');
        if (baseline) await baseline.goto(new URL(folder+'/'+id+'.html',process.env.BASELINE_URL).href);
        const language=page.locator('#languageSelect,#privacyLanguage,#detailLanguage');
        const texts=new Set();
        for (const lang of langs) {
          await language.selectOption(lang);
          assert.equal(await page.locator('html').getAttribute('lang'),lang);
          texts.add(await page.locator('main').innerText());
          if (baseline) {
            await baseline.locator('#languageSelect,#privacyLanguage,#detailLanguage').selectOption(lang);
            assert.deepEqual(await legacyContent(page), await legacyContent(baseline), folder+'/'+id+'/'+lang);
            report.legacyComparisons++;
          }
          report.oldRouteLanguages++;
        }
        assert.equal(texts.size,8,folder+'/'+id);
      }
    }
    const noJS=await browser.newContext({javaScriptEnabled:false,locale:'en-US'});
    const plain=await noJS.newPage();
    observe(plain);
    for (const route of ['index.html','apps.html','privacy.html']) {
      await visit(plain,route);
      if (route==='index.html') assert.deepEqual(await plain.locator('[data-app-count]').allTextContents(),counts);
      if (route==='apps.html') assert.equal(await plain.locator('.app-card').count(),42);
      if (route==='privacy.html') assert.equal(await plain.locator('a[href^="privacy/"]').count(),42);
      report.noScriptRoutes++;
    }
    for (const row of fixture.apps) {
      await visit(plain,'apps/'+row.slug+'.html');
      assert.equal(await plain.locator('h1').textContent(),row.names.en);
      assert.equal(await plain.locator('[data-app-summary]').textContent(),labels.apps[row.slug].copy.en.purpose);
      assert.equal(await plain.locator('[data-content-item]').count(),4);
      assert.equal(await plain.locator('[data-app-stage]').textContent(),'Planned');
      await plain.locator('main a[href="../privacy/'+row.slug+'.html"]').click();
      await plain.waitForLoadState('load');
      assert.equal(await plain.locator('[data-policy-name]').textContent(),row.names.en);
      assert.equal(await plain.locator('h1').innerText(),labels.preliminaryLabels.en.title);
      assert.equal(await plain.locator('[data-preliminary="final"]').innerText(),labels.preliminaryLabels.en.final);
      assert.equal(await plain.locator('[data-detail="purpose"]').innerText(),labels.apps[row.slug].copy.en.purpose);
      assert.equal(await plain.locator('time').getAttribute('datetime'),labels.apps[row.slug].updated);
      report.noScriptRoutes+=2;
    }
    await noJS.close();
    assert.deepEqual(errors,[]);
    report.errors=errors;
    report.result='PASS';
    if(output) fs.writeFileSync(path.join(output,'receipt.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
