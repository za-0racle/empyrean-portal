import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
test('portal routes render outside public marketing layout', async () => {
 const source = await readFile(new URL('../src/app/App.jsx', import.meta.url), 'utf8')
 assert.match(source, /independent \? content : <PublicLayout/)
 for (const route of ['portal', 'account', 'recovery', 'login', 'signup']) assert.ok(source.includes(`'${route}'`))
})
test('admin overview does not contain sample data', async () => {
 const source = await readFile(new URL('../src/components/Admin.jsx', import.meta.url), 'utf8')
 assert.doesNotMatch(source, /adminStats|recentStudents/)
 assert.match(source, /Unavailable/)
})
