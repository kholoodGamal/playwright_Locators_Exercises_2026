import { type Page } from '@playwright/test';
import { BankManagerPage } from './BankManagerPage';
import { BankCustomerPage } from './BankCustomerPage';
import { OrangeHRMPage } from './OrangeHRMPage';
import { SauceDemoPage } from './SauceDemoPage';

export class POManager {
    private readonly page: Page;
    private readonly bankManagerPage: BankManagerPage;
    private readonly bankCustomerPage: BankCustomerPage;
    private readonly orangeHRMPage: OrangeHRMPage;
    private readonly sauceDemoPage: SauceDemoPage;

    //=====================Constructor==================
    constructor(page: Page) {
        this.page = page;
        this.bankManagerPage = new BankManagerPage(this.page);
        this.bankCustomerPage = new BankCustomerPage(this.page);
        this.orangeHRMPage = new OrangeHRMPage(this.page);
        this.sauceDemoPage = new SauceDemoPage(this.page);
    }

    //=====================Methods======================
    getBankManagerPage() {
        return this.bankManagerPage;
    }

    getBankCustomerPage() {
        return this.bankCustomerPage;
    }

    getOrangeHRMPage() {
        return this.orangeHRMPage;
    }

    getSauceDemoPage() {
        return this.sauceDemoPage;
    }
}
