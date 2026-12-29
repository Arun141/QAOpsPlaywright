# Playwright Automation Framework - JavaScript, TypeScript, Playwright Test, Cucumber

[![Playwright](https://img.shields.io/badge/Playwright-1.66-2EAD33)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E)](#tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-3178C6)](#tech-stack)
[![Cucumber](https://img.shields.io/badge/Cucumber-13.3-23D96C)](#tech-stack)
[![Build](https://github.com/Arun141/QAOpsPlaywright/actions/workflows/playwright_docker_shrad.yml/badge.svg)](https://github.com/Arun141/QAOpsPlaywright/actions)

A UI and API test automation framework built with Playwright Test, in JavaScript and TypeScript. It uses the Page Object Model, custom fixtures, data-driven tests, API and UI integration, network interception, session reuse with storage state, visual comparison, Excel upload and download validation, and BDD scenarios with Cucumber. Tests can run locally, sharded across parallel GitHub Actions jobs, or on the cloud with Azure Playwright Workspaces. Reports are generated with the Playwright HTML reporter, Allure and Cucumber HTML.

The tests run against the public practice applications at [rahulshettyacademy.com](https://rahulshettyacademy.com).

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Configuration](#configuration)
- [Test Coverage](#test-coverage)
- [Test Data](#test-data)
- [Reports and Artifacts](#reports-and-artifacts)
- [CI/CD - GitHub Actions](#cicd---github-actions)
- [Author](#author)

---

## Features

- **Page Object Model (POM):** page classes are separate from tests. `POManager` creates and returns all page objects. Both JavaScript (`pageobjects`) and TypeScript (`pageobjects_ts`) versions are available.
- **Custom fixtures:** `test.extend()` adds an `authenticatedPage` (logged-in page), a `createOrder` fixture (creates an order through the API) and shared `testDataForOrder`.
- **Data-driven testing:** tests loop over `placeorderTestData.json` and run once per data row.
- **API and UI integration:** the login token is fetched with Playwright `request`, then injected into `localStorage` to skip the UI login.
- **Session reuse:** login state is saved once with `storageState` (`state.json`) and reused by other tests.
- **Network interception:** `page.route()` mocks API responses (`route.fulfill`) and rewrites requests (`route.continue`) for negative and security checks.
- **Visual testing:** element and full-page screenshots, and snapshot comparison with `toMatchSnapshot`.
- **Excel handling:** downloads a file, updates it with ExcelJS, uploads it back and validates the table.
- **Advanced UI handling:** dialogs, hover, iframes, child windows, dropdowns, radio buttons and checkboxes, and built-in locators (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`).
- **BDD with Cucumber:** Gherkin feature files, step definitions and hooks, with a screenshot on a failed step.
- **Tagging:** tests are tagged (`@Web`, `@API`, `@QW`, and `@Regression`, `@Validation`, `@InvalidLogin` in Cucumber) to run selected groups.
- **Cross-browser and mobile emulation:** a separate config runs Chromium and WebKit (iPhone 11 emulation) projects.
- **Parallel execution and sharding:** multiple workers locally, and four shards in CI with merged reports.
- **Cloud execution:** runs on Azure Playwright Workspaces through `playwright.service.config.js`.
- **Debugging:** traces, screenshots and videos on failure.
- **Reporting:** Playwright HTML report, Allure report and Cucumber HTML report.
- **CI/CD:** GitHub Actions runs sharded tests on push and pull request, and has a separate Azure cloud workflow.

---

## Tech Stack

| Area | Technology |
|---|---|
| Language | JavaScript (CommonJS), TypeScript 7.1 |
| Runtime | Node.js (LTS) |
| Package manager | npm |
| Automation and test runner | Playwright Test 1.66 |
| BDD | Cucumber.js 13.3 |
| Excel | ExcelJS 4.4 |
| Reporting | Playwright HTML reporter, Allure (allure-playwright 3.16, allure-commandline 2.46), Cucumber HTML |
| Cloud grid | Azure Playwright Workspaces (`@azure/playwright` 1.1, `@azure/identity` 4.14) |
| CI/CD | GitHub Actions |

---

## Architecture

```mermaid
flowchart TD
    A["Trigger<br/>npx playwright test / npx cucumber-js / GitHub Actions"] --> B{"Runner"}

    B -->|Playwright Test| C["Config<br/>playwright.config.js<br/>playwright.config1.js<br/>playwright.service.config.js"]
    B -->|Cucumber| K["features/*.feature<br/>@Regression, @Validation, @InvalidLogin"]

    C --> D["Test Layer<br/>tests/*.spec.js, *.spec.ts<br/>@Web, @API, @QW"]

    D --> E["Fixtures<br/>utils/Fixtures.js, test-base.js<br/>authenticatedPage, createOrder,<br/>testDataForOrder"]
    D --> F["Page Objects<br/>pageobjects / pageobjects_ts<br/>POManager"]
    D --> G[("Test Data<br/>placeorderTestData.json")]
    D --> H["Playwright request<br/>API login, create order"]

    K --> L["Step Definitions<br/>features/step_definitions/steps.js"]
    K --> M["Hooks<br/>features/support/hooks.js"]
    L --> F
    M --> F

    F --> N["Application Under Test<br/>rahulshettyacademy.com"]
    H --> N
    E --> H

    C -->|local| O["Local browsers<br/>Chromium, WebKit"]
    C -->|service config| P["Azure Playwright Workspaces"]

    D -.-> Q["Playwright HTML report<br/>traces, screenshots, videos"]
    D -.-> R["allure-results -> Allure report"]
    K -.-> S["cucumber-report.html"]

    Q --> T["GitHub Actions artifact<br/>merged from 4 shards"]
```

### Layers

| Layer | Location | Responsibility |
|---|---|---|
| Test | `tests/` | Test scenarios and assertions (JavaScript and TypeScript specs). |
| Page Objects | `pageobjects/`, `pageobjects_ts/` | Locators and actions for each page. `POManager` gives access to all pages. |
| Fixtures | `utils/Fixtures.js`, `utils/test-base.js`, `utils_ts/` | Custom fixtures for logged-in pages, API-created orders and shared test data. |
| Test Data | `utils/placeorderTestData.json` | Data sets for data-driven tests. |
| BDD Features | `features/*.feature` | Gherkin scenarios. |
| Step Definitions | `features/step_definitions/` | Map Gherkin steps to page object calls. |
| Hooks | `features/support/hooks.js` | Launch the browser before each scenario and take a screenshot on a failed step. |
| Config | `playwright.config.js`, `playwright.config1.js`, `playwright.service.config.js` | Local, cross-browser and Azure cloud settings. |
| CI/CD | `.github/workflows/` | Sharded pipeline and Azure cloud pipeline. |

### Execution Flow

1. `npx playwright test` is triggered locally or by GitHub Actions.
2. Playwright loads the selected config and finds the spec files in `tests/`.
3. Workers start in parallel. In CI, the suite is split into 4 shards.
4. Fixtures prepare the test: log in through the UI, create an order through the API, or provide test data.
5. Tests call page objects through `POManager`. API calls use Playwright `request`.
6. Assertions run with `expect`. Screenshots and traces are captured.
7. The HTML report is generated. In CI, blob reports from each shard are merged into one HTML report and uploaded as an artifact.
8. For BDD, `npx cucumber-js` runs the feature files. The hooks launch the browser, the steps call the page objects, and `cucumber-report.html` is generated.

---

## Folder Structure

```text
QAOpsPlaywright
│
├── .github
│   └── workflows
│       ├── playwright.yml                  # Azure Playwright Workspaces pipeline
│       └── playwright_docker_shrad.yml     # Sharded pipeline (4 shards) with merged report
│
├── features
│   ├── step_definitions
│   │   └── steps.js                        # Cucumber step definitions
│   ├── support
│   │   └── hooks.js                        # Before, AfterStep and After hooks
│   ├── Ecommerce.feature                   # Place order and validation scenarios
│   └── ErrorValidations.feature            # Invalid login scenarios
│
├── pageobjects                             # Page objects (JavaScript)
│   ├── CartPage.js
│   ├── DashboardPage.js
│   ├── LoginPage.js
│   ├── OrdersHistoryPage.js
│   ├── OrdersReviewPage.js
│   └── POManager.js
│
├── pageobjects_ts                          # Page objects (TypeScript)
│   ├── CartPage.ts
│   ├── DashboardPage.ts
│   ├── LoginPage.ts
│   ├── OrdersHistoryPage.ts
│   ├── OrdersReviewPage.ts
│   └── POManager.ts
│
├── tests
│   ├── MoreValidations.spec.js-snapshots   # Baseline images for visual tests
│   ├── ClientApp.spec.js                   # E2E order flow with POM, data-driven
│   ├── ClientAppPO.spec.ts                 # E2E order flow with POM (TypeScript)
│   ├── ClntApp.spec.js                     # E2E order flow
│   ├── MoreValidations.spec.js             # Dialogs, hover, frames, visual testing
│   ├── NetworkTest.spec.js                 # Response interception (mocked data)
│   ├── NetworkTest2.spec.js                # Request interception (security test)
│   ├── UIBasicstest.spec.js                # Basic UI controls and child windows
│   ├── WebAPIPart1.spec.js                 # API login and order + UI validation
│   ├── WebAPIPart1_Refactored.spec.js      # Refactored API + UI test
│   ├── WebAPIPart2.spec.js                 # Session reuse with storageState
│   ├── fixturesDemo.spec.js                # Custom fixtures demo
│   ├── llc.spec.js                         # Built-in locators and timeouts
│   └── upload-download.spec.js             # Excel download, edit and upload
│
├── utils
│   ├── Fixtures.js                         # authenticatedPage, createOrder, testDataForOrder
│   ├── placeorderTestData.json             # Data-driven test data
│   └── test-base.js                        # Base test with shared test data
│
├── utils_ts
│   ├── Fixtures.js
│   ├── placeorderTestData.json
│   └── test-base.ts                        # Base test with shared test data (TypeScript)
│
├── allure-results                          # Raw Allure results
├── .gitignore
├── cucumber-report.html                    # Cucumber HTML report
├── package.json                            # Dependencies
├── package-lock.json
├── playwright.config.js                    # Default config (Chromium)
├── playwright.config1.js                   # Cross-browser config (Chromium + WebKit iPhone 11)
├── playwright.service.config.js            # Azure Playwright Workspaces config
├── state.json                              # Saved login state (storageState)
├── screenshot.png                          # Screenshot from tests
├── screenshot1.png                         # Screenshot from Cucumber failed step
├── partialScreenshot.png                   # Element screenshot from tests
└── README.md
```

Generated at runtime:

```text
├── playwright-report/                      # Playwright HTML report
├── test-results/                           # Traces, screenshots and videos
├── blob-report/                            # Blob report per shard (CI)
├── allure-results/                         # Raw Allure results
└── allure-report/                          # Generated Allure report
```

---

## Prerequisites

- **Node.js:** LTS version, with npm.
- **Git:** to clone the repository.
- **Internet access:** the tests use public practice applications.
- **Azure subscription with a Playwright Workspace:** only needed for cloud runs.
- **Java:** only needed to generate the Allure report locally.

Verify the setup:

```bash
node -v
npm -v
```

---

## Getting Started

```bash
git clone https://github.com/Arun141/QAOpsPlaywright.git
cd QAOpsPlaywright
npm ci
npx playwright install --with-deps
```

---

## Running Tests

### Run all tests (default config)

```bash
npx playwright test
```

This uses `playwright.config.js`. It runs `tests/**/*.spec.js` on Chromium.

### Run a single spec file

```bash
npx playwright test tests/UIBasicstest.spec.js
```

### Run tests by tag

```bash
npx playwright test --grep "@Web"
npx playwright test --grep "@API"
npx playwright test --grep-invert "@Web"
```

### Run cross-browser (Chromium and WebKit / iPhone 11)

```bash
npx playwright test --config=playwright.config1.js
npx playwright test --config=playwright.config1.js --project=chrome
npx playwright test --config=playwright.config1.js --project=safari
```

### Run the TypeScript tests

The default config only matches `*.spec.js`. Use the cross-browser config to run the TypeScript spec:

```bash
npx playwright test tests/ClientAppPO.spec.ts --config=playwright.config1.js --project=chrome
```

### Run with sharding locally

```bash
npx playwright test --shard=1/4
```

### Run on Azure Playwright Workspaces

```bash
az login
$env:PLAYWRIGHT_SERVICE_URL="<your-workspace-browser-endpoint>"   # PowerShell
# export PLAYWRIGHT_SERVICE_URL="<your-workspace-browser-endpoint>" # bash
npx playwright test --config=playwright.service.config.js --workers=5
```

### Run the Cucumber BDD tests

```bash
npx cucumber-js --exit
npx cucumber-js --tags "@Regression" --exit
npx cucumber-js --tags "@InvalidLogin" --retry 1 --exit
npx cucumber-js --tags "@Regression" --parallel 2 --format html:cucumber-report.html --exit
```

### Debugging

```bash
npx playwright test --debug              # Step through with the Playwright Inspector
npx playwright test --ui                 # UI mode
npx playwright show-trace <trace.zip>    # Open a trace
npx playwright test --update-snapshots   # Update visual baselines
```

### Command-line options

| Option | Description | Example |
|---|---|---|
| `--config` | Config file to use | `--config=playwright.config1.js` |
| `--project` | Project in the config to run | `--project=chrome` |
| `--grep` | Run tests whose title matches a tag or text | `--grep "@Web"` |
| `--workers` | Number of parallel workers | `--workers=4` |
| `--shard` | Run one part of the suite | `--shard=1/4` |
| `--reporter` | Reporter to use | `--reporter=line,allure-playwright` |
| `--headed` | Run with the browser visible | `--headed` |
| `--retries` | Retry failed tests | `--retries=1` |

---

## Configuration

| File | Purpose | Key settings |
|---|---|---|
| `playwright.config.js` | Default local run | `testDir: ./tests`, `testMatch: **/*.spec.js`, Chromium, headed, `retries: 0`, test timeout 40s, expect timeout 5s, action timeout 10s, navigation timeout 30s, screenshot and trace on, HTML reporter |
| `playwright.config1.js` | Cross-browser run | `retries: 1`, `workers: 3`, `safari` project (WebKit, iPhone 11, headless), `chrome` project (Chromium, headed, video on failure, `ignoreHttpsErrors`, geolocation permission) |
| `playwright.service.config.js` | Azure cloud run | Extends `playwright.config.js` with `createAzurePlaywrightConfig`, Linux browsers, `DefaultAzureCredential`, 3-minute connect timeout, HTML and Azure reporters |

Cucumber settings come from the command line. The hooks in `features/support/hooks.js` launch Chromium and create the `POManager` before each scenario.

> **Security note:** the credentials in the tests and fixtures belong to public demo accounts. For a real project, keep secrets out of git and pass them as environment variables or GitHub Secrets. The Azure workflow already uses `secrets.AZURE_CREDENTIALS` and `vars.PLAYWRIGHT_SERVICE_URL`.

---

## Test Coverage

| Spec | What it covers | Tag |
|---|---|---|
| `UIBasicstest.spec.js` | Login, error message, dropdown, radio button, checkbox, child window handling | `@Web` |
| `llc.spec.js` | Built-in locators (`getByLabel`, `getByRole`, `getByPlaceholder`, `getByText`, `filter`) and test, action and assertion timeouts | |
| `MoreValidations.spec.js` | Show and hide, dialogs, hover, iframes, element and page screenshots, visual comparison. Runs in serial mode | |
| `ClientApp.spec.js` | End-to-end order flow with POM, data-driven from JSON, and a custom fixture test | `@Web` |
| `ClientAppPO.spec.ts` | TypeScript version of the end-to-end order flow | `@Web` |
| `ClntApp.spec.js` | End-to-end order flow on the client app | |
| `WebAPIPart1.spec.js` | API login and order creation, token injected into `localStorage`, order verified in the UI | `@API` |
| `WebAPIPart1_Refactored.spec.js` | Refactored version of the API + UI test | |
| `WebAPIPart2.spec.js` | Logs in once, saves `state.json`, and reuses the session in other tests | |
| `NetworkTest.spec.js` | Mocks the orders API response with `route.fulfill` and checks the "No Orders" message | |
| `NetworkTest2.spec.js` | Rewrites the order details request with `route.continue` and checks the unauthorized message | `@QW` |
| `fixturesDemo.spec.js` | Uses `authenticatedPage`, `createOrder` and `testDataForOrder` fixtures | |
| `upload-download.spec.js` | Downloads an Excel file, updates a cell with ExcelJS, uploads it and verifies the table | |
| `Ecommerce.feature` | BDD: place an order and verify order history, and login error validation | `@Regression`, `@Validation` |
| `ErrorValidations.feature` | BDD: invalid login with multiple data rows (Scenario Outline) | `@InvalidLogin` |

---

## Test Data

| Item | Location | Used by |
|---|---|---|
| Order test data | `utils/placeorderTestData.json` | `ClientApp.spec.js` and `ClientAppPO.spec.ts` run once per data row |
| Shared fixture data | `utils/test-base.js`, `utils_ts/test-base.ts` | `testDataForOrder` fixture |
| API payloads and fixtures | `utils/Fixtures.js` | `authenticatedPage`, `createOrder`, `testDataForOrder` |
| Saved login state | `state.json` | `WebAPIPart2.spec.js` |
| Gherkin examples | `features/*.feature` | Cucumber Scenario Outlines |
| Visual baselines | `tests/MoreValidations.spec.js-snapshots/` | `toMatchSnapshot` in `MoreValidations.spec.js` |

---

## Reports and Artifacts

- **Playwright HTML report:** generated in `playwright-report/` after each run. Open it with:

  ```bash
  npx playwright show-report
  ```

- **Traces, screenshots and videos:** saved in `test-results/`. Traces and screenshots are always on, and videos are kept on failure in the `chrome` project.
- **Allure report:**

  ```bash
  npx playwright test --reporter=line,allure-playwright
  npx allure generate ./allure-results --clean
  npx allure open ./allure-report
  ```

- **Cucumber report:** `cucumber-report.html`, generated with `--format html:cucumber-report.html`.
- **CI report:** the merged HTML report is uploaded as the `playwright-report` artifact on each GitHub Actions run and kept for 30 days.

---

## CI/CD - GitHub Actions

### Sharded pipeline - `.github/workflows/playwright_docker_shrad.yml`

Runs on every push and pull request to `main` or `master`.

1. **test job:** a matrix of 4 shards runs in parallel on `ubuntu-latest`. Each shard installs dependencies and browsers, then runs:

   ```bash
   npx playwright test --config=playwright.config.js --workers=4 --shard=<index>/4 --reporter=blob
   ```

2. Each shard uploads its blob report as an artifact (`blob-report-<index>`).
3. **merge-reports job:** downloads all blob reports and merges them into one HTML report with `npx playwright merge-reports --reporter html`.
4. Uploads the merged `playwright-report` artifact, kept for 30 days.

### Azure cloud pipeline - `.github/workflows/playwright.yml`

The push and pull request triggers are commented out, so this pipeline is not run automatically.

1. Installs dependencies with `npm ci`.
2. Logs in to Azure with `azure/login` and the `AZURE_CREDENTIALS` secret.
3. Runs the tests on Azure Playwright Workspaces with `PLAYWRIGHT_SERVICE_URL`:

   ```bash
   npx playwright test --config=playwright.service.config.js --workers=5
   ```

4. Uploads the `playwright-report` artifact, kept for 30 days.

---

## Author

**Arun Kumar Burra**

QA Automation Engineer with 3 years of experience in Selenium WebDriver and Playwright, mainly in Java.

- GitHub: [@Arun141](https://github.com/Arun141)
- LinkedIn: [Arun Kumar Burra](https://www.linkedin.com/in/arun-kumar-burra-aa5000210/)
