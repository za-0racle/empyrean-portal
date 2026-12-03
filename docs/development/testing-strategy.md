# Testing strategy

`npm test` uses the Node test runner. Eight tests pass in a permitted environment: three routing, three auth-controller race/failure checks and two resource validation checks. These use synthetic inputs and do not verify live RLS, React integration, browser behavior or successful backend mutations. Build succeeds with seven entry points. Installation of Vitest, React Testing Library and ESLint stalled and was stopped; no installation was confirmed. Linting not configured or run. Sandbox subprocess execution may fail with EPERM.
## Phase 1A

Phase 1A: nine Node tests passed, including role-scoped navigation and previous auth race/resource validation tests. Vite production build passed and emitted seven HTML entries. No browser, React integration, lint, or live database verification was performed.

## Phase 1B

The Node suite now has 13 passing tests, including mocked Supabase instructor scoping, duplicate enrollments, invalid or missing profiles, and publishing payload and error masking. No live requests or mutations were used by these mocks. The isolated Vite build generated seven entries. Chrome headless retry timed out after 20 seconds; preview startup succeeded, but browser rendering, screenshots and responsive checks remain unverified. React test tools and ESLint are not configured: official npm registry was reachable outside the sandbox but the bounded installation progressed slowly and was interrupted before completion. npm left extraneous incomplete packages in node_modules, while package.json and lockfile did not acquire these dependencies. Resolve installation in a stable environment; avoid treating partial packages as installed.

## Phase 1C

Offline prune removed 121 extraneous packages and npm ls reported no direct dependency errors; package-lock content matches HEAD. `npm test`: 13 passed. Isolated production build: seven HTML entry points, 1.10 seconds. `git diff --check`: no whitespace errors, line-ending warnings. React tests, ESLint, browser automation, responsive and live authorization are not verified; continue tooling work in parallel without delaying independent local implementation.
