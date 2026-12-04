/* Targeted publication checks. Requires the repo's existing Playwright runtime. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const base = process.env.BASE_URL || 'http://127.0.0.1:8793/';
const output = process.env.OUTPUT_DIR;
const langs = ['en','hu','de','es','fr','pt-BR','pl','it'];
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const details = JSON.parse(read('assets/app-details.json'));
const policy = JSON.parse(read('assets/privacy-material-calculator.json'));
const campaign = read('assets/uc-holiday.js');
const deadline = Date.parse('2027-01-05T00:00:00Z');
const report = {base, languages:langs, source:'PASS', rendering:0, timing:[], screenshots:[]};
if (output) fs.mkdirSync(output,{recursive:true});

assert.deepEqual(policy.locales, langs);
assert.equal(details.apps['material-calculator'], undefined);
for (const lang of langs) {
  for (const [key,value] of Object.entries(policy.copy[lang])) {
    assert(value.trim(),`${lang}/${key}`);
    if (lang !== 'en') assert.notEqual(value,policy.copy.en[key],`${lang}/${key}: untranslated`);
  }
}
const campaignCopy = campaign.slice(campaign.indexOf('const copy ='),campaign.indexOf('let timer;'));
assert(!/[$€£¥₹₽₩]|\b(?:USD|EUR|HUF|GBP|PLN|BRL)\b|\d\s*%/i.test(campaignCopy),'No numeric price, currency or discount percentage');
assert(campaign.includes('2027-01-05T00:00:00Z'),'UTC deadline');
assert.match(read('apps/unit-converter.html'),/id="uc-holiday" hidden/,'Hidden before script execution');
function portfolio(source) {
  const sandbox={apps:[],L:langs,URL,document:{getElementById:()=>({value:'en'})},setLanguage:()=>{}};
  vm.runInNewContext(source,sandbox);
  return JSON.parse(JSON.stringify(sandbox.apps));
}
const apps=portfolio(read('assets/portfolio-v2.js'));
const mc = apps.find(app => app.id === 'material-calculator');
assert.equal(mc.status, 'soon');
assert.equal(mc.playUrl, null);
for (const lang of langs) assert.deepEqual(Object.keys(mc.copy[lang]), ['summary']);

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||'/usr/bin/google-chrome'});
  const errors=[];
  async function attach(page) {
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
  }
  try {
    if (process.env.TIMING_ONLY !== '1') {
      const context=await browser.newContext();
      const page=await context.newPage(); await attach(page);
      await page.clock.install({time:new Date('2026-11-13T12:00:00Z')});
      for(const colorScheme of ['dark','light']) {
        await page.emulateMedia({colorScheme,reducedMotion:'reduce'});
        for(const width of [320,768,1440]) {
          await page.setViewportSize({width,height:1000});
          for(const route of ['apps/unit-converter.html','apps/material-calculator.html','privacy/material-calculator.html']) {
            assert.equal((await page.goto(base+route)).status(),200);
            for(const lang of langs) {
              await page.selectOption('#languageSelect',lang);
              assert.equal(await page.locator('html').getAttribute('lang'),lang);
              assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${route}/${width}/${lang}: overflow`);
              assert.equal(await page.locator('h1').count(),1);
              if(route==='apps/unit-converter.html') {
                assert(await page.locator('#uc-holiday').isVisible());
                assert(await page.locator('#uc-holiday h2').innerText());
                assert.equal(await page.locator('#uc-holiday a').getAttribute('href'),apps.find(a=>a.id==='unit-converter').playUrl);
                const playLabel = await page.evaluate(l=>ui[l].play_cta,lang);
                assert.equal(await page.locator('#uc-holiday a').innerText(),playLabel + ' →');
                assert.equal(await page.locator('#uc-holiday a').getAttribute('aria-label'),playLabel + ': Unit Converter');
              } else if(route==='apps/material-calculator.html') {
                assert.equal(await page.locator('[data-app-summary]').innerText(),mc.copy[lang].summary);
                assert.equal(await page.locator('[data-content-section], [data-app-features]').count(),0);
                assert(await page.locator('[data-app-status].soon').isVisible());
                assert.equal(await page.locator('[data-app-play] a').count(),0);
              } else {
                for(const field of await page.locator('[data-p]').evaluateAll(els=>els.map(el=>({key:el.dataset.p,text:el.textContent})))) {
                  assert.equal(field.text,policy.copy[lang][field.key],`${lang}/${field.key}`);
                }
                for(const section of policy.sections) {
                  assert.equal(await page.locator(`.policy-toc a[href="#${section.id}"]`).textContent(),policy.copy[lang][section.title]);
                  assert.equal(await page.locator(`#${section.id} h2`).textContent(),policy.copy[lang][section.title]);
                }
              }
              report.rendering++;
            }
          }
        }
      }
      await page.goto(base+'apps.html');
      for(const lang of langs) {
        await page.selectOption('#languageSelect',lang);
        assert.deepEqual(await page.locator('[data-app="material-calculator"] .badge').allTextContents(),await page.evaluate(l=>[ui[l].status_soon,ui[l].status_dev],lang));
        assert.equal(await page.locator('[data-app="unit-converter"] .badge.released').count(),1);
      }
      await page.goto(base+'privacy/material-calculator.html');
      await page.selectOption('#languageSelect','hu');
      await page.locator('.policy-toc a[href="#files"]').focus(); await page.keyboard.press('Enter');
      assert(page.url().endsWith('#files'));
      assert(await page.locator('#files').evaluate(el=>el.getBoundingClientRect().top>=0&&el.getBoundingClientRect().top<innerHeight));
      if(output) {
        for(const [name,route,width,anchor] of [
          ['uc-mobile','apps/unit-converter.html',390,'#uc-holiday'],
          ['mc-mobile','apps/material-calculator.html',320,'[data-app-summary]'],
          ['mc-tablet','apps/material-calculator.html',768,'[data-app-availability]'],
          ['privacy-desktop','privacy/material-calculator.html',1440,'.policy-toc'],
          ['privacy-mobile-files','privacy/material-calculator.html',390,'#files']
        ]) {
          await page.setViewportSize({width,height:1000});
          await page.goto(base+route); await page.selectOption('#languageSelect','hu');
          await page.locator(anchor).scrollIntoViewIfNeeded();
          const file=path.join(output,name+'.png'); await page.screenshot({path:file});report.screenshots.push(file);
        }
      }
      await context.close();
    }
    for(const timezoneId of ['UTC','Europe/Budapest','America/Los_Angeles','Pacific/Kiritimati']) {
      const context=await browser.newContext({timezoneId});
      const page=await context.newPage(); await attach(page);
      await page.clock.install({time:new Date('2026-11-13T00:00:00Z')});
      for(const [label,time,visible] of [['publication','2026-11-13T00:00:00Z',true],['before','2027-01-04T23:59:59.999Z',true],['exact','2027-01-05T00:00:00Z',false],['after','2027-01-05T00:00:00.001Z',false]]) {
        await page.clock.setFixedTime(new Date(time));
        await page.goto(base+'apps/unit-converter.html');
        for(const lang of langs) {
          await page.selectOption('#languageSelect',lang);
          assert.equal(await page.locator('#uc-holiday').isVisible(),visible,`${timezoneId}/${label}/${lang}`);
        }
        await page.reload(); assert.equal(await page.locator('#uc-holiday').isVisible(),visible,`${timezoneId}/${label}: reload`);
        report.timing.push({timezoneId,case:label,languages:8,reload:true,result:'PASS'});
      }
      await context.close();
      // An open page crosses the deadline without navigation or a language change.
      const liveContext=await browser.newContext({timezoneId});
      const openPage=await liveContext.newPage(); await attach(openPage);
      await openPage.clock.install({time:new Date(deadline-1000)});
      await openPage.clock.pauseAt(new Date(deadline-1000));
      await openPage.goto(base+'apps/unit-converter.html');
      assert(await openPage.locator('#uc-holiday').isVisible());
      await openPage.clock.runFor(999);assert(await openPage.locator('#uc-holiday').isVisible());
      await openPage.clock.runFor(1);assert(!(await openPage.locator('#uc-holiday').isVisible()));
      // Simulate a suspended/background page returning with a changed wall clock.
      await openPage.clock.setFixedTime(new Date(deadline-5000));
      await openPage.reload();assert(await openPage.locator('#uc-holiday').isVisible());
      await openPage.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
      assert(!(await openPage.locator('#uc-holiday').isVisible()));
      await openPage.clock.setFixedTime(new Date(deadline+1));
      await openPage.evaluate(()=>window.dispatchEvent(new Event('pageshow')));
      assert(!(await openPage.locator('#uc-holiday').isVisible()));
      await openPage.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
      assert(!(await openPage.locator('#uc-holiday').isVisible()));
      report.timing.push({timezoneId,case:'open page exact deadline + cached/background resume',result:'PASS'});
      await liveContext.close();
    }
    const noScript=await browser.newContext({javaScriptEnabled:false});
    const nsPage=await noScript.newPage();await nsPage.goto(base+'apps/unit-converter.html');
    assert(!(await nsPage.locator('#uc-holiday').isVisible()),'No-JS never advertises an expired offer');
    await nsPage.goto(base+'apps/material-calculator.html');
    assert.equal(await nsPage.locator('[data-app-summary]').innerText(),mc.copy.en.summary);
    assert.equal(await nsPage.locator('[data-content-item]').count(),0);
    await noScript.close();
    assert.deepEqual(errors,[],'Browser errors');
    report.status='PASS';report.noJavaScript='PASS';
    if(output)fs.writeFileSync(path.join(output,'checks.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify(report,null,2));
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
