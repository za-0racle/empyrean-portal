# Empyrean email implementation

## Assets and previews
Original approved artwork remains in `public/Email Graphics/`. The proportional 1200px JPEG derivatives are in `public/email-graphics/`. Production images use the public Supabase Storage bucket, configured centrally in `emails/master/assets.js`. The source decoration sheet is not displayed. Open `emails/previews/*.html` locally and resize a browser to 640px and 390px to review; previews and dashboard templates use the same public Supabase Storage images.

Run `node scripts/generate-email-templates.js` for the original templates and `node scripts/generate-account-email-templates.js` for the illustrated change-email and reset-password templates. Application examples use fictional names and a non-token link. Do not use previews for actual authentication.

## Supabase dashboard
In Authentication > Email Templates, select each template, paste the corresponding `emails/supabase/*.html` content and set the subject:

| Dashboard template | File | Subject |
|---|---|---|
| Confirm signup | confirm-signup.html | Confirm your email |
| Invite user | invite-user.html | You are invited |
| Magic link | magic-link.html | Your sign-in link |
| Change email address | change-email.html | Confirm your new email address |
| Reset password | reset-password.html | Reset your password |
| Reauthentication | reauthentication.html | Your verification code |

Seven optional security notification templates are also generated: password-changed, email-changed, phone-changed, identity-linked, identity-unlinked, factor-enrolled and factor-unenrolled. Install only the notifications enabled in your Supabase project; use the heading in each file as its subject.

The first five retain Supabase's `{{ .ConfirmationURL }}` and the last uses `{{ .Token }}`. Confirm authentication redirect URLs, SMTP settings, template availability, sender domain and deliverability before enabling. Supabase controls email authentication and its redirects; do not substitute these variables with normal website URLs. Do not enable provider click tracking on authentication links. Installation and deployment require separate owner approval.

## Application emails and Resend
`emails/application/templates.js` renders named templates with plain-text alternatives. `server/email/send.js` is an internal library, **not an HTTP handler**. Nothing automatically sends or exposes a public sending endpoint. Set `RESEND_API_KEY` and `RESEND_FROM` only as server-side Vercel environment variables; confirm the actual verified sender independently. Never prefix these variables with `VITE_`. The actual sender/domain and provider configuration could not be inspected here.

A future protected server function must verify the Supabase session, enforce server-side role and event-specific authorization, obtain recipient and event from trusted records, validate input, rate-limit and persist send state before invoking this helper. Do not accept a client-provided authorization flag, arbitrary recipient or arbitrary template. Resend's idempotency key protects retries for 24 hours only; durable deduplication beyond that window remains required. A controlled test delivery must be implemented behind such authorization and restricted to an explicitly owner-approved test recipient. No real email was sent.

The admissions acknowledgement must only be triggered after a backend confirms receipt; the current enquiry form only prepares a message. Enrollment and course emails likewise require actual confirmed backend events.

## Outstanding verification
Confirm contact address, office details, approved graphic deployment, email-client rendering, mail deliverability, accessibility, enabled security-notification delivery, and end-to-end authentication in staging. Rendering, sender configuration and network behavior have not been tested against real providers.
