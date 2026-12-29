import { Locator, Page } from '@playwright/test';
import { PageHelper } from '../../helpers/PageHelper';

export class SauceDemoPage {
    static readonly loginURL = 'https://www.saucedemo.com/';

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly firstItemPrice: Locator;
    readonly firstItemAddToCartButton: Locator;
    readonly cartButton: Locator;
    readonly checkoutButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly zipCodeInput: Locator;
    readonly continueButton: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;
    readonly successMessage: Locator;
    private readonly helper: PageHelper;

    constructor(page: Page) {
        this.helper = new PageHelper(page);
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.firstItemPrice = page.getByText(/^\$\d+\.\d{2}$/).first();
        this.firstItemAddToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();
        this.cartButton = page.getByRole('button', { name: /^Cart/ });
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.zipCodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.itemTotal = page.getByText(/^Item total:/);
        this.tax = page.getByText(/^Tax:/);
        this.total = page.getByText(/^Total:/);
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.successMessage = page.getByRole('heading', { name: 'Thank you for your order!' });
    }

    async login(username: string, password: string) {
        await this.helper.open(SauceDemoPage.loginURL);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async addFirstItemToCart() {
        await this.firstItemAddToCartButton.click();
    }

    async checkout(firstName: string, lastName: string, zipCode: string) {
        await this.cartButton.click();
        await this.checkoutButton.click();
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.zipCodeInput.fill(zipCode);
        await this.continueButton.click();
    }

    async finish() {
        await this.finishButton.click();
    }

    // Reads the number from texts such as "$29.99" or "Tax: $2.40"
    async getAmount(locator: Locator): Promise<number> {
        const text = await locator.innerText();
        return Number(text.split('$')[1]);
    }
}
