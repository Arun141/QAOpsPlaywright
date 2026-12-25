import {DashboardPage} from './DashboardPage';
import {LoginPage} from './LoginPage';
import {CartPage} from './CartPage';
import {OrdersReviewPage} from './OrdersReviewPage';
import {OrdersHistoryPage} from './OrdersHistoryPage';
import {Page} from '@playwright/test';

export class POManager {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    ordersReviewPage: OrdersReviewPage;
    ordersHistoryPage: OrdersHistoryPage;
    page: Page;

    constructor(page:any){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.ordersReviewPage = new OrdersReviewPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrdersReviewPage() {
        return this.ordersReviewPage;
    }

    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }
}

// module.exports = {POManager};