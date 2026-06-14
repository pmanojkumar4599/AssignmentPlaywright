# Practice Test Automation - Login Page Automation (Playwright + TypeScript)

Automated test suite for the login page at
[https://practicetestautomation.com/practice-test-login/](https://practicetestautomation.com/practice-test-login/),
built using Playwright with TypeScript and the Page Object Model (POM) pattern.

## Project Structure

```
.
├── pages/
│   ├── LoginPage.ts        # Locators & actions for the Login page
│   └── SecureAreaPage.ts    # Locators & actions for the post-login secure area
├── test-data/
│   ├── credentials.ts       # Reads credentials from environment variables
│   ├── messages.ts           # Expected UI messages, read from environment variables
│   └── urls.ts                # Expected URL paths/patterns, read from environment variables
├── tests/
│   ├── fixtures.ts            # Custom Playwright fixtures providing LoginPage/SecureAreaPage
│   ├── basic-login.spec.ts   # Core requirement 1.1 - navigate, submit, validate success message
│   └── login.spec.ts         # 10 functional test cases (TC01-TC10)
├── TestCases.txt              # 10 functional test cases (5 positive, 5 negative)
├── playwright.config.ts      # Playwright configuration (baseURL, projects, reporters)
├── .env.example               # Sample environment variables file
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm

## Setup

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Install Playwright browsers:

   ```bash
   npx playwright install
   ```

3. Create your local environment file from the provided example:

   ```bash
   cp .env.example .env
   ```

   The `.env` file contains the base URL and credentials used by the tests:

   ```
   BASE_URL=https://practicetestautomation.com
   VALID_USERNAME=student
   VALID_PASSWORD=Password123
   INVALID_USERNAME=incorrectUser
   INVALID_PASSWORD=incorrectPassword
   ```

   No URLs or credentials are hard-coded in the test code - they are all read from
   environment variables at runtime.

## Running the Tests

Run the full suite (headless, all configured browsers):

```bash
npm test
```

Run in headed mode (see the browser):

```bash
npm run test:headed
```

Run a single test file:

```bash
npx playwright test tests/login.spec.ts
```

Debug mode:

```bash
npm run test:debug
```

## Test Report

After a run, an HTML report is generated. View it with:

```bash
npm run report
```

## Test Cases

### Basic Requirement (1.1)

[tests/basic-login.spec.ts](./tests/basic-login.spec.ts) covers the core requirement:
navigate to the login page, enter valid details, click Submit, and validate the
"Logged In Successfully" message.

### Functional Test Cases

A full set of 10 functional test cases (5 positive / 5 negative) is documented in
[TestCases.txt](./TestCases.txt). All 10 are automated in
[tests/login.spec.ts](./tests/login.spec.ts):

- TC01 - Successful login with valid credentials
- TC02 - Username field accepts valid input
- TC03 - Password field masks input
- TC04 - Logout returns user to the login page
- TC05 - Submit button is enabled with both fields filled
- TC06 - Login fails with invalid username
- TC07 - Login fails with invalid password
- TC08 - Login fails with empty username and password
- TC09 - Login fails with empty username and valid password
- TC10 - Login fails with valid username and empty password

## Framework Design Notes

- **Page Object Model**: All locators and page interactions live in dedicated page
  classes under `pages/`, keeping tests focused on behaviour and easy to maintain.
- **Fixtures**: [tests/fixtures.ts](./tests/fixtures.ts) extends the base Playwright
  `test` with `loginPage` and `secureAreaPage` fixtures. Each fixture instantiates
  the relevant page object and (for `loginPage`) navigates to the login page,
  removing repetitive setup/`beforeEach` code from every spec.
- **No hard-coded data**: The base URL, login/redirect paths, credentials, and
  expected UI messages are all supplied via environment variables (`.env`) and
  centralised in `test-data/`, keeping the framework configurable across
  environments without code changes.
- **Scalable structure**: Additional pages and test specs can be added under
  `pages/` and `tests/` respectively without touching existing code.
