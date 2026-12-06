import test from 'node:test'
import assert from 'node:assert/strict'
import { applicationSteps, nextStep, previousStep, missingStepFields, validateLocalImage, stopMediaStream } from '../src/services/applicationWorkflow.js'
import { applicationProgress, requiredDocuments } from '../src/services/applicationRequirements.js'

test('six application steps support bounded navigation and required fields', () => {
 assert.equal(applicationSteps.length,6); assert.equal(nextStep(5),5); assert.equal(previousStep(0),0)
 assert.deepEqual(missingStepFields(0,{applicant_full_name:'Ada'}),['contact_email','telephone','country','time_zone'])
})
test('photo and signature input validation rejects unsupported formats and size', () => {
 assert.match(validateLocalImage({type:'image/heic',size:10},'photo'),/HEIC/)
 assert.match(validateLocalImage({type:'image/png',size:6*1024*1024},'photo'),/5 MB/)
 assert.equal(validateLocalImage({type:'image/webp',size:100},'photo'),'')
 assert.match(validateLocalImage({type:'image/webp',size:100},'signature'),/supported/)
 assert.match(validateLocalImage({type:'image/jpeg',size:3*1024*1024},'signature'),/2 MB/)
})
test('camera stream cleanup stops every track', () => { let stopped=0; stopMediaStream({getTracks:()=>[{stop(){stopped++}},{stop(){stopped++}}]}); assert.equal(stopped,2); stopMediaStream(null) })
test('unverified document records never meet document requirements', () => {
 const documents=requiredDocuments.map(([category])=>({category,processing_status:'pending_inspection'}))
 const progress=applicationProgress({},documents)
 assert.equal(progress.items.filter(item=>requiredDocuments.some(([key])=>key===item.key) && item.complete).length,0)
 assert.equal(progress.items.find(item=>item.key==='passport').complete,false)
 assert.equal(progress.items.find(item=>item.key==='signature').complete,false)
})
