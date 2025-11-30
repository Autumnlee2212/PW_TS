import { test, expect } from '@playwright/test';

// test('test vao trang playwright', async ({ page }) => {
//   await page.goto('https://playwright.dev/');
//   await page.getByRole('link', { name: 'Playwright logo Playwright' }).click();
//   await page.getByRole('link', { name: 'Docs' }).click();
//   await page.getByRole('link', { name: 'API', exact: true }).click();
//   await expect(page.getByRole('link', { name: 'API', exact: true })).toBeVisible();
//   await page.getByLabel('Docs sidebar').getByRole('link', { name: 'APIRequest', exact: true }).click();
//   await expect(page.getByLabel('Docs sidebar').getByRole('link', { name: 'APIRequestContext' })).toBeVisible();
//   await expect(page.getByLabel('Docs sidebar')).toContainText('BrowserContext');
// });
test.describe('Trang nhan su anh tester',() =>{
  test('TC01. Kich ban dang nhap va kiem tra widget', async ({ page }) => {
    await test.step ('Buoc 1: dieu huong va dang nhap', async () => {
      await page.goto('https://hrm.anhtester.com/erp/login');
      await page.getByRole('textbox', { name: 'Your Username' }).click();
      await page.getByRole('textbox', { name: 'Your Username' }).fill('admin_example');
      await page.getByRole('textbox', { name: 'Your Username' }).press('Tab');
      await page.getByRole('textbox', { name: 'Enter Password' }).fill('123456');
      await page.getByRole('button', { name: ' Login' }).click();
})
    await test.step ('Buoc 2: Kiem tra dang nhap thanh cong', async () => {
      // await expect(page.getByRole('navigation')).toContainText('Your Apps')
      // const url = page.url();
      // console.log(url);})
      await page.waitForTimeout(5000)
      expect(page.url()).toBe('https://hrm.anhtester.com/erp/desk');
    })
  })})
