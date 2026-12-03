# Technical architecture

- React 19 (package range ^19.3.1), React DOM, JavaScript/JSX and CSS; Vite ^8.0.10, npm and lockfile; actual installed versions should be checked independently. Seven HTML entry points are configured in `vite.config.js`.
- `src/main.js` selects pages using pathname and query parameters and loads a role from `profiles`. The shared app and CSS are imported eagerly. Supabase JS ^2.104.1 calls Auth and database directly from the browser; no custom server was found in the inspected source.
- Supabase Postgres migration defines profiles, courses, enrollments and resources; Auth creates profiles. Resource URLs are links, not an identified file-storage implementation. Production schema, storage, backups and hosting remain unverified.
- `src/lib/supabase.js` contains a project URL and browser publishable key. A publishable key is intended for client use, but security depends on actual grants and RLS. No values are reproduced here. No environment-variable requirement is documented; email secrets belong in Supabase settings per README.
- Third parties include Supabase, Font Awesome CDN, external imagery and WhatsApp; verify inventory and network behavior in a browser. No deployment or CI configuration found in repository file inventory. No test, lint or typecheck scripts in package.json. Dependency currency and vulnerabilities not established; no registry audit performed.
- Branch main, latest commit a7e5d25 (React Migration); substantial pre-existing changes. See verification report.


## Verified installed versions
`npm ls --depth=0`: React 19.3.1, React DOM 19.3.1, Vite 8.0.10 and Supabase JS 2.104.1; Node v24.21.0 and npm 11.19.0. Retain the architecture unless verified findings justify change.
