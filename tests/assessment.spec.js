import {test, expect} from "@playwright/test"

test ("User logs in, adds one product to cart, verifies it and log out", async ({page}) => {
    
    //Go to "Saucedemo" site and login 
    await page.goto("https://www.saucedemo.com")
    await page.fill('#user-name', 'standard_user')
    await page.fill('#password', 'secret_sauce')
    await page.click('#login-button')

    //To check Login successful 
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    //Addin the first product name to compare it later
    const firstProductName = await page.locator(".inventory_item_name").first().innerText()

    //Add the first product of the page to cart
    await page.locator(".btn_inventory").first().click()

    //Go to cart and compare with first product name to verify it
    await page.locator(".shopping_cart_link").click()
    const cartProductName = await page.locator(".inventory_item_name").innerText()
    expect(cartProductName).toBe(firstProductName)
    
    //Logout
    await page.locator("#react-burger-menu-btn").click()
    await page.locator("#logout_sidebar_link").click()

    //To check user is back to login page 
    await expect(page).toHaveURL("https://www.saucedemo.com/")

} )