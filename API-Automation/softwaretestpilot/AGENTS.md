
# Project Instructions

## Technology Stack
- JavaScript (CommonJS).
- Playwright Test for API automation.
- Use the existing project structure and coding style.

## API Testing
- Use Playwright APIRequestContext for API requests.
- Use the baseURL from playwright.config.js.
- Use relative endpoint paths.
- Do not use curl for API exploration.
- Pass request payloads as JavaScript objects.

## Test Design
- Cover positive, negative, and boundary scenarios where applicable.
- Avoid duplicate test scenarios.
- Do not invent API requirements.
- Clearly separate documented requirements from observed behavior.
- Treat observed API behavior as a provisional baseline only.

## Code Standards
- Use parameterization for similar test scenarios.
- Register each scenario as an independent test.
- Use clear and descriptive test names.
- Include meaningful assertions.
- Avoid unnecessary code duplication.
- Avoid hardcoded dynamic response data.
- Keep the code simple and maintainable.

## File Management
- Modify only files explicitly authorized by the user.
- Request approval before creating additional files.
- Do not delete or rename files without approval.
- Do not install dependencies without approval.
- Preserve the existing project structure.

## Test Execution
- Execute only the requested tests.
- Use the existing Playwright configuration.
- Use filename patterns without Windows-style path separators.
- Do not automatically retry failed commands.
- Report execution errors before attempting another solution.

## Failure Analysis
- Investigate the root cause of failed tests.
- Distinguish application defects from test code and environment issues.
- Do not remove or weaken assertions to make tests pass.
- Do not change expected results without justification and approval.

## Reporting
- Summarize all code changes.
- Provide file names and relevant line numbers during code reviews.
- Report execution commands, test counts, passed and failed tests, and duration.
- Never fabricate execution results.
- Clearly identify assumptions and limitations.

## Security
- Use only authorized test environments.
- Do not expose sensitive credentials or tokens.
- Do not execute destructive operations without explicit approval.
