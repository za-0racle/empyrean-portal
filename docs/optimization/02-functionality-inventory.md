# Functionality inventory

Source inspection is not proof of successful operation. Status is incomplete or unverified unless stated.

| Feature | Route/file | Status | Issues | Dependencies |
|---|---|---|---|---|
| Home, programs, educators, reviews | `/`, Hero/Programs/Tutors/Reviews | Unverified | Claims and testimonials need owner verification; project button uses alert | React, images |
| Contact/admissions enquiry | `/#contact`, Contact.jsx | Partial | Opens email or WhatsApp draft; no submission tracking; delivery unverified | Mail client or WhatsApp |
| Catalog | `/catalog.html`, Catalog.jsx | Incomplete | Static data; search, category and enroll controls have no handlers | courseData.js |
| Signup/login/recovery/account | `/signup.html`, `/login.html`, `?reset`, `?account` | Unverified | Auth, email delivery and redirects need testing | Supabase Auth, SMTP |
| Student dashboard | `/dashboard.html`, Dashboard.jsx | Unverified | Queries enrollments and resources; actual policies and data unknown | Supabase |
| Instructor dashboard | `/instructor.html`, Instructor.jsx | Partial | Resource insertion implemented; overview sample data | Supabase, course assignment |
| Admin dashboard | `/admin.html`, Admin.jsx | Incomplete | Sample statistics and recent students; no management UI | adminData.js |
| Role routing | main.js | Unverified | Dashboard route chosen by profile role, not URL; fallback student on profile error | Supabase profiles |
| Payments/notifications | repository | Not established | No payment integration or transactional notification implementation identified | External configuration unknown |

Role model in migration: student, instructor, admin. Database policies, rather than client-side route presentation, are the authorization boundary. Prior conversation supplied SQL results confirming one admin and one instructor assignment; this audit did not independently query live data.
