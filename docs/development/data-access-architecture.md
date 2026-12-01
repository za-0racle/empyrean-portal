# Data access architecture

Profile, course, enrollment and resource modules use the existing browser Supabase client. Student dashboard uses read services; instructor loads assigned courses and publishes through services. Publishing validates title, HTTP(S) URL, type and course ID before sending; errors are normalized. Backend RLS remains the security boundary. Input validation and normalized error handling are not yet uniform across all services. No mock fallback is used in production.

Optional VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY use browser-visible settings; absent values preserve the existing connection. Never put service-role keys in frontend env variables.
## Phase 1A

Site configuration now centralizes brand, production URL, routes, role names, current public contact details and portal navigation. Browser-visible Supabase environment settings remain optional with the existing fallback; .env.example is non-secret and real environment files are ignored.

## Current state

Student and instructor services use the existing browser Supabase client and respect server policies; publishing validates type, course and HTTP(S) links. Synthetic service tests exercise selected successful and rejected operations. Live database grants, RLS and mutation behavior have not been verified.
