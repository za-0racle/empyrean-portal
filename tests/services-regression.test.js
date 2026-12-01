import test from 'node:test'
import assert from 'node:assert/strict'
import { supabase } from '../src/lib/supabase.js'
import { getInstructorCourses } from '../src/services/courses.js'
import { getEnrolledCourseIds } from '../src/services/enrollments.js'
import { getProfile } from '../src/services/profiles.js'
import { publishResource } from '../src/services/resources.js'

test('instructor lookup filters by the given instructor ID', async t => {
 const calls = []
 t.mock.method(supabase, 'from', table => { calls.push(['from', table]); return { select(columns) { calls.push(['select', columns]); return { eq(field, value) { calls.push(['eq', field, value]); return Promise.resolve({data:[{id:1,title:'Course'}],error:null}) } } } } })
 assert.deepEqual(await getInstructorCourses('synthetic-id'), [{id:1,title:'Course'}])
 assert.deepEqual(calls.at(-1), ['eq', 'instructor_id', 'synthetic-id'])
})
test('enrollment query returns unique course IDs', async t => {
 t.mock.method(supabase, 'from', () => ({ select: () => ({ eq: () => Promise.resolve({data:[{course_id:1},{course_id:1},{course_id:2}],error:null}) }) }))
 assert.deepEqual(await getEnrolledCourseIds('synthetic-id'), [1,2])
})
test('missing and invalid profiles fail closed', async t => {
 let data = null
 t.mock.method(supabase, 'from', () => ({select: () => ({eq: () => ({maybeSingle: async () => ({data,error:null})})})}))
 await assert.rejects(getProfile('synthetic-id'), /verify/)
 data = {id:'synthetic-id',role:'unknown'}
 await assert.rejects(getProfile('synthetic-id'), /verify/)
})
test('resource insertion uses validated payload and masks database failures', async t => {
 let payload
 t.mock.method(supabase, 'from', () => ({insert: async value => { payload = value; return {error:null} }}))
 await publishResource({ title:'  lesson ', url:'https://example.com/lesson', type:'link', courseId:'2' })
 assert.equal(payload[0].title, 'lesson'); assert.equal(payload[0].course_id, '2')
 supabase.from.mock.mockImplementation(() => ({insert: async () => ({error:{message:'private database error'}})}))
 await assert.rejects(publishResource({title:'lesson',url:'https://example.com',type:'link',courseId:'2'}), error => !error.message.includes('private'))
})
