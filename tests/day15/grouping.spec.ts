import { test } from '@playwright/test'

// Tagging using test title
test("Login test @UI", async ({ page }) => {  // fixture

    await page.goto('https://www.saucedemo.com/v1/')
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button').click();
})

// Tagging as additional  object 
test("Logout", { tag: "@Smoke" }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/')
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button').click();
    await page.waitForSelector(".bm-burger-button")
    await page.locator(".bm-burger-button").click()
    await page.click("#logout_sidebar_link")
})

// Tag for describe 
test.describe("Orangehrm describe tagging @Sanity", async () => {

    // Multiple tags
    test("Leave functionality", { tag: ["@Smoke", "@API"] }, async ({ page }) => {
        await page.goto("https://opensource-demo.orangehrmlive.com/");
        await page.getByPlaceholder("Username").fill("Admin");
        await page.getByPlaceholder("Password").fill("admin123");
        await page.getByRole('button', { name: /Login/ }).click()
        await page.getByRole('listitem').filter({ hasText: 'Leave' }).click();
    })

    test("PIM functionality @API", async ({ page }) => {

        await page.goto("https://opensource-demo.orangehrmlive.com/");
        await page.getByPlaceholder("Username").fill("Admin");
        await page.getByPlaceholder("Password").fill("admin123");
        await page.getByRole('button', { name: /Login/ }).click()
        await page.getByRole('listitem').filter({ hasText: 'PIM' }).click();

    })

})

