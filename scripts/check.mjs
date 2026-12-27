import assert from 'node:assert/strict';
import { AxeBuilder } from '@axe-core/playwright';
import { runInBrowser } from './browser.mjs';

const widths = [
  320, 360, 390, 430, 600, 650, 651, 760, 761, 820, 960, 961, 1024, 1152, 1280, 1440, 1920,
];
const ids = ['top', 'why-me', 'projects', 'skills', 'journey', 'experience', 'education', 'training'];
const paperPath = '/Campus-Navigation-Research.pdf';
const resumePath = '/Agam-Singh-Resume.pdf';

await runInBrowser('preview', async (browser, url) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    permissions: ['clipboard-write', 'clipboard-read'],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const el = (s) => page.locator(s);
  const click = (s) => el(s).click();
  const size = (width) => page.setViewportSize({ width, height: 840 });
  const ready = async () => {
    await page.waitForSelector('main h1');
    await page.evaluate(() => document.fonts.ready);
  };
  const audit = async (name) => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    for (const v of violations)
      errors.push([name, v.id, v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])]);
  };
  async function layout(isCase) {
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = 'eager';
          return i.decode();
        }),
      );
    });
    assert.equal(await el('details,dialog,[role="tab"],[aria-expanded]').count(), 0);
    assert.equal(await el('main h1').count(), 1);
    assert.equal(
      await el('main')
        .getByText(/read more/i)
        .count(),
      0,
    );
    assert.deepEqual(
      await el('#navigation a').evaluateAll((links) => links.map((a) => a.pathname + a.hash)),
      ids.map((id) => '/#' + id),
    );
    for (const width of widths) {
      await size(width);
      const issues = await page.evaluate((isCase) => {
        const results = [];
        const all = (s) => Array.from(document.querySelectorAll(s));
        const rect = (e) => e.getBoundingClientRect();
        if (document.documentElement.scrollWidth > innerWidth) results.push('horizontal overflow');
        const nav = all('.nav-inner a').map(rect);
        for (const [i, a] of nav.entries()) {
          if (
            !a.width ||
            a.left < 0 ||
            a.right > innerWidth + 1 ||
            a.top < -1 ||
            a.bottom > rect(document.querySelector('.site-head')).bottom + 1
          )
            results.push('header link ' + i);
          if (
            nav
              .slice(i + 1)
              .some(
                (b) =>
                  b.left < a.right - 1 &&
                  b.right > a.left + 1 &&
                  b.top < a.bottom - 1 &&
                  b.bottom > a.top + 1,
              )
          )
            results.push('header collision ' + i);
        }
        for (const n of all(
          '.node,.station,.workflow li,.result,.feature,.nav-inner,.facts,.goals,.study nav,.case-links,.hero,.contact-links,.timeline, .school-details',
        )) {
          if (n.scrollWidth > n.clientWidth + 2 || n.scrollHeight > n.clientHeight + 2)
            results.push('clipping ' + n.className);
        }
        if (isCase) {
          const stations = all('.stage');
          const mobile = innerWidth <= 760;
          const wires = all('.wire');
          if (
            wires.length !== stations.length - 1 ||
            wires.length < 2 ||
            all('.fork .station').length !== 2
          )
            results.push('architecture branches');
          wires.forEach((wire, i) => {
            const path = wire.querySelector(mobile ? '.down' : '.across');
            const box = rect(wire),
              prev = rect(stations[i]),
              next = rect(stations[i + 1]);
            const gap = mobile
              ? [box.top - prev.bottom, box.bottom - next.top]
              : [box.left - prev.right, box.right - next.left];
            if (
              gap.some((n) => Math.abs(n) > 1) ||
              path.getTotalLength() < 99 ||
              getComputedStyle(path).display === 'none' ||
              Math.min(box.width, box.height) < 25
            )
              results.push('architecture connector ' + i);
          });
          const steps = all('.workflow li').map(rect);
          if (
            steps.length !== 4 ||
            all('.step-arrow').length !== 3 ||
            !steps
              .slice(1)
              .every((box, i) =>
                mobile ? box.top >= steps[i].bottom - 1 : box.left >= steps[i].right - 1,
              )
          )
            results.push('workflow path');
        } else {
          for (const sel of ['#journey li', '.timeline > li']) {
            const rows = all(sel).map(rect);
            if (rows.length < 2 || !rows.slice(1).every((box, i) => box.top >= rows[i].bottom - 1))
              results.push('timeline order');
          }
          const sizes = all('footer h2, footer p, .contact-links').map((n) =>
            parseFloat(getComputedStyle(n).fontSize),
          );
          if (sizes[0] > 42 || sizes[1] > 15 || sizes[2] > 16) results.push('footer type');
        }
        return results;
      }, isCase);
      if (issues.length) errors.push([page.url(), width, issues]);
      if (width === 390 || width === 1440) await audit(page.url() + ' ' + width);
    }
  }
  async function anchored(id) {
    await page.waitForFunction((id) => {
      const target = document.getElementById(id);
      if (!target || location.hash !== '#' + id) return false;
      const y = target.getBoundingClientRect().top;
      const header = document.querySelector('.site-head').offsetHeight;
      return id === 'top'
        ? scrollY < 2
        : Math.abs(y - header) < 3 ||
            (y >= header - 1 &&
              y < innerHeight &&
              scrollY + innerHeight >= document.documentElement.scrollHeight - 2);
    }, id);
  }
  await page.goto(url);
  await ready();
  assert.match(await el('#why-me h2').innerText(), /Why Should We Hire Agam Singh\?/);
  assert.equal(await el('#projects h2').innerText(), 'Projects');
  assert.equal(await el('#projects article:visible').count(), 9);
  assert.equal(await el('#journey li:visible').count(), 6);
  assert.equal(await el('#education .school-details p:visible').count(), 5);
  assert.equal(await el('#skills a').count(), 0);
  assert.equal(await el('#skills h3').count(), 5);
  assert.deepEqual(await el('.timeline h3').allInnerTexts(), [
    'Machine Learning Intern',
    'Web Development Intern',
  ]);
  assert.equal(await el('#training h2').innerText(), 'Training & Recognition');
  assert.equal(await el('#training article:visible').count(), 4);
  const links = await el('.feature h3 a').evaluateAll((links) => links.map((a) => a.href));
  assert.equal(new Set(links).size, 9);
  assert.deepEqual(
    await el('.strength-links a:first-child').evaluateAll((links) => links.map((a) => a.href)),
    [links[1], links[2], links[0]],
  );
  await layout(false);
  await page.keyboard.press('Tab');
  assert.ok(await el('.skip').evaluate((link) => link === document.activeElement));
  await page.keyboard.press('Enter');
  await el('main:focus').waitFor();
  await el('#navigation a[href="#journey"]').focus();
  await page.keyboard.press('Enter');
  await anchored('journey');
  await page.setViewportSize({ width: 844, height: 390 });
  await click('#navigation a[href="#education"]');
  await page.waitForFunction(
    () => Math.abs(document.getElementById('education').getBoundingClientRect().top) < 2,
  );
  await size(390);
  await click('.monogram');
  await anchored('top');

  for (const width of [1440, 390, 320]) {
    await size(width);
    for (const id of [...ids.slice(1), 'top']) {
      await click('#navigation a[href="#' + id + '"]');
      await anchored(id);
      await page.waitForFunction(
        (id) => document.querySelector('#navigation [aria-current]')?.hash === '#' + id,
        id,
      );
    }
    await click('.talk');
    await anchored('contact');
    await click('.end a:last-child');
    await anchored('top');
  }
  await click('[aria-label="Copy email"]');
  await el('[role=status]').getByText('Copied').waitFor();
  assert.equal(
    'mailto:' + (await page.evaluate(() => navigator.clipboard.readText())),
    await el('.contact-links a').first().getAttribute('href'),
  );
  assert.match(await el('.contact-links a').last().getAttribute('href'), /^tel:\+\d+$/);
  for (const [path, count] of [
    [resumePath, 1],
    [paperPath, 9],
  ]) {
    const file = await page.request.get(new URL(path, url).href);
    assert.equal(file.status(), 200);
    assert.match(file.headers()['content-type'], /application\/pdf/);
    const pdf = (await file.body()).toString('latin1');
    assert.ok(pdf.startsWith('%PDF-'));
    assert.equal(pdf.match(/\/Type\s*\/Page\b/g)?.length, count);
  }
  const [download] = await Promise.all([page.waitForEvent('download'), click('.hero [download]')]);
  assert.equal('/' + download.suggestedFilename(), resumePath);
  assert.equal(await download.failure(), null);
  assert.equal(await el('#experience .text-link').first().getAttribute('href'), resumePath);
  assert.equal(await el('.strength-links [target="_blank"]').getAttribute('href'), paperPath);
  await click('.hero [href="#projects"]');
  await anchored('projects');
  await click('.feature:first-child h3 a');
  await page.waitForURL(links[0]);
  await page.goBack();
  await el('#projects').waitFor();
  await page.goForward();
  await page.waitForURL(links[0]);
  console.log('Checked all home sections, keyboard-accessible anchors, clipboard, history and PDFs.');
  const titles = new Set();
  for (const [i, link] of links.entries()) {
    await page.waitForURL(link);
    const response = await page.reload();
    const html = await response.text();
    assert.equal(response.status(), 200);
    assert.match(html, /<article class="study/);
    assert.ok(!html.includes('agra-studio.webp'));
    await ready();
    const title = await page.title();
    assert.equal(await el('meta[property="og:title"]').getAttribute('content'), title);
    assert.equal(
      await el('meta[name="description"]').getAttribute('content'),
      await el('.lead').innerText(),
    );
    titles.add(title);
    for (const s of [
      '.goals',
      '.facts',
      '.architecture',
      '.workflow',
      '.engineering',
      '.tradeoffs',
      '.result',
    ]) {
      assert.ok(await el(s).isVisible(), s + ' on ' + link);
    }
    if (i === 0) {
      assert.equal(await el('.case-links .primary').getAttribute('href'), paperPath);
      assert.equal(await el('.citation a').getAttribute('href'), paperPath + '#page=7');
      assert.equal(await el('.evidence img').count(), 3);
      assert.match(await el('.measurements').innerText(), /31.8%/);
      assert.match(await el('.measurements').innerText(), /38.5%/);
    }
    if (i === 6) assert.equal(await el('.ocean img').count(), 1);
    assert.deepEqual(await el('.study nav a').evaluateAll((links) => links.map((a) => a.href)), [
      links[(i + 8) % 9],
      links[(i + 1) % 9],
    ]);
    assert.equal(await el('.back').getAttribute('href'), '/#projects');
    await layout(true);
    console.log('Checked ' + title);
    await size(i % 2 ? 390 : 1440);
    await click('.study nav a:last-child');
  }
  assert.equal(titles.size, 9);
  await page.waitForURL(links[0]);
  await click('.study nav a:first-child');
  await page.waitForURL(links[8]);
  await click('.back');
  await anchored('projects');
  await size(390);
  for (const [i, link] of links.entries()) {
    await click('.feature:nth-child(' + (i + 1) + ') h3 a');
    await page.waitForURL(link);
    await ready();
    await click('.talk');
    await anchored('contact');
    await click('.end a:last-child');
    await anchored('top');
    const id = ids[i % ids.length];
    await click('#navigation a[href="/#' + id + '"]');
    await anchored(id);
  }
  await page.goto(url + '#/projects/institution-map-navigation');
  await page.waitForURL(links[0]);
  await click('.monogram');
  await anchored('top');
  await page.goto(url + '#journey');
  await page.reload();
  await anchored('journey');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    'smooth',
  );
  await click('#navigation a[href="#skills"]');
  await anchored('skills');
  assert.deepEqual(errors, []);
  console.log(
    'Passed all 10 pages at ' +
      widths.length +
      ' widths, 18 diagrams, navigation, deep links, and 20 axe checks.',
  );
});
