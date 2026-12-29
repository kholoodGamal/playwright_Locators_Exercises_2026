import { test, expect as baseExpect } from '@playwright/test';
import { POManager } from '../../pages/UI/POManager';

const uniqueId = () => `${Date.now()}${Math.floor(Math.random() * 1000)}`;

// The demo site can be slow to respond
test.describe.configure({ timeout: 60000 });
const expect = baseExpect.configure({ timeout: 15000 });

test("TASK 208:should add, find, open account for and delete a customer", async ({ page }) => {
    const id = uniqueId();
    const firstName = `First${id}`;
    const lastName = `Last${id}`;
    const bankManagerPage = new POManager(page).getBankManagerPage();
    await bankManagerPage.loginAsBankManager();

    // Add the customer
    const customerMessage = await bankManagerPage.addCustomer(firstName, lastName, 'E12345');
    expect(customerMessage).toContain('Customer added successfully');

    // Search for the customer
    await bankManagerPage.searchCustomer(firstName);
    await expect(bankManagerPage.customerRow(firstName)).toBeVisible();

    // Open an account
    const accountMessage = await bankManagerPage.openAccount(`${firstName} ${lastName}`, 'Dollar');
    expect(accountMessage).toContain('Account created successfully');

    // Search again and check the account number
    await bankManagerPage.searchCustomer(firstName);
    await expect(bankManagerPage.accountNumberCell(firstName)).toHaveText(/\d+/);

    // Delete the customer
    await bankManagerPage.deleteCustomer(firstName);

    // Search again and check the customer is gone
    await bankManagerPage.searchCustomer(firstName);
    await expect(bankManagerPage.customerRow(firstName)).toHaveCount(0);
});

test("TASK 207:should deposit, withdraw and display the transactions of a customer", async ({ page }) => {
    const bankCustomerPage = new POManager(page).getBankCustomerPage();
    await bankCustomerPage.loginAsCustomer();
    await bankCustomerPage.pickFirstCustomer();
    await bankCustomerPage.ClickLoginButton();
    await bankCustomerPage.chooseAccount('1002');

    await bankCustomerPage.deposit("1000");
    await expect(bankCustomerPage.accountInfo).toContainText('Balance : 1000 ,');

    await bankCustomerPage.withdraw("100");
    await expect(bankCustomerPage.accountInfo).toContainText('Balance : 900 ,');

    await bankCustomerPage.openTransactions();
    await expect(bankCustomerPage.transactionRows).toHaveCount(2);
});
