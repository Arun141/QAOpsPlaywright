import {test, expect} from '@playwright/test';
import {POManager} from '../pageobjects_ts/POManager';
import { customTest } from '../utils_ts/test-base';
import placeOrderTestData from '../utils/placeorderTestData.json';
//Json -> String -> JS object
const dataset = JSON.parse(JSON.stringify(placeOrderTestData));
//can use test.skip to skip the test for duplicate login - running the same application - flaky test
for(const data of dataset){
test(`@Web Client App Login ${data.productName}`, async ({page}) => {
    const poManager = new POManager(page);
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);
    //await page.pause();
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();
    
    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();
    
    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    
    let orderId: any;
    orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
  
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});
}

customTest("@Web Client App Login", async ({page, testDataForOrder}) => {
    const poManager = new POManager(page);
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    //await page.pause();
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();
    
    // const cartPage = poManager.getCartPage();
    // await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    // await cartPage.Checkout();
});