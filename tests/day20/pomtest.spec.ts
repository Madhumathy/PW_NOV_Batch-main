import { LoginFunctionality } from "../../Pages/loginpage";
import { test } from '@playwright/test'
import { ProductSelection } from "../../Pages/productselection";
import { checkout } from "../../Pages/checkoutpage";


test("login", async ({ page }) => {
    const loginpage = new LoginFunctionality(page)
    const prodsel = new ProductSelection(page)
    const ck = new checkout(page)

    //to login
    await loginpage.launchApp()
    await loginpage.login()
    // to select product
    await prodsel.SelectProduct()
    //checkout
    await ck.checkout()
})