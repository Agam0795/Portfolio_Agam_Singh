import { writeFile } from 'node:fs/promises';
import { runInBrowser } from './browser.mjs';

await runInBrowser('dev', async (browser, url) => {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print' });
  await page.goto(url);
  await page.waitForSelector('.print-only h2');
  await page.evaluate(async () => {
    document.title = 'Agam Singh | Resume';
    await document.fonts.ready;
  });
  const pdf = await page.pdf({
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
  if (pages !== 1) throw Error('Expected one resume page, got ' + pages);
  await writeFile('public/Agam-Singh-Resume.pdf', pdf);
  console.log('Generated a one-page PDF.');
});
