# Orange HRM Test Automation Framework

Complete Page Object Modeling (POM) framework for Orange HRM test automation using WebdriverIO and TypeScript.

## Project Structure

```
orangehrm/
├── src/
│   ├── pageobjects/
│   │   ├── BasePage.ts          # Base class for all page objects
│   │   ├── LoginPage.ts         # Login page object model
│   │   ├── DashboardPage.ts     # Dashboard page object model
│   │   ├── AdminPage.ts         # Admin module page object model
│   │   └── EmployeePage.ts      # Employee/PIM module page object model
│   └── utils/
│       ├── WaitHelper.ts        # Wait utilities
│       ├── TestDataBuilder.ts   # Test data generation utilities
│       └── CommonAssertion.ts   # Common assertion utilities
├── tests/
│   ├── login.spec.ts            # Login test examples
│   ├── dashboard.spec.ts        # Dashboard test examples
│   ├── admin.spec.ts            # Admin module test examples
│   └── employee.spec.ts         # Employee module test examples
├── config/
│   └── wdio.conf.ts             # WebdriverIO configuration
├── screenshots/                 # Captured screenshots on failures
├── test-results/                # Test results reports
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

## Installation

### Prerequisites
- Node.js 14+ and npm
- Chrome or Firefox browser
- Orange HRM instance running on http://localhost:8080

### Setup Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env file with your configuration
   ```

3. **Build TypeScript**
   ```bash
   npm run build
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headless mode
```bash
npm run test:headless
```

### Run tests with specific browser
```bash
npm run test:chrome
npm run test:firefox
```

### Run specific test file
```bash
npx wdio config/wdio.conf.ts --spec=tests/login.spec.ts
```

## Page Object Models

### BasePage
Base class containing common methods for all page objects:
- `click(selector)` - Click an element
- `setText(selector, value)` - Set text in input field
- `getText(selector)` - Get element text
- `waitForElement(selector, timeout)` - Wait for element visibility
- `isDisplayed(selector)` - Check if element is displayed
- `getAttribute(selector, attribute)` - Get element attribute
- And many more...

### LoginPage
Handles all login-related operations:
- `navigateToLoginPage()` - Navigate to login page
- `login(username, password)` - Perform login
- `enterUsername(username)` - Enter username
- `enterPassword(password)` - Enter password
- `getErrorMessage()` - Get login error message
- `isErrorMessageDisplayed()` - Check if error is displayed

### DashboardPage
Handles dashboard operations:
- `isDashboardDisplayed()` - Check dashboard visibility
- `clickAdminMenu()` - Navigate to admin module
- `clickPIMMenu()` - Navigate to PIM module
- `getLoggedInUsername()` - Get current user name
- `clickLogout()` - Logout from application
- `getSidebarMenuItems()` - Get all menu items

### AdminPage
Handles admin module operations:
- `navigateToAdminModule()` - Navigate to admin
- `clickUserManagementMenu()` - Go to user management
- `clickJobTitlesMenu()` - Go to job titles
- `clickLocationsMenu()` - Go to locations
- `addJobTitle(jobData)` - Add new job title
- `getTableData()` - Get table contents
- `searchJobTitle(title)` - Search job title

### EmployeePage
Handles employee/PIM module operations:
- `navigateToEmployeeList()` - Go to employee list
- `navigateToAddEmployee()` - Go to add employee
- `fillPersonalDetails(employeeData)` - Fill personal info
- `fillContactDetails(contactData)` - Fill contact info
- `fillJobDetails(jobData)` - Fill job information
- `searchByEmployeeName(name)` - Search employee
- `getEmployeeTableData()` - Get employee list data

## Utility Classes

### TestDataBuilder
Generate test data with random/unique values:
```typescript
const employeeData = TestDataBuilder.buildEmployeeData({
  firstName: 'John',
  lastName: 'Doe'
});

const username = TestDataBuilder.generateUniqueUsername('user');
const email = TestDataBuilder.generateUniqueEmail('test');
```

### WaitHelper
Common wait operations:
```typescript
await WaitHelper.waitForElementVisible(selector);
await WaitHelper.waitForElementClickable(selector);
await WaitHelper.waitForUrlChange('expected-url');
```

### CommonAssertion
Common assertions:
```typescript
await CommonAssertion.assertElementDisplayed(selector);
await CommonAssertion.assertElementTextEquals(selector, 'Expected Text');
await CommonAssertion.assertUrlContains('expected-part');
```

## Writing Tests

### Example Test Structure
```typescript
import { LoginPage } from '@pageobjects/LoginPage';
import { DashboardPage } from '@pageobjects/DashboardPage';
import { CommonAssertion } from '@utils/CommonAssertion';

describe('Login Tests', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  beforeEach(async () => {
    loginPage = new LoginPage();
    dashboardPage = new DashboardPage();
  });

  it('Should login successfully', async () => {
    // Arrange
    await loginPage.navigateToLoginPage();

    // Act
    await loginPage.login('Admin', 'admin123');

    // Assert
    expect(await dashboardPage.isUserLoggedIn()).toBe(true);
  });
});
```

## Best Practices

1. **Use Page Objects**: Always encapsulate locators and interactions in page objects
2. **Meaningful Test Names**: Use descriptive test names that explain what's being tested
3. **Test Independence**: Each test should be independent and not rely on others
4. **Waits Over Sleeps**: Use explicit waits instead of hard sleeps
5. **Assertions**: Use meaningful assertion messages
6. **Test Data**: Use TestDataBuilder for consistent test data
7. **Screenshots**: Automatically captured on test failure
8. **Error Handling**: Handle exceptions gracefully in page objects

## Debugging

### Enable Debug Mode
```bash
DEBUG=wdio:* npm test
```

### Run Tests in Debug Mode
```bash
node --inspect-brk ./node_modules/.bin/wdio config/wdio.conf.ts
```

### Take Screenshots
```typescript
await browser.takeScreenshot(); // Saves to ./screenshots directory
```

## Test Report

- Test results are generated in `test-results/` directory
- Screenshots of failures are saved in `screenshots/` directory
- Check console output for detailed logs

## Environment Configuration

Edit `.env` file to configure:
```
BASE_URL=http://localhost:8080/
ADMIN_USERNAME=Admin
ADMIN_PASSWORD=admin123
BROWSER=chrome
HEADLESS=false
IMPLICIT_WAIT=5000
EXPLICIT_WAIT=10000
```

## Extending the Framework

### Create New Page Object
1. Create new file in `src/pageobjects/`
2. Extend `BasePage`
3. Define selectors as private properties
4. Create public methods for interactions

### Create New Test Suite
1. Create new file in `tests/` with `.spec.ts` extension
2. Import page objects and utilities
3. Write test cases using Mocha/Chai

## Troubleshooting

### Tests not running
- Ensure Orange HRM is accessible at BASE_URL
- Check WebDriver is installed: `npm install`
- Verify Chrome/Firefox is installed

### Element not found
- Check element selectors are correct
- Use browser developer tools to inspect elements
- Ensure enough wait time with `waitForElement()`

### Timeout errors
- Increase timeout in `wdio.conf.ts`
- Check if element exists and is visible
- Review browser logs in test output

## Integration with CI/CD

### GitHub Actions Example
```yaml
- name: Run Tests
  run: npm test

- name: Upload Screenshots
  if: failure()
  uses: actions/upload-artifact@v2
  with:
    name: screenshots
    path: screenshots/
```

## Contributing

1. Follow existing code style
2. Add appropriate comments
3. Update README if adding new features
4. Test changes locally before committing

## Support

For issues or questions:
1. Check existing test examples
2. Review WebdriverIO documentation: https://webdriver.io/
3. Check Orange HRM documentation

## License

MIT License

---

**Framework Version**: 1.0.0  
**Last Updated**: 2024  
**Author**: QA Team
