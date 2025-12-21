import { test, expect } from '@playwright/test';

// test('TC01: Vai tro ngam dinh', async ({ page }) => {
//     await page.goto('https://demoapp-sable-gamma.vercel.app');
//     await page.getByRole('link', {name: 'Bài 2: Playwright Locators'}).click();
//     await page.getByRole('button', {name: 'Playwright getByRole'}).click()
//     // const linklocator = page.getByRole('link', { name: 'Trang chủ' });
//     // await  linklocator.highlight()
//     // await page.pause();

//     // const saveLocator = page.getByRole('button', {name: 'Lưu'});
    
//     // console.log('Locator button Luu:', await saveLocator.count());
//     // await saveLocator.highlight();
//     // await page.pause();
//     // await page.getByRole('textbox', {name: 'Tên: '}).fill('Thuy');
//     // await page.pause();
//     // await page.getByRole('checkbox', {name: ' Đồng ý điều khoản'}).check();
//     // await page.getByRole('radio', {name: ' Nam'}).check();

//     await page.getByRole('button', {name: 'Bài tập', exact: true}).click();
//     await page.getByRole('button', {name: 'Bold'}).highlight();
//     await page.getByRole('button', {name: 'More options'}).click();
//     await page.getByRole('menuitem', {name: 'Duplicate'}).highlight();  
//     await page.pause();
// })


test('TC02: Vai tro ngam dinh', async ({ page }) => {
    await page.goto('https://demoapp-sable-gamma.vercel.app');
    await page.getByRole('link', {name: 'Bài 2: Playwright Locators'}).click();
    // await page.getByRole('button', {name: 'Playwright getByRole'}).click()
    await page.getByRole('button', { name: 'CSS Selector' }).click();
    await page.getByRole('button', { name: 'Bài tập', exact: true }).click();
    
    // await page.locator('#username-input').fill('Thu');
    // await page.locator('.')
    // await page.pause();
})