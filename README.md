# Playwright Automation Project

A comprehensive Playwright automation framework for testing web and mobile applications with TypeScript, Page Object Model pattern, and multiple browser/device support.

## Features

- ✅ Web and mobile automation testing
- ✅ Multi-browser support (Chrome, Firefox, Safari)
- ✅ Mobile device emulation (iPhone, Android)
- ✅ Page Object Model pattern
- ✅ TypeScript support
- ✅ Custom test fixtures
- ✅ Multiple reporting formats (HTML, JSON, JUnit)
- ✅ Screenshot and video recording
- ✅ Parallel test execution

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: For version control

## Installation

### 1. Install Node.js and npm
Visit [nodejs.org](https://nodejs.org) and download the LTS version.

### 2. Install Project Dependencies

```bash
cd c:\workspace\playwright_learning
npm install
```

This will install:
- Playwright test framework
- TypeScript
- Type definitions
- Other required dependencies

### 3. Install Playwright Browsers

```bash
npx playwright install
```

### 4. Create .env file

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

## Project Structure

```
playwright_learning/
├── tests/                 # Test files
│   ├── example.spec.ts   # Example web tests
│   └── mobile.spec.ts    # Mobile device tests
├── pages/                # Page Object Models
│   ├── base.page.ts      # Base page class
│   ├── home.page.ts      # Home page object
│   └── login.page.ts     # Login page object
├── fixtures/            # Custom test fixtures
│   └── test.fixture.ts  # Test setup fixtures
├── utils/              # Helper utilities
│   └── helpers.ts      # Common helper functions
├── config/             # Configuration files
├── reports/            # Test reports (generated)
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies and scripts
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests on specific browser
```bash
npm run test:chrome     # Chromium only
npm run test:firefox    # Firefox only
npm run test:safari     # WebKit (Safari) only
```

### Run mobile tests
```bash
npm run test:mobile     # Mobile Chrome
```

### Run tests with headed mode (show browser)
```bash
npm run test:headed
```

### Generate test code
```bash
npm run test:codegen
```

### View test report
```bash
npm run test:report
```

## Configuration

### playwright.config.ts

Key configurations:
- **testDir**: Directory containing test files
- **projects**: Browser and device configurations
- **reporter**: Test result reporters
- **use**: Global browser options
- **webServer**: Optional web server configuration

### Update Base URL

Edit `playwright.config.ts`:
```typescript
use: {
  baseURL: 'https://your-application.com',
},
```

## Writing Tests

### Basic Test Example

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### Using Page Object Model

```typescript
import { test, expect } from '../fixtures/test.fixture';

test('login test', async ({ page, loginPage }) => {
  await loginPage.navigateTo('https://app.com/login');
  await loginPage.login('user@example.com', 'password');
  await expect(page).toHaveURL(/dashboard/);
});
```

## Page Object Model

### Creating a New Page Object

1. Create a new file in `pages/` directory:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class MyPage extends BasePage {
  readonly myElement: Locator;

  constructor(page: Page) {
    super(page);
    this.myElement = page.locator('selector');
  }

  async myAction(): Promise<void> {
    await this.myElement.click();
  }
}
```

2. Add to fixtures in `fixtures/test.fixture.ts`:

```typescript
type TestFixtures = {
  myPage: MyPage;
};

export const test = base.extend<TestFixtures>({
  myPage: async ({ page }, use) => {
    const myPage = new MyPage(page);
    await use(myPage);
  },
});
```

## Debugging

### Debug Mode
```bash
npm run test:debug
```

### Using VS Code Debugger

1. Add breakpoint in your test file
2. Run with debug command
3. Use inspector console

### Check Test Reports

```bash
npm run test:report
```

## Best Practices

1. **Use Page Object Model**: Encapsulate page elements and actions
2. **Use Test Fixtures**: Share setup and teardown logic
3. **Meaningful Test Names**: Describe what is being tested
4. **Wait for Elements**: Use proper waits instead of hard sleeps
5. **Take Screenshots**: Enable on failure for debugging
6. **Use Proper Assertions**: Be specific with assertions
7. **Run in Parallel**: Use parallel execution for faster feedback
8. **Keep Tests Independent**: No dependencies between tests

## Troubleshooting

### Browsers not installed
```bash
npx playwright install
```

### Port already in use
Change the port in `playwright.config.ts` webServer config

### Tests timing out
Increase timeout in `playwright.config.ts`:
```typescript
use: {
  timeout: 60000, // 60 seconds
},
```

### Mobile tests not working
Verify device name in `playwright.config.ts` matches available devices

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npm test
```

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

## License

MIT

## Support

For issues and questions:
1. Check [Playwright Issues](https://github.com/microsoft/playwright/issues)
2. Review test reports in `reports/` directory
3. Enable trace recording for detailed debugging
