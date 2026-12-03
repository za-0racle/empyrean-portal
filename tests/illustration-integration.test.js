import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
test('tutor and admin use the new optimized illustrations', async () => {
 for (const file of ['../public/images/recruitment/auth-tutor-signup-portrait.webp','../public/images/portal/admin-welcome.webp']) await access(new URL(file, import.meta.url))
 const tutor = await readFile(new URL('../src/components/TutorApplication.jsx', import.meta.url),'utf8')
 const admin = await readFile(new URL('../src/components/Admin.jsx', import.meta.url),'utf8')
 assert.match(tutor,/auth-tutor-signup-portrait\.webp/); assert.match(tutor,/Inspire Minds\. Shape Futures\./); assert.match(admin,/admin-welcome\.webp/)
})
