import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { expect, test } from '@playwright/test';

test.use({ launchOptions: { executablePath: process.env.CHROMIUM_PATH } });

const types: Record<string, string> = {
  '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
  '.txt': 'text/plain', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
};

test.beforeEach(async ({ page }) => {
  await page.route('http://wensboom.test/**', async route => {
    const pathname = new URL(route.request().url()).pathname;
    let path = join('out', pathname);
    if (pathname.endsWith('/')) path = join(path, 'index.html');
    try {
      await route.fulfill({
        body: await readFile(path),
        contentType: types[extname(path)],
      });
    } catch {
      await route.fulfill({ status: 404 });
    }
  });
});

const logos = {
  fontys: ['fontys.jpg', 'anders-eindhoven.png', 'wijeindhoven.jpg'],
  klokhuis: ['klokhuis.png', 'lev-laarbeek.svg'],
};

const reviewWidths = [360, 390, 430, 768];
const transparentLogos = ['fontys.jpg', 'wijeindhoven.jpg', 'klokhuis.png'];

for (const location of ['fontys', 'klokhuis'] as const) {
  for (const width of [320, ...reviewWidths, 1440]) {
    test(`${location} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width >= 768 ? 900 : 844 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const pageErrors: string[] = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400 && /\/(art|brand|fonts)\//.test(response.url())) {
          pageErrors.push(response.url());
        }
      });
      await page.goto(`http://wensboom.test/${location}/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(/De Wensboom\s*2026/);
      if (location === 'fontys') {
        await expect(page.getByRole('heading', { name: 'Alle 36 kerstwensen zijn opgehaald!' })).toBeVisible();
        await expect(page.locator('#meter-count')).toHaveText('36/36 – 100%');
        await expect(page.getByRole('progressbar', { name: 'Kerstwensen opgehaald' })).toHaveAttribute('value', '36');
        await expect(page.getByRole('progressbar', { name: 'Kerstwensen opgehaald' })).toHaveAttribute('max', '36');
        await expect(page.locator('#gift-count')).toHaveText('23/36');
        await expect(page.getByRole('progressbar', { name: 'Cadeautjes ingeleverd' })).toHaveAttribute('value', String(2300 / 36));
        await expect(page.getByRole('heading', { name: '36 wensen. 36 kinderen. Ontelbaar veel kerstmagie.' })).toBeVisible();
        await expect(page.getByText(/het juiste nummer en samen met de kerstbal, uiterlijk donderdag 17 december 2026/)).toBeVisible();
        await expect(page.getByText('Kan ik online een kerstbal kiezen?', { exact: true })).toHaveCount(0);
        await expect(page.locator('.tree-gifts .gift-stack')).toHaveCount(3);
        await expect(page.locator('.tree-gifts')).toHaveCSS('animation-name', 'none');
        expect(await page.locator('.celebration-dust').evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('none');
      } else {
        await expect(page.getByText('Binnenkort vind je hier de actuele stand.')).toBeVisible();
        await expect(page.locator('progress')).toHaveCount(0);
        await expect(page.getByText('De Wensboom is in voorbereiding.')).toBeVisible();
        await expect(page.locator('.celebration-dust')).toHaveCount(0);
        await expect(page.getByText(/uiterlijk donderdag 17 december 2026/)).toBeVisible();
        await expect(page.getByText(/tweedehands in uitstekende staat/)).toBeVisible();
        await expect(page.getByText(/nummer van de kerstbal duidelijk zichtbaar.*kerstbal houden/)).toBeVisible();
      }
      expect(await page.locator('html').evaluate(el => el.scrollWidth)).toBe(width);
      const bodyCopy = location === 'fontys' ? '.celebration-note p' : '.steps p';
      expect(await page.locator(bodyCopy).first().evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
      const logoHeights: number[] = [];
      for (const [index, logo] of logos[location].entries()) {
        const img = page.locator('.partners img').nth(index);
        await expect(img).toHaveAttribute('src', '/brand/' + logo);
        expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
        const frame = await img.boundingBox();
        expect(frame?.width).toBeGreaterThan(10);
        expect(frame?.height).toBeGreaterThan(10);
        logoHeights.push(frame!.height);
        if (transparentLogos.includes(logo)) {
          const expected = '/brand/transparent/' + logo.replace(/\.(jpg|png)$/, '.webp');
          expect(await img.evaluate((el: HTMLImageElement) => new URL(el.currentSrc).pathname)).toBe(expected);
        }
      }
      expect(Math.max(...logoHeights) - Math.min(...logoHeights)).toBeLessThan(1);
      await expect(page.locator('.partners img')).toHaveCount(logos[location].length);
      const copyright = page.locator('footer').getByText('© JHed', { exact: true });
      if (location === 'fontys') await expect(copyright).toBeVisible();
      else await expect(copyright).toHaveCount(0);
      await expect(page.locator('.site-nav button')).toHaveCount(location === 'fontys' ? 2 : 0);
      expect(await page.locator('.snow').evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('none');
      expect(await page.locator('.snow').evaluate(el => getComputedStyle(el, '::after').animationName)).toBe('none');
      await expect(page.locator('.tree-sparks i').first()).toHaveCSS('animation-name', 'none');
      await expect(page.locator('.chimney-smoke i').first()).toHaveCSS('animation-name', 'none');
      const cta = page.getByRole('link', { name: location === 'fontys' ? 'Zo lever je je cadeau in' : 'Zo doe je mee' });
      const treeLocation = page.locator('.tree-location');
      if (location === 'fontys') await expect(treeLocation.getByText('R13 · 2e verdieping', { exact: true })).toBeVisible();
      else await expect(treeLocation).toHaveCount(0);
      if (reviewWidths.includes(width)) await expect(cta).toBeInViewport({ ratio: 1 });
      if (process.env.WRITE_SCREENSHOTS && (width === 390 || width === 1440)) {
        await page.evaluate(() => document.fonts.ready);
        await page.locator('.hero').screenshot({
          path: `docs/review-polish/${location}-${width}-hero.jpg`,
          type: 'jpeg',
          quality: 90,
        });
        await page.locator('footer').screenshot({
          path: `docs/review-polish/${location}-${width}-footer.jpg`,
          type: 'jpeg',
          quality: 90,
        });
      }
      await cta.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#meedoen$/);
      await expect(page.locator('#meedoen')).toBeFocused();
      const question = page.locator('summary').first();
      await question.focus();
      await page.keyboard.press('Enter');
      await expect(question.locator('..')).toHaveAttribute('open', '');
      if (location === 'fontys') {
        const english = page.getByRole('button', { name: 'EN', exact: true });
        await english.focus();
        await page.keyboard.press('Enter');
        await expect(english).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.getByText(/Thursday,? 17 December 2026/)).toBeVisible();
        await expect(treeLocation.getByText('R13 · Second floor', { exact: true })).toBeVisible();
        await expect(page.getByRole('heading', { name: 'All 36 Christmas wishes have been claimed!' })).toBeVisible();
        await expect(page.getByRole('progressbar', { name: 'Christmas wishes claimed' })).toHaveAttribute('value', '36');
        await expect(page.getByRole('heading', { name: 'Gifts dropped off' })).toBeVisible();
        await expect(page.locator('#gift-count')).toHaveText('23/36');
        await expect(page.getByRole('progressbar', { name: 'Gifts dropped off' })).toHaveAttribute('value', String(2300 / 36));
        await expect(page.getByRole('heading', { name: '36 wishes. 36 children. Countless moments of Christmas magic.' })).toBeVisible();
        await expect(page).toHaveURL(/\/fontys\//);
        await page.getByRole('button', { name: 'NL' }).click();
        await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
      } else {
        await expect(page.getByRole('button', { name: 'EN', exact: true })).toHaveCount(0);
      }
      expect(pageErrors).toEqual([]);
    });
  }
}

test('location choice and default motion', async ({ page }) => {
  await page.goto('http://wensboom.test/');
  await page.getByRole('link', { name: 'OBS Het Klokhuis' }).click();
  await expect(page).toHaveURL(/\/klokhuis\/$/);
  const snow = page.locator('.snow');
  expect(await snow.evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('snow');
  expect(await snow.evaluate(el => getComputedStyle(el, '::after').animationName)).toBe('snow-front');
  await expect(page.locator('.chimney-smoke i').first()).toHaveCSS('animation-name', 'chimney-smoke');
  const lights = page.locator('.tree-sparks i');
  await expect(lights.first()).toHaveCSS('animation-name', 'tree-sparkle');
  const delays = await lights.evaluateAll(elements => elements.map(el => getComputedStyle(el).animationDelay));
  expect(new Set(delays).size).toBeGreaterThan(2);
});
