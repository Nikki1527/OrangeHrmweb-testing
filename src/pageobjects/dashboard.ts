import {Page, Locator} from '@playwright/test';
export class DashboardPage {
    readonly dashboardHeader: Locator;
    readonly lnkPIM: Locator;
    //private userProfileIcon: Locator;
    private page: Page;         
    constructor(page: Page){
        this.page=page;
        // locators
        this.dashboardHeader = this.page.locator('h1').describe('Dashboard header');
        this.lnkPIM= this.page.locator('//a[normalize-space()="PIM"]').describe('PIM menu link');



}
    async navigateToEmployeelist(): Promise<void> {
        await this.lnkPIM.click();
        console.log(`Clicked on PIM menu link`);

    }
}