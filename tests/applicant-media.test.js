import test from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { processApplicantImage } from '../server/recruitment/imageProcessing.js'
import { createApplicantMediaService, cleanupUnreferencedMedia } from '../server/recruitment/applicantMedia.js'
import { normalizedRotation, clampAdjustment, portraitTransform } from '../src/services/imageAdjustments.js'

test('image processing rejects unsupported, malformed and oversized files', async () => {
 await assert.rejects(processApplicantImage(Buffer.from('<svg/>'),'photo'),/format/)
 await assert.rejects(processApplicantImage(Buffer.from([255,216,255,0]),'photo'),/decoded/)
 await assert.rejects(processApplicantImage(Buffer.alloc(5*1024*1024+1),'photo'),/size/)
})
test('photo re-encoding strips metadata and limits dimensions', async () => {
 const original = await sharp({create:{width:1000,height:900,channels:3,background:'#d3a084'}}).jpeg().withMetadata({orientation:6}).toBuffer()
 const result = await processApplicantImage(original,'photo')
 const info = await sharp(result.bytes).metadata()
 assert.equal(info.orientation,undefined); assert.equal(info.exif,undefined); assert.ok(info.width<=600 && info.height<=800); assert.match(result.sha256,/^[a-f0-9]{64}$/)
})
test('blank signatures fail and real strokes are normalized to png', async () => {
 const blank=await sharp({create:{width:200,height:100,channels:3,background:'white'}}).png().toBuffer()
 await assert.rejects(processApplicantImage(blank,'signature'),/blank/)
 const mark=Buffer.from('<svg width="200" height="100"><rect width="200" height="100" fill="white"/><path d="M20 50 L150 30" stroke="black" stroke-width="3"/></svg>')
 const encoded=await sharp(mark).png().toBuffer(); const result=await processApplicantImage(encoded,'signature')
 assert.equal(result.mimeType,'image/png'); assert.equal((await sharp(result.bytes).metadata()).format,'png')
})
test('unauthorized media is rejected before image processing or storage', async () => {
 let written=false
 const service=createApplicantMediaService({authenticate:async()=>({id:'a'}),repository:{getApplication:async()=>({applicant_id:'b',status:'draft'})},storage:{putPrivate:async()=>{written=true}},cleanupQueue:{enqueue:async()=>{}}})
 await assert.rejects(service.save({token:'t',applicationId:'x',category:'photo',captureMethod:'upload',bytes:Buffer.from('x')}),/denied/)
 await assert.rejects(service.preview({token:'t',applicationId:'x',category:'photo'}),/denied/); assert.equal(written,false)
})
test('cleanup retains referenced paths and propagates failures for retry', async () => {
 let removed=0; const job={path:'a/b/photo/x.jpg'}
 assert.equal(await cleanupUnreferencedMedia(job,{repository:{withMediaPathLock:async (_path,fn)=>fn(async()=>true)},storage:{removeIfUnreferenced:async()=>removed++}}),'retained'); assert.equal(removed,0)
 await assert.rejects(cleanupUnreferencedMedia(job,{repository:{withMediaPathLock:async (_path,fn)=>fn(async()=>false)},storage:{removeIfUnreferenced:async()=>{throw Error('retry')}}}),/retry/)
})
test('image adjustments are bounded and rotations wrap', () => {assert.equal(normalizedRotation(-90),270); assert.equal(normalizedRotation(450),90); assert.equal(clampAdjustment(5,1,3),3)})

test('portrait crop preserves proportions and applies rotation', () => { const t=portraitTransform(1200,800,600,800,1,90,0,0); assert.equal(t.drawWidth,1200); assert.equal(t.drawHeight,800); assert.equal(t.centerX,300); assert.equal(t.centerY,400); assert.equal(t.radians,Math.PI/2); assert.throws(()=>portraitTransform(0,800,600,800,1,0,0,0)) })

test('media save fails closed when distributed path locking is unavailable', async () => {
 const bytes=await sharp({create:{width:60,height:80,channels:3,background:'#cf9a75'}}).jpeg().toBuffer()
 let uploaded=false
 const service=createApplicantMediaService({authenticate:async()=>({id:'a'}),repository:{getApplication:async()=>({applicant_id:'a',status:'draft'})},storage:{putPrivate:async()=>{uploaded=true}},cleanupQueue:{enqueue:async()=>{}}})
 await assert.rejects(service.save({token:'t',applicationId:'x',category:'photo',captureMethod:'upload',bytes}),/Atomic media infrastructure/)
 assert.equal(uploaded,false)
})
