import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const work = [
  'property-control',
  'logistics-accounting',
  'prolex-calculators',
  'astrolab',
  'dental-clinic',
  'dinamo',
];
const pages = ['/', '/about/', '/cv/', '/404.html', ...work.map((slug) => `/work/${slug}/`)];

for (const path of pages) {
  test(`${path} is accessible, fits the screen and logs no errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));

    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
      [],
    );
    expect(problems).toEqual([]);
  });
}

test('every internal link and file resolves', async ({ page, request }) => {
  const found = new Set<string>(['/robots.txt', '/sitemap-index.xml', '/og.png']);
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href], link[rel~="icon"]')
      .evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      const own = ['http://localhost:4321', 'https://katonr32.github.io'].includes(url.origin);
      if (own) found.add(url.pathname);
    }
  }
  for (const path of found) expect((await request.get(path)).status(), path).toBe(200);
});

test('the day strip starts at the current time in Chișinău', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-21T23:30:00Z'));
  await page.goto('/');
  await expect(page.locator('[data-readout]')).toHaveText(
    '01:30 in Chișinău. Next: nightly accounting sync at 02:00.',
  );
});

test('the day strip can be moved by keyboard and returned to now', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-21T10:00:00Z'));
  await page.goto('/');
  const slider = page.getByRole('slider', { name: 'Time of day in Chișinău' });
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(slider).toHaveAttribute('aria-valuetext', '00:00');
  await expect(page.locator('[data-readout]')).toContainText('00:00 in Chișinău');

  await page.getByRole('button', { name: 'Back to now' }).click();
  await expect(slider).toHaveAttribute('aria-valuetext', '12:00');
  await expect(page.getByRole('button', { name: 'Back to now' })).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the home page still shows the schedule and the work', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Cameras checked' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Logistics accounting' })).toBeVisible();
    // The time of the build must not be shown as the time now.
    for (const part of ['slider', 'readout', 'now']) {
      await expect(page.locator(`[data-${part}]`)).toBeHidden();
    }
  });
});
