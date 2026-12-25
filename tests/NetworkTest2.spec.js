const { test, expect} = require('@playwright/test');

test('@QW Security test request intercept', async ({page}) =>{

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('anshikaw@gmail.com');
    await page.locator("#userPassword").fill('Learning@830$3mK3');
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6960eae1c941646b7a8b3ed3"}) );

    await page.locator("button:has-text('View')").first().click();

    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
        
});