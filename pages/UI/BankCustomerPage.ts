import { Locator, Page } from '@playwright/test';
import { PageHelper } from '../../helpers/PageHelper';

export class BankCustomerPage{
    static readonly startURL = 'https://www.way2automation.com/protractor-angularjs-practice-website.html';
    
    // ---------------------------- Locators ----------------------------
    readonly customerLoginButton: Locator;
    readonly customerNameSelect: Locator;
    readonly loginButton: Locator;
    readonly accountSelect: Locator;
    readonly accountInfo: Locator;
    readonly depositTab: Locator;
    readonly depositForm: Locator;
    readonly withdrawTab: Locator;
    readonly withdrawForm: Locator;
    readonly transactionsTab: Locator;
    readonly transactionRows: Locator;
    private readonly helper: PageHelper;
    
    // ---------------------------- Constructor ----------------------------
    constructor(private readonly page: Page) {
        this.helper = new PageHelper(page);
        this.customerLoginButton = page.getByRole('button', { name: 'Customer Login' });
        this.customerNameSelect = page.getByRole('combobox').filter({ hasText: 'Your Name' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.accountSelect = page.getByRole('combobox');
        this.accountInfo = page.getByText('Balance :');
        this.depositTab = page.getByRole('button', { name: 'Deposit' }).first();
        this.depositForm = page.getByRole('form').filter({ hasText: 'Amount to be Deposited' });

        // "Withdrawl" is how the site spells it
        this.withdrawTab = page.getByRole('button', { name: 'Withdrawl' });
        this.withdrawForm = page.getByRole('form').filter({ hasText: 'Amount to be Withdrawn' });
        this.transactionsTab = page.getByRole('button', { name: 'Transactions' });

        // All table rows except the header
        this.transactionRows = page.getByRole('row').filter({ hasNotText: 'Date-Time' });
    }
    

    //---------------------------- Methods ---------------------------- 
    async loginAsCustomer() {
        await this.helper.open(BankCustomerPage.startURL);
        await this.customerLoginButton.scrollIntoViewIfNeeded();
        await this.customerLoginButton.click();
    }
    
    async pickFirstCustomer() {
        await this.customerNameSelect.click();
        await this.customerNameSelect.press('ArrowDown');
        await this.customerNameSelect.press('Enter');
    }

    async ClickLoginButton() {
        await this.loginButton.click();
    }

    async chooseAccount(accountNumber: string) {
        await this.accountSelect.selectOption({ label: accountNumber });
    }

    async deposit(amount: string) {
        await this.depositTab.click();
        await this.depositForm.getByRole('spinbutton').fill(amount);
        await this.depositForm.getByRole('button', { name: 'Deposit' }).click();
    }

    async withdraw(amount: string) {
        await this.withdrawTab.click();
        await this.withdrawForm.getByRole('spinbutton').fill(amount);
        await this.withdrawForm.getByRole('button', { name: 'Withdraw' }).click();
    }

    async openTransactions() {
        await this.transactionsTab.click();
    }
}
