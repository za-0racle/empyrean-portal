import test from 'node:test'
import assert from 'node:assert/strict'
import { getAdminCounts } from '../src/services/adminMetrics.js'
test('metric errors remain unavailable instead of becoming zero', async () => {
 const client = { from(table) { return { select() { const result={count:table === 'courses' ? 3 : null,error:table === 'courses' ? null : new Error('blocked')}; return { ...result, eq() { return Promise.resolve(result) }, then(resolve) { return Promise.resolve(result).then(resolve) } } } } } }
 const result = await getAdminCounts(client)
 assert.equal(result.courses,3); assert.equal(result.learners,null); assert.equal(result.instructors,null); assert.equal(result.enrolments,null)
})
