import { chromium } from '@playwright/test';
import path from 'node:path';

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
await page.screenshot({ path: path.resolve('docs/screenshots/00-bootstrap-baseline-desktop.png'), fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: path.resolve('docs/screenshots/00-bootstrap-baseline-mobile.png'), fullPage: true });
console.log(JSON.stringify({
  title: await page.title(),
  desktopViewport: '1440x1000',
  mobileViewport: '390x844',
  scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth),
  clientWidth: await page.evaluate(() => document.documentElement.clientWidth),
}, null, 2));
await browser.close();
