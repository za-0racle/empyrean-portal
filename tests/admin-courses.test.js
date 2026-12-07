import test from 'node:test'
import assert from 'node:assert/strict'
import { validateCourse, saveAdminCourse, listAdminCourses } from '../src/services/adminCourses.js'
const instructor='11111111-1111-4111-8111-111111111111'
test('course validation normalizes input and rejects invalid fields',()=>{
 assert.deepEqual(validateCourse({title:'  Mathematics  ',instructor_id:instructor}),{title:'Mathematics',instructor_id:instructor})
 assert.throws(()=>validateCourse({title:' '}),/title/)
 assert.throws(()=>validateCourse({title:'Course',instructor_id:'bad'}),/instructor/)
})
test('course save rejects invalid instructor and masks write failures',async()=>{
 const missing={from:()=>({select(){return this},eq(){return this},async maybeSingle(){return {data:null,error:null}}})}
 await assert.rejects(saveAdminCourse({title:'Maths',instructor_id:instructor},missing),/instructor/)
 const failure={from:()=>({insert(){return this},select(){return this},async single(){return {error:{message:'private'}}}})}
 await assert.rejects(saveAdminCourse({title:'Maths'},failure),error=>/Unable to save/.test(error.message) && !error.message.includes('private'))
})
test('course list bounds pagination and escapes search wildcard',async()=>{
 let search; const chain={select(){return this},order(){return this},range(a,b){assert.equal(a,10);assert.equal(b,19);return this},ilike(_field,value){search=value;return this},then(resolve){resolve({data:[],count:0,error:null})}}
 await listAdminCourses({search:'math%_',page:1},{from:()=>chain}); assert.equal(search,'%math\\%\\_%')
 await assert.rejects(listAdminCourses({page:-1},{}),/page/)
})
