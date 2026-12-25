const {customtest} = require('../utils/Fixtures');
const { expect } = require('@playwright/test');
const fakePayLoadOrders = { data: [], message: "No Orders"};

customtest("Network Response Intercept", async ({authenticatedPage}) =>{
    //Browser send request -> API gives response -> {}-> Response renders on browser
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await route.fetch();
            await route.fulfill({response, json: fakePayLoadOrders});
        }
    );
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    // await authenticatedPage.pause();
    console.log(await authenticatedPage.locator(".mt-4").textContent());
    
    await expect(authenticatedPage.getByText("You have No Orders to show at this time. Please Visit Back Us")).toBeVisible();
    
});