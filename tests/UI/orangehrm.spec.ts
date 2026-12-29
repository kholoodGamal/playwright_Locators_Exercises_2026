import { test, expect } from '@playwright/test';
import { POManager } from '../../pages/UI/POManager';

// The demo site can be slow to respond
test.describe.configure({ timeout: 90000 });

test("TASK 501:should increase the number of records after adding a user", async ({ page }) => {
    const orangeHRMPage = new POManager(page).getOrangeHRMPage();
    await orangeHRMPage.login('Admin', 'admin123');
    const firstName = await orangeHRMPage.getLoggedInFirstName();

    await orangeHRMPage.openAdmin();
    const recordsBefore = await orangeHRMPage.getRecordsCount();

    await orangeHRMPage.addUser(firstName, `user${Date.now()}${Math.floor(Math.random() * 1000)}`, 'Test@12345');

    await expect.poll(() => orangeHRMPage.getRecordsCount(), { timeout: 30000 }).toBeGreaterThan(recordsBefore);
});
