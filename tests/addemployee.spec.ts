import{test,expect} from '@playwright/test';
import {LoginPage} from '../src/pageobjects/LoginPage';
import {DashboardPage} from '../src/pageobjects/dashboard';
import {EmployeeListPage} from '../src/pageobjects/Employeelist';
import {EmployeePage} from '../src/pageobjects/employeepage';


test('should add a new employee successfully', async ({page}) => {
    let loginPage:LoginPage
    let dashboardPage:DashboardPage
    let employeeListPage:EmployeeListPage
    let employeePage:EmployeePage
    //intialize page objects
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    employeeListPage = new EmployeeListPage(page);
    employeePage = new EmployeePage(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginPage.login('Admin', 'admin123');

    await dashboardPage.navigateToEmployeelist();
    await employeeListPage.navigateToEmployeelist();
    await employeePage.addEmployee('John', 'Doe');
    await employeePage.btnSave.click();


   





    });