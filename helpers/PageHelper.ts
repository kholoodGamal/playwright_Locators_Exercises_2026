import { Page } from '@playwright/test';

export class PageHelper {
    constructor(private readonly page: Page) {}

    // Does not wait for slow third-party resources; 
    // 'domcontentloaded'the HTML has been read and the page structure is built, without waiting for images or iframes
    async open(url: string) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    }

    // Registers the alert handler before running the action, then returns the alert message
    async acceptAlertAfter(action: () => Promise<void>): Promise<string> {
        const [message] = await Promise.all([
            this.page.waitForEvent('dialog').then(async dialog => {
                const text = dialog.message();
                await dialog.accept();
                return text;
            }),
            action()
        ]);
        return message;
    }
}
