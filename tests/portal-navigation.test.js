import test from 'node:test'
import assert from 'node:assert/strict'
import { portalNavigation, routes, roles } from '../src/config/site.js'
test('portal navigation is scoped to the verified role', () => {
  assert.deepEqual(Object.keys(portalNavigation).sort(), [...roles].sort())
  assert.ok(portalNavigation.student.every(link => link.href !== routes.admin && link.href !== routes.instructor))
  assert.ok(portalNavigation.instructor.every(link => link.href !== routes.admin))
  assert.equal(portalNavigation.admin[0].href, routes.admin)
})
