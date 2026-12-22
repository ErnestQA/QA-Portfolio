# AutomationExercise Playwright UI Project

## Scope
- This standalone project contains browser UI automation for Automation Exercise.
- Keep the SoftwareTestPilot API project separate and unchanged.
- Do not create accounts or use real credentials in tests.

## Standards
- Use JavaScript with CommonJS modules and Playwright Test.
- Keep page interactions in page objects and assertions in test files.
- Prefer the site's `data-qa` attributes for application controls.
- Keep each scenario independent and parameterize similar validation cases.
- Register relevant request or response listeners before the user action being observed.
- Do not use fixed waits, force actions through overlays, or bypass browser validation.
- Keep synthetic test data separate from tests; never log secrets.
- Tag known-defect regressions with `@known-bug` and preserve their expected assertions.
- Treat observed behavior as a provisional baseline unless it is a documented requirement.

## Test execution
- Use this project's `playwright.config.js`.
- The default regression run excludes tests tagged `@known-bug`.
- Do not install dependencies, modify external projects, or commit changes without approval.
