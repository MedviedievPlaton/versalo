import { expect, test, type Page } from '@playwright/test';

const leadEvents = (page: Page) =>
  page.evaluate(() => (window.dataLayer ?? []).filter((entry) => entry.event === 'generate_lead'));

const noHorizontalScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

test('renders required content', async ({ page }) => {
  await expect(page.locator('h1')).toHaveText('Sell in 30 languages by Friday');
  await expect(page.locator('.card')).toHaveCount(3);
  const pricing = page.locator('#signup .price');
  await expect(pricing).toContainText('Starter');
  await expect(pricing).toContainText('$19/month');
});

test('has SEO and Open Graph tags with absolute URLs', async ({ page }) => {
  await expect(page).toHaveTitle(/Versalo/);
  for (const selector of [
    'meta[name="description"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
  ]) {
    await expect(page.locator(selector)).toHaveAttribute('content', /\S/);
  }
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/.+\/versalo\/$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/.+\/versalo\/og\.png$/);
});

test('fits a 390px screen without sideways scrolling', async ({ page }) => {
  expect(await noHorizontalScroll(page)).toBe(true);
});

test('shows errors next to empty fields and does not track', async ({ page }) => {
  await page.getByRole('button', { name: 'Get started' }).click();
  await expect(page.locator('#name-error')).toHaveText('Please enter your name.');
  await expect(page.locator('#email-error')).toHaveText('Please enter your email.');
  expect(await leadEvents(page)).toHaveLength(0);
});

for (const email of ['abc', 'a@b', 'a@b.', 'a b@c.com', '@x.com']) {
  test(`rejects invalid email "${email}"`, async ({ page }) => {
    await page.getByLabel('Name').fill('Ann');
    await page.getByLabel('Email').fill(email);
    await page.getByRole('button', { name: 'Get started' }).click();
    await expect(page.locator('#email-error')).toHaveText(/valid email/);
    await expect(page.locator('#name-error')).toHaveText('');
    expect(await leadEvents(page)).toHaveLength(0);
  });
}

test('valid signup shows success without reload and pushes generate_lead once', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  let navigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) navigations += 1;
  });

  await page.getByLabel('Name').fill('Ann');
  await page.getByLabel('Email').fill('ann@my-store.co.uk');
  await page.getByRole('button', { name: 'Get started' }).click();

  await expect(page.getByRole('status')).toContainText("You're in!");
  await expect(page.locator('#lead-form')).toBeHidden();
  expect(await leadEvents(page)).toEqual([{ event: 'generate_lead', plan: 'starter' }]);

  await page.evaluate(() => (document.getElementById('lead-form') as HTMLFormElement).requestSubmit());
  expect(await leadEvents(page)).toHaveLength(1);
  expect(navigations).toBe(0);
  expect(await noHorizontalScroll(page)).toBe(true);
  expect(errors).toEqual([]);
});
