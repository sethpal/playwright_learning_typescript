# Quick Start Guide - Playwright Automation Project

## Prerequisites Installation

### Step 1: Install Node.js (REQUIRED)

1. Download from: https://nodejs.org (LTS version recommended - v20 or higher)
2. Run the installer and follow the setup wizard
3. Accept the default settings
4. Restart your computer or terminal

### Step 2: Verify Installation

Open PowerShell and run:
```powershell
node --version
npm --version
```

You should see version numbers (e.g., v20.10.0 and 9.6.0).

## Project Setup

### Step 1: Open Project Directory

```powershell
cd c:\workspace\playwright_learning
```

### Step 2: Install Dependencies

```powershell
npm install
```

**What it does:**
- Installs Playwright testing framework
- Installs TypeScript and type definitions
- Installs supporting utilities
- Takes ~2-5 minutes

### Step 3: Install Playwright Browsers

```powershell
npx playwright install
```

**What it does:**
- Downloads Chromium browser
- Downloads Firefox browser
- Downloads WebKit (Safari) browser
- Takes ~5-10 minutes
- Requires ~1.5GB disk space

## Run Your First Test

### Option 1: Run Tests in Terminal

```powershell
npm test
```

This runs all tests in headless mode and shows results.

### Option 2: Use VS Code Tasks

1. Open VS Code
2. Press `Ctrl+Shift+B` to open Task menu
3. Select "npm install" (if not already done)
4. Then select "Run All Tests"

Or press `Ctrl+Shift+D` to use Run Configurations.

### Option 3: Interactive UI Mode

```powershell
npm run test:ui
```

Opens an interactive test runner where you can:
- See tests execute in real-time
- Click to re-run individual tests
- View test execution timeline
- Inspect page state

### Option 4: Debug Tests

```powershell
npm run test:debug
```

Opens Playwright Inspector where you can:
- Step through test execution
- Inspect elements on the page
- Execute commands in the console

## Common Commands

```powershell
# Run all tests
npm test

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:safari

# Run mobile tests
npm run test:mobile

# Show browser window during test
npm run test:headed

# Debug tests
npm run test:debug

# Interactive UI
npm run test:ui

# Generate test code
npm run test:codegen

# View test report
npm run test:report
```

## Project Structure

```
📁 playwright_learning/
├── 📁 tests/              ← Test files (.spec.ts)
├── 📁 pages/              ← Page Object Models
├── 📁 fixtures/           ← Test setup/fixtures
├── 📁 utils/              ← Helper functions
├── 📁 reports/            ← Test reports (generated)
├── 📁 .vscode/            ← VS Code configuration
├── 📄 playwright.config.ts ← Main configuration
├── 📄 tsconfig.json       ← TypeScript configuration
├── 📄 package.json        ← Dependencies
├── 📄 README.md           ← Detailed documentation
└── 📄 .env.example        ← Environment variables template
```

## Writing Your First Test

Create a file: `tests/my-first-test.spec.ts`

```typescript
import { test, expect } from '@playwright/test';

test('my first test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  
  // Check page title
  await expect(page).toHaveTitle(/Playwright/);
  
  // Check element visibility
  const logo = page.locator('text=Playwright');
  await expect(logo).toBeVisible();
  
  console.log('Test passed!');
});
```

Run with: `npm test`

## Configuring for Your Application

Edit `playwright.config.ts`:

```typescript
use: {
  baseURL: 'https://your-app.com',  // Your app URL
  trace: 'on-first-retry',           // Record traces on failure
  screenshot: 'only-on-failure',     // Screenshot on failure
  video: 'retain-on-failure',        // Video on failure
}
```

## Using Page Object Model

1. Create page in `pages/my-page.ts`:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class MyPage extends BasePage {
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loginButton = page.locator('[data-test="login"]');
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}
```

2. Use in test:

```typescript
import { test, expect } from '@playwright/test';
import { MyPage } from '../pages/my-page';

test('login flow', async ({ page }) => {
  const myPage = new MyPage(page);
  await myPage.goto('https://your-app.com');
  await myPage.clickLogin();
});
```

## Troubleshooting

### Issue: "npm command not found"
**Solution:** Restart terminal after Node.js installation

### Issue: "Playwright browsers not found"
**Solution:** Run `npx playwright install --with-deps`

### Issue: Tests timeout
**Solution:** Increase timeout in `playwright.config.ts`:
```typescript
use: {
  timeout: 60000, // 60 seconds
}
```

### Issue: Port already in use
**Solution:** Change port in `playwright.config.ts` webServer config

## Next Steps

1. ✅ Install Node.js
2. ✅ Run `npm install`
3. ✅ Run `npx playwright install`
4. ✅ Run `npm test`
5. 📝 Modify `playwright.config.ts` for your app
6. 📝 Create tests in `tests/` directory
7. 📝 Use Page Object Model pattern in `pages/` directory
8. 🚀 Add to CI/CD pipeline

## Additional Resources

- **Playwright Docs:** https://playwright.dev
- **Page Object Model:** https://playwright.dev/docs/pom
- **Best Practices:** https://playwright.dev/docs/best-practices
- **API Reference:** https://playwright.dev/docs/api/class-playwright

## Support

For detailed information, see:
- `README.md` - Comprehensive documentation
- `SETUP_NODEJS.md` - Node.js installation guide
- `.github/copilot-instructions.md` - Project setup checklist

Happy testing! 🎭
