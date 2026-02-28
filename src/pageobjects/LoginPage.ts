import {test, expect, Locator, Page} from '@playwright/test';
export class LoginPage {
    private usernameinput: Locator;
    private usernameDescription = 'Username input field';
    private passwordinput: Locator;
    private passwordDescription = 'Password input field';
    private loginButtoninput: Locator;
    private loginButtonDescription = 'Login button';
    
    private page: Page;
    constructor(page: Page){
        this.page=page;
        // locators
        this.usernameinput = this.page.locator('[name="username"]');
        this.passwordinput = this.page.locator('[name="password"]');
        this.loginButtoninput = this.page.locator('button[type="submit"]');
    }
    
    async login(username: string, password: string): Promise<void> {
        await this.usernameinput.fill(username);
        console.log(`Entered username: ${username} in ${this.usernameDescription}`);
        await this.passwordinput.fill(password);
        console.log(`Entered password: ${password} in ${this.passwordDescription}`);
        await this.loginButtoninput.click();
        console.log(`Clicked on ${this.loginButtonDescription}`);
    }
}
