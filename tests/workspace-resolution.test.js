import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveWorkspace, workspacePath, canAccessWorkspace } from '../src/services/workspaceResolution.js'
import { applicationProgress, applicationFields, requiredDocuments } from '../src/services/applicationRequirements.js'
import { loadApplicantWorkspace } from '../src/services/applicantWorkspace.js'
import { createAuthController } from '../src/app/authController.js'

const applicationClient = (data, error = null) => ({ from: () => ({ select() { return this }, eq() { return this }, order() { return this }, limit() { return this }, async maybeSingle() { return { data, error } } }) })
const profile = role => async id => ({ id, role })
test('workspace resolution uses trusted roles and applicant records', async () => {
 for (const role of ['admin','instructor']) { const result = await resolveWorkspace('a',{loadProfile:profile(role),client:{from(){throw Error('unexpected query')}}}); assert.equal(result.workspace,role) }
 assert.equal((await resolveWorkspace('a',{loadProfile:profile('student'),client:applicationClient(null)})).workspace,'student')
 assert.equal((await resolveWorkspace('a',{loadProfile:profile('student'),client:applicationClient({id:'x',applicant_id:'a',status:'draft'})})).workspace,'applicant')
 assert.equal(workspacePath('applicant'),'/tutor-application.html')
 assert.equal(canAccessWorkspace('applicant','admin'),false)
 assert.equal(canAccessWorkspace('applicant','instructor'),false)
})
test('profile and applicant failures fail closed, including mismatched owner', async () => {
 await assert.rejects(resolveWorkspace('a',{loadProfile:async()=>{throw Error('profile')},client:{}}))
 await assert.rejects(resolveWorkspace('a',{loadProfile:profile('student'),client:applicationClient(null,Error('database'))}))
 await assert.rejects(resolveWorkspace('a',{loadProfile:profile('student'),client:applicationClient({applicant_id:'other'})}))
})
test('completion uses saved fields, actual document categories, and declaration', () => {
 assert.equal(applicationProgress(null, []),null)
 assert.equal(applicationProgress({id:'a'},null),null)
 const data = Object.fromEntries(applicationFields.map(([key])=>[key,key==='subjects'?['Maths']:'done']))
 const documents = requiredDocuments.map(([category])=>({category,processing_status:'verified'}))
 assert.equal(applicationProgress({...data,declaration_acknowledged:true},documents).completed,applicationFields.length + requiredDocuments.length + 1)
 assert.equal(applicationProgress({},[]).completed,0)
 assert.equal(applicationProgress({...data,declaration_acknowledged:true},[]).completed,applicationFields.length+1)
})
test('draft loading scopes applications and handles documents and feedback independently', async () => {
 const calls = []
 const client = { from(table) { calls.push(table); if (table === 'tutor_applications') return applicationClient({id:'x',applicant_id:'a',status:'draft'}).from(); return {select(){return this},async eq(){return {data:[{category:'cv'}],error:null}}} }, async rpc(){return {data:null,error:Error('unavailable')}} }
 const result = await loadApplicantWorkspace('a',client)
 assert.equal(result.application.id,'x'); assert.equal(result.documents[0].category,'cv'); assert.equal(result.feedback,null); assert.deepEqual(calls,['tutor_applications','tutor_documents'])
})
test('restored session, account switch and retry do not publish stale results', async () => {
 let release; const pending = new Promise(resolve=>{release=resolve}); const states=[]; let fail=true
 const auth=createAuthController(id => id==='a'?pending:fail?Promise.reject(Error('offline')):Promise.resolve({role:'student',workspace:'applicant'}),s=>states.push(s))
 const old=auth.begin({user:{id:'a'}})(); await auth.begin({user:{id:'b'}})(); assert.equal(states.at(-1).status,'error')
 fail=false; await auth.begin({user:{id:'b'}})(); release({role:'admin'}); await old
 assert.equal(states.at(-1).profile.workspace,'applicant'); assert.equal(states.at(-1).user.id,'b')
})

test('duplicate draft insertion reports an error instead of creating another draft', async () => {
 const { createTutorDraft } = await import('../src/services/tutorApplications.js')
 let count = 0
 const client = { from: () => ({ insert() { count++; return { select: () => ({ single: async () => ({ data: null, error: { code:'23505' } }) }) } } }) }
 await assert.rejects(createTutorDraft('a',{},client), /active application may already exist/)
 assert.equal(count,1)
})
test('workspace load surfaces database errors and can be retried', async () => {
 let attempts = 0
 const client = { from() { attempts++; return applicationClient(null, attempts === 1 ? Error('offline') : null).from() } }
 await assert.rejects(loadApplicantWorkspace('a',client),/Unable to load/)
 assert.deepEqual(await loadApplicantWorkspace('a',client), {application:null,documents:[],feedback:[]})
})
