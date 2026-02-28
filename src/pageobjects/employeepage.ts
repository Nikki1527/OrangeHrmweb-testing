import { Page, Locator } from '@playwright/test';

export class EmployeePage {
    private page: Page;

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly btnSave: Locator;

    constructor(page: Page) {
        this.page = page;

        // Locators
        this.firstName = this.page.locator('//input[@placeholder="First Name"]');
        this.lastName = this.page.locator('//input[@placeholder="Last Name"]');
        this.btnSave = this.page.locator('button:has-text("Save")');
    }

    // Action method
    async addEmployee(first: string, last: string): Promise<void> {
        await this.firstName.fill(first);
        console.log(`Entered first name: ${first}`);

        await this.lastName.fill(last);
        console.log(`Entered last name: ${last}`);

        await this.btnSave.click();
        console.log('Clicked Save button');
    }
}



