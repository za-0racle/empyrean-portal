import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveRoute } from '../src/app/routes.js'
test('public and protected HTML routes remain supported', () => {
  for (const [path, expected] of Object.entries({ '/': 'home', '/index.html': 'home', '/catalog.html': 'catalog', '/login.html': 'login', '/signup.html': 'signup', '/dashboard.html': 'portal', '/instructor.html': 'portal', '/admin.html': 'portal' })) assert.equal(resolveRoute(path), expected)
})
test('account and recovery parameters preserve their flows', () => {
  assert.equal(resolveRoute('/login.html', '?reset=1'), 'recovery')
  assert.equal(resolveRoute('/dashboard.html', '?account=1'), 'account')
})
test('unknown paths do not match partial route names', () => {
  assert.equal(resolveRoute('/my-admin-page'), 'not-found')
})
