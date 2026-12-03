# Baseline verification

Date: 1 December 2026, Windows PowerShell, Node v24.21.0, npm 11.19.0. Commands and outcomes:

- `rg` and file reads: inspected repository inventory, application entry, selected components, HTML, CSS, package configuration, README and migration. One initial `rg` invocation used an unsupported Windows glob and failed; repeated with valid globs.
- `git status --short --branch`: main tracking origin/main; pre-existing modifications to README, Contact, Dashboard, Footer, Instructor, Login, Navbar, Signup, main and stylesheet; untracked Account.jsx and supabase/. Audit docs added afterwards. `git log -1`: a7e5d25 React Migration.
- `npm run build`: failed, exit 1, Vite config loading `spawn EPERM` in Windows safe-realpath; no successful build established. Existing dist predates or is independent of this failed attempt and cannot serve as evidence of current source.
- Browser automation, viewport screenshots, console/network inspection, production route checks, Lighthouse and manual accessibility: not run. Production URL open through web tool returned inaccessible. No authenticated tests, live policy checks, vulnerability scan or dependency currency checks run. No test/lint/typecheck scripts declared in package.json.
- No schema, data, auth, environment, dependency, source or deployment changes were made. Prior user-supplied SQL results confirmed admin and instructor roles, but no independent live database access was performed.

Required follow-up: reproduce build with a permitted runtime, inspect production with browser, capture screenshots and metrics at requested widths, test all journeys using approved test accounts, review live RLS/settings read-only, check dependencies and obtain hosting/monitoring evidence. Until then Phase 0 is INCOMPLETE.


## Phase 0B
`npm run build -- --outDir docs/optimization/artifacts/build --emptyOutDir` succeeded outside sandbox, exit 0; seven HTML files, 78 modules, 4.79 s, plugin timing warning. Output isolated from existing dist. `npm ls --depth=0` succeeded with installed versions in architecture audit. `npm audit --omit=dev --json` returned zero reported production vulnerabilities, but registry access and audit coverage were not independently validated; development dependencies were excluded. `curl -I -L` to production failed connecting to configured proxy; site availability cannot be inferred. PIL read image dimensions. Browser, runtime, production and live security remain unverified.

A temporary Python static server served the isolated build on loopback: `/` and all six named HTML routes returned HTTP 200; `/missing-route` returned 404. This checks static file delivery only, not Vite preview, JavaScript rendering, authentication, or production hosting behavior.
