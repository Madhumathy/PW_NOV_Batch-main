import { test } from '@playwright/test'
test('test3', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/");
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole('button', { name: /Login/ }).click()
}
)
test('test4', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/");
    await page.getByPlaceholder("Username").fill("Admin12");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole('button', { name: /Login/ }).click()
})
