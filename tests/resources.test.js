import test from 'node:test'
import assert from 'node:assert/strict'
import { publishResource, getResourcesByCourseIds } from '../src/services/resources.js'
test('empty course list needs no backend request', async () => assert.deepEqual(await getResourcesByCourseIds([]), []))
test('unsafe resource links and missing fields are rejected before a database call', async () => {
 for (const item of [{title:'x',url:'javascript:alert(1)',type:'link',courseId:'1'}, {title:'',url:'https://example.com',type:'link',courseId:'1'}, {title:'x',url:'https://example.com',type:'link',courseId:''}]) await assert.rejects(publishResource(item))
})
