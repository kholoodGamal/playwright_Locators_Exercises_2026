import { Locator, Page } from '@playwright/test';
import { PageHelper } from '../../helpers/PageHelper';

export class BankManagerPage {
    static readonly startURL = 'https://www.way2automation.com/protractor-angularjs-practice-website.html';

    readonly bankManagerLoginButton: Locator;
    readonly addCustomerTab: Locator;
    readonly openAccountTab: Locator;
    readonly customersTab: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postCodeInput: Locator;
    readonly addCustomerSubmitButton: Locator;
    readonly customerSelect: Locator;
    readonly currencySelect: Locator;
    readonly processButton: Locator;
    readonly searchInput: Locator;
    private readonly helper: PageHelper;

    constructor(private readonly page: Page) {
        this.helper = new PageHelper(page);
        this.bankManagerLoginButton = page.getByRole('button', { name: 'Bank Manager Login' });
        // The form's submit button has the same name; the tab always comes first
        this.addCustomerTab = page.getByRole('button', { name: 'Add Customer' }).first();
        this.openAccountTab = page.getByRole('button', { name: 'Open Account' });
        this.customersTab = page.getByRole('button', { name: 'Customers' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.postCodeInput = page.getByPlaceholder('Post Code');
        this.addCustomerSubmitButton = page.getByRole('form').getByRole('button', { name: 'Add Customer' });
        this.customerSelect = page.getByRole('combobox').filter({ hasText: 'Customer Name' });
        this.currencySelect = page.getByRole('combobox').filter({ hasText: 'Currency' });
        this.processButton = page.getByRole('button', { name: 'Process' });
        this.searchInput = page.getByPlaceholder('Search Customer');
    }

    // The start page redirects to the Banking demo in the same tab
    async loginAsBankManager() {
        await this.helper.open(BankManagerPage.startURL);
        await this.bankManagerLoginButton.scrollIntoViewIfNeeded();
        await this.bankManagerLoginButton.click();
    }

    async addCustomer(firstName: string, lastName: string, postCode: string): Promise<string> {
        await this.addCustomerTab.click();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postCodeInput.fill(postCode);
        return this.helper.acceptAlertAfter(() => this.addCustomerSubmitButton.click());
    }

    async openAccount(customerName: string, currency: string): Promise<string> {
        await this.openAccountTab.click();
        await this.customerSelect.selectOption({ label: customerName });
        await this.currencySelect.selectOption({ label: currency });
        return this.helper.acceptAlertAfter(() => this.processButton.click());
    }

    async searchCustomer(text: string) {
        await this.customersTab.click();
        await this.searchInput.fill(text);
    }

    customerRow(firstName: string): Locator {
        return this.page.getByRole('row').filter({ hasText: firstName });
    }

    accountNumberCell(firstName: string): Locator {
        // Columns: First Name, Last Name, Post Code, Account Number, Delete Customer
        return this.customerRow(firstName).getByRole('cell').nth(3);
    }

    async deleteCustomer(firstName: string) {
        await this.customerRow(firstName).getByRole('button', { name: 'Delete' }).click();
    }
}
