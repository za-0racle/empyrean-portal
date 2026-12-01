# Application architecture

main mounts AuthProvider and App. App uses explicit route resolution and PublicLayout, which wraps content in a React error boundary and retains Navbar/Footer. src/app/authController.js coordinates profile request generations. Existing dashboard components remain in place. No routing dependency added. Authentication and portal layouts remain separate component implementations.
## Phase 1A

AuthLayout owns authentication page framing and headings. PortalLayout provides role-specific navigation, mobile toggle, account link and sign-out. Dashboard components retain their data and content. Forms.jsx supplies Button, FormField, Input and Select, used in the instructor resource form; EmptyState is used in the student dashboard.

## Phase 2 transition

Build on src/components/layout/PublicLayout.jsx, AuthLayout.jsx and PortalLayout.jsx, Navbar/Footer, common/Forms.jsx and Feedback.jsx, src/config/site.js, src/styles/style.css and public logo assets. Preserve AuthProvider, route resolution, data-service boundaries, role checks and existing public URLs. Phase 2 can proceed locally; runtime and accessibility checks remain open.
