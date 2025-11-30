import { test, expect } from '@playwright/test';

test('test vao trang playwright', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Playwright logo Playwright' }).click();
  await page.getByRole('link', { name: 'Docs' }).click();
  await page.getByRole('link', { name: 'API', exact: true }).click();
  await expect(page.getByRole('link', { name: 'API', exact: true })).toBeVisible();
  await page.getByLabel('Docs sidebar').getByRole('link', { name: 'APIRequest', exact: true }).click();
  await expect(page.getByLabel('Docs sidebar').getByRole('link', { name: 'APIRequestContext' })).toBeVisible();
  await expect(page.getByLabel('Docs sidebar')).toContainText('BrowserContext');
});