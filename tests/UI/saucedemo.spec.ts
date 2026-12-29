import { test, expect } from '@playwright/test';
import { POManager } from '../../pages/UI/POManager';

test("TASK 502:should buy the first item with the correct price", async ({ page }) => {
    const sauceDemoPage = new POManager(page).getSauceDemoPage();
    await sauceDemoPage.login('standard_user', 'secret_sauce');
    const price = await sauceDemoPage.getAmount(sauceDemoPage.firstItemPrice);

    await sauceDemoPage.addFirstItemToCart();
    await sauceDemoPage.checkout('Test', 'User', '12345');

    // Item Total equals the price from the first screen
    await expect(sauceDemoPage.itemTotal).toHaveText(`Item total: $${price.toFixed(2)}`);

    // Total equals the price from the first screen plus the tax
    const tax = await sauceDemoPage.getAmount(sauceDemoPage.tax);
    expect(tax).toBeGreaterThan(0);
    await expect(sauceDemoPage.total).toHaveText(`Total: $${(price + tax).toFixed(2)}`);

    await sauceDemoPage.finish();
    await expect(sauceDemoPage.successMessage).toBeVisible();
});
