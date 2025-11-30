import { test, expect } from '@playwright/test';

test('Vai tro ngam dinh', async ({ page }) => {
    await page.goto('https://demoapp-sable-gamma.vercel.app');
    await page.getByRole('link', {name: 'Bài 2: Playwright Locators'}).click();
    await page.getByRole('button', {name: 'Playwright getByRole'}).click()

})