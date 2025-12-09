import { test, devices, chromium } from '@playwright/test'

test("device emulation", async () => {
    const mobile = devices['Nexus 6 landscape']
    const browser = await chromium.launch();
    const context = await browser.newContext({ ...mobile }); // {...mobile}
    const page = await context.newPage();
    await page.goto("https://www.google.com")
    await page.waitForTimeout(5000)

})

// http authentication
// import {test} from  '@playwright/test'
test('http', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin',
        }
    })
    const page = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/digest_auth')
    await page.waitForTimeout(5000)
})