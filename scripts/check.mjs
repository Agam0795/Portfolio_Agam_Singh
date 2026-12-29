import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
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
    if (m.type() === 'error') errors.push([m.location().url, m.text()]);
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
  async function checkPassportLayout(width) {
    const single = width < 820;
    await page.waitForSelector(single ? '#journey[data-book=single]' : '#journey[data-book=spread]');
    const issues = await page.evaluate(async (single) => {
      const root = document.querySelector('#journey');
      const buttons = [...root.querySelectorAll('.pp-page-number')];
      const results = [];
      if (buttons.length !== (single ? 8 : 5)) results.push('page count');
      for (const [i, button] of buttons.entries()) {
        button.click();
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const faces = [...root.querySelectorAll('.pp-face[data-view=open]')];
        const expected = single ? [i] : i === 0 ? [0] : i === 4 ? [7] : [i * 2 - 1, i * 2];
        if (faces.map((el) => el.dataset.page).join() !== expected.join())
          results.push('wrong sheet ' + i);
        for (const face of faces) {
          const box = face.getBoundingClientRect(),
            content = face.querySelector('.pp-content');
          if (
            box.left < 0 ||
            box.right > innerWidth + 1 ||
            box.height < 300 ||
            getComputedStyle(face).visibility !== 'visible'
          )
            results.push('passport layout ' + i);
          if (
            content &&
            (content.scrollHeight > content.clientHeight + 2 ||
              content.scrollWidth > content.clientWidth + 2)
          )
            results.push('passport clipping ' + i);
          if (face.classList.contains('pp-holder')) {
            const portrait = face.querySelector('.pp-portrait').getBoundingClientRect();
            const fields = face.querySelectorAll('dt, dd, .pp-reader');
            if (Math.abs(portrait.width / portrait.height - 7 / 9) > 0.01)
              results.push('passport photo aspect ratio');
            if ([...fields].some((field) => field.scrollWidth > field.clientWidth + 1))
              results.push('passport profile overflow');
          }
          const rows = [...face.querySelectorAll('li')].map((el) => el.getBoundingClientRect());
          if (rows.some((r, j) => j > 0 && r.top < rows[j - 1].bottom - 1))
            results.push('timeline order ' + i);
        }
      }
      buttons[0].click();
      return results;
    }, single);
    if (issues.length) errors.push(['passport', width, issues]);
  }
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
      if (!isCase) await checkPassportLayout(width);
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
          '.node,.station,.workflow li,.result,.feature,.nav-inner,.facts,.goals,.study nav,.case-links,.hero,.contact-links,.timeline, .academic article,.modules article,.end,.sample-controls,.search-pair figure',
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
          const rows = all('.timeline > li').map(rect);
          if (rows.length < 2 || !rows.slice(1).every((box, i) => box.top >= rows[i].bottom - 1))
            results.push('timeline order');
          const controls = all('.pp-controls button').map(rect);
          if (
            controls.some((b) => b.width < 24 || b.height < 24 || b.left < 0 || b.right > innerWidth + 1)
          )
            results.push('passport controls');
          const cards = all('#why-me .strength').map(rect);
          if (
            cards.length !== 3 ||
            cards
              .slice(1)
              .some((item, i) =>
                innerWidth <= 760
                  ? item.top < cards[i].bottom
                  : item.top !== cards[0].top || item.left < cards[i].right,
              )
          )
            results.push('hiring cards');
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
  async function checkMap() {
    const path = el('.route-line');
    const initial = await path.getAttribute('d');
    await click('.campus-demo button');
    assert.notEqual(await path.getAttribute('d'), initial);
    await el('.campus-demo button').press('Enter');
    assert.equal(await path.getAttribute('d'), initial);
  }
  async function checkAudio() {
    const range = el('.audio-demo input');
    await range.press('Home');
    assert.match(await range.getAttribute('aria-valuetext'), /^0% vocals/);
    await range.press('ArrowRight');
    assert.match(await range.getAttribute('aria-valuetext'), /^1% vocals/);
    await range.press('End');
    assert.match(await range.getAttribute('aria-valuetext'), /^100% vocals/);
  }
  await page.goto(url);
  await ready();
  assert.match(await el('#why-me h2').innerText(), /Why Should We Hire Agam Singh\?/);
  assert.deepEqual(await el('#why-me .strength h3:visible').allInnerTexts(), [
    'Full-Stack Apps',
    'Applied AI & ML',
    'Campus Research',
  ]);
  assert.equal(await el('#projects h2').innerText(), 'Projects');
  assert.equal(await el('#projects article:visible').count(), 7);
  assert.equal(await el('#journey .pp-face').count(), 8);
  assert.equal(await el('#journey .pp-track li').count(), 6);
  assert.equal(await el('#journey .pp-postage').count(), 4);
  assert.deepEqual(await el('.pp-records h4').allTextContents(), [
    'Class 10th',
    'Class 12th',
    'B.Sc. (Hons.) Computer Science',
  ]);
  assert.match(await el('.pp-studies').textContent(), /2023–2027 · Expected May 2027/);
  await el('#journey[data-book]').waitFor();
  assert.equal(await el('#education .academic article:visible').count(), 3);
  assert.equal(await el('.hero [download],#journey img:not(.pp-portrait img)').count(), 0);
  const holder = el('.pp-holder[data-page="1"]');
  assert.equal(await holder.locator('.pp-portrait img').getAttribute('alt'), 'Agam Singh');
  assert.deepEqual(await holder.locator('.pp-id dd').allTextContents(), [
    'Agam Singh',
    'Male',
    'Developer',
  ]);
  assert.match(await holder.locator('.pp-personal dd').first().textContent(), /Agra.*Uttar Pradesh/);
  assert.equal(
    await holder.locator('a').getAttribute('href'),
    await el('footer [href^="tel:"]').getAttribute('href'),
  );
  assert.equal(await el('footer .profile-link svg').count(), 5);
  assert.equal(
    await el('footer [aria-label="WhatsApp"]').getAttribute('href'),
    'https://wa.me/' + (await el('footer [href^="tel:"]').getAttribute('href')).replace(/\D/g, ''),
  );
  assert.equal(await el('#skills a').count(), 0);
  assert.equal(await el('#skills h3').count(), 6);
  assert.match(await el('#skills').innerText(), /Data cleaning/);
  assert.match(await el('#education').innerText(), /Current CGPA 7.3/);
  assert.equal(
    await el('footer .profile-link[aria-label="LinkedIn"]').getAttribute('href'),
    'https://www.linkedin.com/in/agam0795',
  );
  assert.equal(await el('footer .profile-link[aria-label]').count(), 5);
  const idsInPage = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.hash)
      .filter((h) => !document.getElementById(h.slice(1))),
  );
  assert.deepEqual(idsInPage, []);
  const sitemap = await (await page.request.get(url + 'sitemap.xml')).text();
  assert.equal((sitemap.match(/<loc>/g) || []).length, 8);
  assert.ok(linksInSitemap(sitemap));
  function linksInSitemap(xml) {
    return (
      xml.includes('/projects/institution-map-navigation/') && !xml.includes('/projects/vocal-separate/')
    );
  }

  assert.deepEqual(await el('.timeline h3').allInnerTexts(), [
    'Machine Learning Intern',
    'Web Development Intern',
  ]);
  assert.equal(await el('#training h2').innerText(), 'Training & Recognition');
  assert.equal(await el('#training article:visible').count(), 4);
  const links = await el('.feature h3 a').evaluateAll((links) => links.map((a) => a.href));
  assert.equal(new Set(links).size, 7);
  assert.deepEqual(
    await el('.strength-links a:first-child').evaluateAll((links) => links.map((a) => a.href)),
    [links[1], links[2], links[0]],
  );
  assert.deepEqual(
    await el('.pp-project a').evaluateAll((items) => items.map((a) => a.href)),
    links.slice(0, 4),
  );
  await layout(false);
  assert.equal(
    JSON.parse(await el('script[type="application/ld+json"]').textContent()).mainEntity.name,
    'Agam Singh',
  );
  for (const width of [390, 1096]) {
    await size(width);
    await checkMap();
    await checkAudio();
    await el(width < 820 ? '#journey[data-book=single]' : '#journey[data-book=spread]').waitFor();
    for (const i of width < 820 ? [1, 4, 5, 6] : [1, 2, 3]) {
      await el('.pp-page-number').nth(i).click();
      for (const anchor of await el('.pp-page[data-view=open] a').all())
        await anchor.click({ trial: true });
    }
    await el('.pp-page-number').first().click();
  }
  await page.goto(url);
  await ready();
  await page.keyboard.press('Tab');
  assert.ok(await el('.skip[href="#main-content"]').evaluate((link) => link === document.activeElement));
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
  const [download] = await Promise.all([page.waitForEvent('download'), click('footer [download]')]);
  assert.equal('/' + download.suggestedFilename(), resumePath);
  assert.equal(await download.failure(), null);
  const suppliedResume = await readFile('public' + resumePath);
  assert.ok((await readFile(await download.path())).equals(suppliedResume), 'Résumé download changed');
  assert.equal(await el('footer [download]').first().getAttribute('href'), resumePath);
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
    assert.ok(!html.includes('as="image"'));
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
    if (i === 2)
      assert.deepEqual(await el('.modules h3').allInnerTexts(), [
        'Audio Separation',
        'Vocal Separation',
        'Speech Enhancement',
      ]);
    if (i === 4) assert.equal(await el('.ocean img').count(), 1);
    assert.deepEqual(await el('.study nav a').evaluateAll((links) => links.map((a) => a.href)), [
      links[(i + 6) % 7],
      links[(i + 1) % 7],
    ]);
    assert.equal(await el('.back').getAttribute('href'), '/#projects');
    if (i === 6) assert.equal(await el('.hardware img').count(), 2);
    assert.match(sitemap, new RegExp(new URL(link).pathname));
    assert.equal(await el('footer [download]').getAttribute('href'), resumePath);
    assert.equal(await el('footer .profile-link').count(), 5);
    if (i === 4)
      assert.equal(
        await el('.case-links .text-link').getAttribute('href'),
        'https://dynamic-ocean-pathfinding-visualizer.vercel.app/',
      );

    const data = JSON.parse(await el('script[type="application/ld+json"]').textContent());
    assert.equal(data['@type'], 'CreativeWork');
    assert.equal(new URL(data.url).pathname, new URL(link).pathname);
    assert.equal(data.url, await el('link[rel=canonical]').getAttribute('href'));
    await layout(true);
    await size(i % 2 ? 390 : 1440);
    await click('.trace');
    await el('.stage[data-lit=true]').first().waitFor();
    await click('.trace');
    await el('.graph[data-tracing=false]').waitFor();
    if (i === 0) {
      await checkMap();
      const sample = el('.search-pair figcaption span');
      const progress = el('.sample-controls input[type=range]');
      const paths = el('.search-pair polyline');
      for (const closed of [false, true]) {
        await el('.sample-controls input[type=checkbox]').setChecked(closed);
        const counts = closed ? [63, 127] : [37, 125];
        const moves = closed ? 23 : 21;
        assert.deepEqual(
          await sample.allTextContents(),
          counts.map((n) => n + ' cells explored · ' + moves + ' moves'),
        );
        for (const line of await paths.all()) {
          const points = await line.evaluate((el) => Array.from(el.points, (p) => [p.x, p.y]));
          assert.equal(points.length, moves + 1);
          assert.equal(
            points.some(([x, y]) => x === 190 && y === 90),
            !closed,
          );
          for (let n = 1; n < points.length; n++)
            assert.equal(
              Math.abs(points[n][0] - points[n - 1][0]) + Math.abs(points[n][1] - points[n - 1][1]),
              20,
            );
        }
        await progress.press('Home');
        assert.equal(await paths.count(), 0);
        assert.deepEqual(await sample.allTextContents(), Array(2).fill('1 cell explored · Searching'));
        await progress.press('ArrowRight');
        assert.equal(await progress.inputValue(), '2');
        await progress.press('End');
        assert.equal(await paths.count(), 2);
      }
    }
    if (i === 2) await checkAudio();
    if (i === 6) {
      const range = el('.moisture input');
      await range.press('Home');
      assert.match(await el('.moisture [role=status]').innerText(), /0% · Pump on/);
      await range.press('End');
      assert.match(await el('.moisture [role=status]').innerText(), /100% · Pump off/);
    }
    console.log('Checked ' + title);
    await size(i % 2 ? 390 : 1440);
    await click('.study nav a:last-child');
  }
  assert.equal(titles.size, 7);
  await page.waitForURL(links[0]);
  await click('.study nav a:first-child');
  await page.waitForURL(links[6]);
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
  for (const alias of ['speech-enhancement-system', 'vocal-separate']) {
    await page.goto(url + 'projects/' + alias + '/');
    await page.waitForURL(links[2]);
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
  async function atPage(index) {
    await page.waitForFunction(
      (i) => document.querySelector('#journey')?.dataset.current === String(i),
      index,
    );
    await el('.pp-book').evaluate(async (book) => {
      await Promise.allSettled(book.getAnimations({ subtree: true }).map((a) => a.finished));
    });
    const current = el('.pp-page-number[aria-current]');
    const folios = await el('.pp-page[data-view=open] .pp-kicker b').allTextContents();
    if (folios.length) {
      assert.equal(await current.innerText(), folios.map((n) => n.slice(-2)).join('–'));
    } else {
      assert.equal(await current.getAttribute('aria-label'), index === 0 ? 'Front cover' : 'Back cover');
    }
  }
  async function turnLeaf(forward) {
    const leaves = el('.pp-page[data-view=open]');
    const leaf = forward ? leaves.last() : leaves.first();
    const { width } = await leaf.boundingBox();
    await leaf.click({ position: { x: width * (forward ? 0.8 : 0.2), y: 36 } });
  }
  for (const [width, height] of [
    [1280, 720],
    [390, 844],
    [320, 668],
  ]) {
    await page.setViewportSize({ width, height });
    await el(width < 820 ? '#journey[data-book=single]' : '#journey[data-book=spread]').waitFor();
    await el('.pp-page-number').first().click();
    await el('#journey').evaluate((n) => n.scrollIntoView({ behavior: 'instant' }));
    await atPage(0);
    await click('.pp-cover[data-view=open] .pp-open');
    await atPage(1);
    await turnLeaf(true);
    await atPage(2);
    await turnLeaf(false);
    await atPage(1);
    await click('.pp-forward');
    await atPage(2);
    await click('.pp-prev');
    await atPage(1);
    await el('.pp-forward').press('ArrowRight');
    await atPage(2);
    await el('.pp-forward').press('End');
    await atPage(width < 820 ? 7 : 4);
    assert.equal(await el('.pp-back:visible').count(), 1);
    await click('.pp-back .pp-open');
    await atPage(width < 820 ? 6 : 3);
    await turnLeaf(true);
    await atPage(width < 820 ? 7 : 4);
    await click('.pp-forward');
    await atPage(0);
    const y = await page.evaluate(() => scrollY);
    await page.mouse.move(width / 2, height / 2);
    await page.mouse.wheel(0, 520);
    await page.waitForFunction((y) => scrollY > y + 350, y);
    assert.equal(await el('#journey').getAttribute('data-current'), '0');
    assert.equal(await el('.pp-desk').evaluate((e) => getComputedStyle(e).position), 'relative');
    assert.ok(await el('#experience').evaluate((e) => e.getBoundingClientRect().top < innerHeight));
  }
  console.log(
    'Checked passport clicks, previous and last page, keyboard controls and uninterrupted scrolling.',
  );
  await click('#navigation a[href="#skills"]');
  await anchored('skills');
  await click('#navigation a[href="#projects"]');
  await anchored('projects');
  await checkMap();
  await checkAudio();
  assert.deepEqual(errors, []);
  console.log(
    'Passed all 8 pages at ' +
      widths.length +
      ' widths, 14 diagrams, navigation, deep links, and 16 axe checks.',
  );
});
