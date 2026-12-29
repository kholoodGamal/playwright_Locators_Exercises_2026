import { Locator, Page } from '@playwright/test';
import { PageHelper } from '../../helpers/PageHelper';

export class OrangeHRMPage {
    static readonly loginURL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loggedInUserName: Locator;
    readonly adminMenuLink: Locator;
    readonly recordsFoundText: Locator;
    readonly addButton: Locator;
    readonly addUserHeading: Locator;
    readonly userRoleDropdown: Locator;
    readonly statusDropdown: Locator;
    readonly employeeNameInput: Locator;
    readonly newUsernameInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly saveButton: Locator;
    private readonly helper: PageHelper;

    constructor(private readonly page: Page) {
        this.helper = new PageHelper(page);
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.loggedInUserName = page.getByRole('banner').getByRole('paragraph');
        this.adminMenuLink = page.getByRole('link', { name: 'Admin' });
        this.recordsFoundText = page.getByText(/\(\d+\) Records? Found/);
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.addUserHeading = page.getByRole('heading', { name: 'Add User' });
        this.employeeNameInput = page.getByPlaceholder('Type for hints...');

        // CSS: the dropdowns are custom divs with no role or name
        const dropdowns = page.locator('.oxd-select-text-input');
        this.userRoleDropdown = dropdowns.first();
        this.statusDropdown = dropdowns.last();

        // CSS: these inputs have no linked label or placeholder, so use their order in the form
        // (0 is Employee Name)
        const inputs = page.locator('form').getByRole('textbox');
        this.newUsernameInput = inputs.nth(1);
        this.newPasswordInput = inputs.nth(2);
        this.confirmPasswordInput = inputs.nth(3);
    }

    async login(username: string, password: string) {
        await this.helper.open(OrangeHRMPage.loginURL);
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getLoggedInFirstName(): Promise<string> {
        const fullName = await this.loggedInUserName.innerText();
        return fullName.trim().split(/\s+/)[0];
    }

    async openAdmin() {
        await this.adminMenuLink.click();
    }

    async getRecordsCount(): Promise<number> {
        const text = await this.recordsFoundText.innerText();
        return Number(text.match(/\d+/)![0]);
    }

    async addUser(employeeFirstName: string, username: string, password: string) {
        await this.addButton.click();
        // The search form on the previous page has similar fields, so wait for the Add User page
        await this.addUserHeading.waitFor();

        await this.pickFirstOption(this.userRoleDropdown);
        await this.pickFirstOption(this.statusDropdown);
        await this.employeeNameInput.fill(employeeFirstName);
        // Filtering by name skips the temporary "Searching...." option
        await this.page.getByRole('option').filter({ hasText: employeeFirstName }).first().click();
        await this.newUsernameInput.fill(username);
        await this.newPasswordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.saveButton.click();
    }

    private async pickFirstOption(dropdown: Locator) {
        await dropdown.click();
        await dropdown.press('ArrowDown');
        await dropdown.press('Enter');
    }
}
