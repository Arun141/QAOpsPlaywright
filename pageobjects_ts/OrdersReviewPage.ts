import { expect, Locator, Page } from '@playwright/test';
export class OrdersReviewPage {

    country : Locator;
    dropdown : Locator;
    submit : Locator;
    ThnqMsg : Locator;
    orderId : Locator;
    page : Page;
    constructor(page: Page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.submit = page.locator(".action__submit");
        this.ThnqMsg = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode: string, countryName: string) {
        await this.country.pressSequentially(countryCode, {delay:100});
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for(let i=0;i< optionsCount; ++i){
            const text: any = await this.dropdown.locator("button").nth(i).textContent();
            if(text.trim() === countryName){
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async SubmitAndGetOrderId(){

        await this.submit.click();
        await expect(this.ThnqMsg).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();

    }
}

// module.exports = {OrdersReviewPage};