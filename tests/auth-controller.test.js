import test from 'node:test'
import assert from 'node:assert/strict'
import { createAuthController } from '../src/app/authController.js'
function deferred() { let resolve; const promise = new Promise(r => { resolve = r }); return { promise, resolve } }
test('stale profile cannot restore a role after logout', async () => {
 const request = deferred(), states = []
 const auth = createAuthController(() => request.promise, state => states.push(state))
 const pending = auth.begin({ user: { id: 'a' } })()
 await auth.begin(null)()
 request.resolve({ role: 'admin' }); await pending
 assert.equal(states.at(-1).user, null); assert.equal(states.at(-1).profile, null)
})
test('account switch invalidates an older response before deferred work starts', async () => {
 const first = deferred(), states = []
 const auth = createAuthController(id => id === 'a' ? first.promise : Promise.resolve({ role: 'student' }), state => states.push(state))
 const previous = auth.begin({ user: { id: 'a' } })()
 const next = auth.begin({ user: { id: 'b' } })
 first.resolve({ role: 'admin' }); await previous
 assert.equal(states.at(-1).status, 'loading'); assert.equal(states.at(-1).user.id, 'b')
 await next(); assert.equal(states.at(-1).profile.role, 'student')
})
test('profile failure is fail closed and disposal suppresses responses', async () => {
 const states = []; const auth = createAuthController(async () => { throw new Error('private') }, s => states.push(s))
 await auth.begin({ user: { id: 'a' } })(); assert.equal(states.at(-1).status, 'error'); assert.equal(states.at(-1).profile, null); assert.doesNotMatch(states.at(-1).error, /private/)
 const request = deferred(), more = []; const other = createAuthController(() => request.promise, s => more.push(s)); const pending = other.begin({ user: { id: 'b' } })(); other.dispose(); request.resolve({ role: 'admin' }); await pending; assert.equal(more.length, 1)
})
