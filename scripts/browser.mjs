import { chromium } from 'playwright-core';
import { createServer, preview } from 'vite';

export async function runInBrowser(mode, check) {
  const address = { host: '127.0.0.1', port: 0 };
  const server =
    mode === 'preview' ? await preview({ preview: address }) : await createServer({ server: address });
  if (mode !== 'preview') await server.listen();
  let browser;
  try {
    browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
    await check(browser, server.resolvedUrls.local[0]);
  } finally {
    await browser?.close();
    await server.close();
  }
}
