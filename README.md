# Shady Meadows B&B

## Project Overview

This repository contains automated tests for the **Shady Meadows B&B** platform ([https://automationintesting.online/](https://automationintesting.online/)), covering both the **API layer** (Karate DSL) and the **user-facing web interface** (Playwright).

---

## Repository Structure

```
shady-meadows-tests/
├── .gitignore
├── README.md
│
├── karate-api-tests/                          # Part 1 — API Automation
│   ├── pom.xml                                # Maven build configuration
│   └── src/test/
│       ├── java/
│       │   ├── karate-config.js               # Karate global config (base URL, timeouts)
│       │   └── shadymeadows/
│       │       ├── branding/
│       │       │   ├── branding.feature        # GET /api/branding — branding verification
│       │       │   └── BrandingRunnerTest.java # JUnit 5 Karate runner for branding.feature
│       │       ├── room/
│       │       │   ├── room.feature            # GET /api/room — room inventory
│       │       │   └── RoomRunnerTest.java     # JUnit 5 Karate runner for room.feature
│       │       └── booking/
│       │           ├── booking.feature         # POST /api/booking — booking creation
│       │           └── BookingRunnerTest.java  # JUnit 5 Karate runner for booking.feature
│       └── resources/
│           └── logback-test.xml               # Logging config
│
└── playwright-ui-tests/                       # Part 2 — UI Automation
    ├── package.json                           # Node.js project & scripts
    ├── playwright.config.js                   # Playwright configuration
  ├── .env                                   # Demo admin credentials for evaluation
  ├── .env.example                           # Template for local credential setup
  ├── config/
  │   └── testConfig.js                      # Centralised Playwright test configuration
  ├── pages/                                 # Page Object Model split into locators + methods
  │   ├── HomePageLocators.js                # Public homepage locators
  │   ├── HomePageMethods.js                 # Public homepage actions/data methods
  │   ├── AdminPageLocators.js               # Admin panel locators
  │   └── AdminPageMethods.js                # Admin panel actions/data methods
    └── tests/
        ├── homepage.spec.js                   # Homepage sanity tests
        └── admin.spec.js                      # Admin auth, dashboard & bonus tests
```

---

## Prerequisites

| Tool        | Version       | Notes                                      |
|-------------|---------------|---------------------------------------------|
| **Java**    | 11 or higher  | Required for Karate DSL                     |
| **Maven**   | 3.8+          | Build and run Karate tests                  |
| **Node.js** | 18 or higher  | Required for Playwright                     |
| **npm**     | 9+            | Comes with Node.js                          |

---

## Part 1 — Running Karate API Tests

```bash
cd karate-api-tests

# Run all API tests
mvn clean test

# Run with a specific environment (default: prod)
mvn clean test -Dkarate.env=prod
```

### Viewing Karate Reports

After execution, Karate generates an **HTML report** automatically:

```
karate-api-tests/target/karate-reports/karate-summary.html
```

Open this file in any browser to view a detailed breakdown of each scenario, request/response payloads, and assertions.

---

## Part 2 — Running Playwright UI Tests

```bash
cd playwright-ui-tests

# Install dependencies
npm install

# Create local credential file from template
# PowerShell:
Copy-Item .env.example .env

# Install Playwright browsers (first time only)
npx playwright install

# Run all UI tests (headless)
npx playwright test

# Run in headed mode (visible browser)
npx playwright test --headed

# Run with Playwright's interactive UI mode
npx playwright test --ui
```

### Playwright Credential Configuration

Admin test credentials are loaded from environment variables via `playwright-ui-tests/config/testConfig.js`.

#### For This Evaluation

The `.env` file is **checked in with public demo credentials**:
```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
```

Simply run:
```bash
cd playwright-ui-tests
npm install
npx playwright install
npx playwright test
```

### Viewing Playwright Reports

After test execution, Playwright automatically generates a comprehensive **HTML report**.

#### Report Location on Disk

```
playwright-ui-tests/
├── playwright-report/              ← Main HTML report directory
│   └── index.html                  ← Open this in your browser
├── test-results/                   ← Individual test run artifacts
│   └── [test-name]-[browser]/
│       ├── test-failed-1.png       ← Screenshot on failure
│       ├── video.webm              ← Video recording of test
│       └── trace.zip               ← Performance/DOM trace
```

#### How to Access the Report

**Option 1: Auto-open (recommended)**
```bash
npx playwright show-report
```
Opens the report in your default browser automatically.

**Option 2: Open manually**
Navigate to: `playwright-ui-tests/playwright-report/index.html` and open in any browser.

**Option 3: File Explorer**
- Windows: Open `playwright-ui-tests\playwright-report\index.html` (double-click)
- PowerShell: `Invoke-Item playwright-report/index.html`

#### What You'll Find

- **playwright-report/index.html** — Summary dashboard showing passed/failed tests, timings, and overall stats
- **test-results/** — Raw debugging artifacts organized by test name
  - **screenshot** — Visual state of page when test failed
  - **video.webm** — Full recording of test execution
  - **trace.zip** — Detailed trace for performance debugging (open with Playwright Inspector)

---
