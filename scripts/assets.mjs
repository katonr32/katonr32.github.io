// Regenerates the two files made from the site itself: the CV as a PDF and the share image.
// Run `npm run build && npm run preview` first, then `npm run assets` and commit the result.
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL ?? 'http://localhost:4321';
const browser = await chromium.launch();

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

  await page.goto(`${base}/cv/`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: 'public/dumitru-vataman-cv.pdf',
    format: 'A4',
    margin: { top: '13mm', bottom: '12mm', left: '15mm', right: '15mm' },
    printBackground: true,
    tagged: true,
  });

  await page.goto(base);
  // The live time would be stale in a picture, so the share image keeps only the drawing.
  await page.addStyleTag({
    content: `.top nav, .hero .lead, .intro p { display: none !important }
      .hero { padding-block: 2.25rem 2.5rem !important }
      .hero h1 { font-size: 5rem !important }`,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/og.png' });
} finally {
  await browser.close();
}
