import {Page, Locator} from '@playwright/test';
export class EmployeeListPage {
    //private userProfileIcon: Locator;
    private page: Page;  
    readonly btnAddEmployee: Locator;
    private btnAddEmployeeDescription: string = 'Add Employee button';

    constructor(page: Page){
        this.page=page;
        // locators
        this.btnAddEmployee = this.page.locator('//button[normalize-space()="Add"]');



}
    async navigateToEmployeelist(): Promise<void> {
        await this.btnAddEmployee.click();
        console.log(`Clicked on ${this.btnAddEmployeeDescription}`);

    }
}