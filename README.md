# knip-playwright-env-repro

Reproduction for Knip executing a Playwright config that requires a runtime
environment variable at load time.

`playwright.config.js` throws when `TEST_URL` is not set, which is intentional:
browser tests should fail immediately if their target URL is missing. Knip's
static-analysis job does not have `TEST_URL`, so loading the config fails and
Knip exits with code 2 even when `--no-exit-code` is passed.

## Setup

```sh
pnpm install
```

## Commands

```sh
env -u TEST_URL pnpm check
env -u TEST_URL pnpm check:static
```

## Actual output

`env -u TEST_URL pnpm check`:

```text
$ knip --no-exit-code
ERROR: Error loading playwright.config.js (TEST_URL is required to run browser tests)
ERROR: Please fix or visit https://knip.dev/reference/known-issues
Unused files (1)
tests/example.spec.js
[ELIFECYCLE] Command failed with exit code 2.
```

Exit code: `2`

`env -u TEST_URL pnpm check:static`:

```text
$ knip --config knip.static.json --no-exit-code
```

Exit code: `0`

## Workaround

`knip.static.json` sets `playwright.config` to `[]` and lists the config and
test globs under `playwright.entry`. This avoids executing the config, but
duplicates the test paths in two places.

## Environment

- Knip 6.56.2
- Node v26.5.0
- pnpm 12.9.1
- Arch Linux (kernel 7.3.8)
