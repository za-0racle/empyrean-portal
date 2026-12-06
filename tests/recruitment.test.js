import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolveRoute } from '../src/app/routes.js'
test('tutor application route is available and submission remains disabled', async () => {
 assert.equal(resolveRoute('/tutor-application.html'), 'tutor-application')
 const registration = await readFile(new URL('../src/components/TutorApplication.jsx', import.meta.url), 'utf8')
 const workspace = await readFile(new URL('../src/components/ApplicantWorkspace.jsx', import.meta.url), 'utf8')
 assert.match(registration, /supabase\.auth\.signUp/)
 assert.doesNotMatch(registration, /role:\s*['"](?:admin|instructor)['"]/)
 assert.match(workspace, /Secure document collection is being prepared/)
 assert.doesNotMatch(workspace, /uploadTutorDocument|transitionTutorApplication/)
})
test('supplied optimized illustration files are present', async () => {
 for (const name of ['auth-login','auth-student-signup','auth-tutor-signup','auth-password-recovery','auth-verification']) await access(new URL(`../public/images/${name}.webp`, import.meta.url))
})
