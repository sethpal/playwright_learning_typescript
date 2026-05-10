# Node.js and Playwright Setup Guide

## Step 1: Install Node.js

1. **Download Node.js**
   - Visit: https://nodejs.org
   - Download the **LTS (Long Term Support)** version (v20.10.0 or higher recommended)
   - Run the installer

2. **Verify Installation**
   - Open PowerShell and run:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers

## Step 2: Navigate to Project Directory

```powershell
cd c:\workspace\playwright_learning
```

## Step 3: Install Project Dependencies

```powershell
npm install
```

This will install:
- @playwright/test: Playwright testing framework
- @types/node: TypeScript definitions for Node.js
- typescript: TypeScript compiler
- ts-node: TypeScript execution environment
- dotenv: Environment variable management

## Step 4: Install Playwright Browsers

```powershell
npx playwright install
```

This installs browsers for:
- Chromium
- Firefox
- WebKit (Safari)

## Step 5: Run Tests

After installation is complete, run tests with:

```powershell
npm test
```

## Troubleshooting

### npm command not found
- Restart your terminal after Node.js installation
- Add Node.js to PATH if necessary

### Playwright browsers not installing
- Run: `npx playwright install --with-deps`

### Permission denied errors
- Run PowerShell as Administrator

## What Gets Installed

### npm install
- Dependencies: ~300MB
- Installation time: ~2-5 minutes

### npx playwright install
- Browsers: ~1.5GB
- Installation time: ~5-10 minutes

**Total disk space needed: ~2GB**

## Next Steps

1. Install Node.js from nodejs.org
2. Follow Step 3-5 above
3. Project will be ready to run tests!

For detailed test running commands, see README.md
