# Playwright-Review

End-to-end tests written with [Playwright](https://playwright.dev/) and TypeScript.

## Requirements

- [Node.js](https://nodejs.org/) (a current LTS version) with npm
- [Git](https://git-scm.com/)

## Installation

```bash
git clone https://github.com/0xYousef/Playwright-Review.git
cd Playwright-Review
npm ci
npx playwright install --with-deps
```

`--with-deps` also installs the system libraries the browsers need. On Linux it may ask for your sudo password.

## Running tests

| Command | What it does |
| --- | --- |
| `npx playwright test` | Run all tests on Chromium, Firefox and WebKit |
| `npx playwright test --project=chromium` | Run on one browser |
| `npx playwright test tests/example.spec.ts` | Run one file |
| `npx playwright test --headed` | Show the browser while testing |
| `npx playwright test --ui` | Open UI mode |
| `npx playwright test --debug` | Step through tests with the inspector |
| `npx playwright show-report` | Open the last HTML report |

## Project structure

```
tests/                  Test files (*.spec.ts)
playwright.config.ts    Playwright configuration
.github/workflows/      CI workflow
```

## Branches

Course branches are named `<Level>-Ch<Number>`, for example `Basic-Ch1`.

## Continuous integration

GitHub Actions runs the tests on every push and pull request to `main` or `master`, and keeps the HTML report for 30 days.
