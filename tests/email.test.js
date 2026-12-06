import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { emailAssets, emailIllustrations } from '../emails/master/assets.js'
import { renderApplicationEmail } from '../emails/application/templates.js'
import { sendTransactionalEmail } from '../server/email/send.js'
const data = { name:'<Alex & Co>', actionUrl:'https://www.empyreanglobalacademy.com/login.html' }
test('application email escapes user content and includes branded HTTPS assets and plain text', () => {
 const result=renderApplicationEmail('welcome',data)
 assert.match(result.html,/&lt;Alex &amp; Co&gt;/); assert.doesNotMatch(result.html,/<Alex/); assert.ok(result.html.includes(emailAssets.hero)); assert.match(result.text,/Hello <Alex & Co>/)
})
test('rejects invalid template fields and unsafe action URLs', () => {
 assert.throws(()=>renderApplicationEmail('welcome',{...data,actionUrl:'javascript:alert(1)'})); assert.throws(()=>renderApplicationEmail('welcome',{...data,name:''})); assert.throws(()=>renderApplicationEmail('bad',data))
})
test('Supabase links and reauthentication tokens remain intact', () => {
 assert.match(readFileSync('emails/supabase/confirm-signup.html','utf8'),/\{\{ .ConfirmationURL \}\}/); assert.match(readFileSync('emails/supabase/reauthentication.html','utf8'),/\{\{ .Token \}\}/)
})
test('server sender rejects invalid requests and uses idempotency for a trusted caller', async () => {
 let sent
 const opts={apiKey:'test-key',from:'Example <sender@example.com>',fetchImpl:async (url,options)=>{sent={url,options};return {ok:true,json:async()=>({id:'example'})}}}
 await assert.rejects(()=>sendTransactionalEmail({to:'bad',type:'welcome',data,eventId:'event-123'},opts))
 const result=await sendTransactionalEmail({to:'test@example.com',type:'welcome',data,eventId:'event-123'},opts)
 assert.equal(result.id,'example'); assert.equal(sent.options.headers['Idempotency-Key'],'welcome/event-123'); assert.doesNotMatch(sent.options.body,/test-key/)
})

test('hosted assets preserve exact public URLs and Supabase templates use shared assets', () => {
 for (const url of Object.values(emailAssets)) { const parsed = new URL(url); assert.equal(parsed.protocol, 'https:'); assert.equal(parsed.hostname, 'vqaedebcphbphxbvzvzu.supabase.co') }
 for (const name of ['confirm-signup','invite-user','magic-link','reset-password','change-email','reauthentication']) {
  const html = readFileSync(`emails/supabase/${name}.html`, 'utf8')
  const compact = ['change-email', 'reset-password'].includes(name)
  for (const asset of [compact ? emailIllustrations.header : emailAssets.header, emailAssets.hero, compact ? emailIllustrations.footer : emailAssets.footer]) assert.ok(html.includes(asset))
  assert.ok(html.includes(name === 'reauthentication' ? '{{ .Token }}' : '{{ .ConfirmationURL }}'))
  assert.ok(!html.includes(emailAssets.decorations))
 }
})

test('application notifications direct replies to the appropriate mailbox', async () => {
 const { applicationReplyTo } = await import('../src/config/emailAddresses.js')
 assert.equal(applicationReplyTo('welcome'), 'hello@empyreanglobalacademy.com')
 assert.equal(applicationReplyTo('admissions'), 'contact@empyreanglobalacademy.com')
 assert.equal(applicationReplyTo('tutor_received'), 'admin@empyreanglobalacademy.com')
 let payload
 await sendTransactionalEmail({to:'test@example.com',type:'tutor_received',data,eventId:'event-123'}, {apiKey:'test-key',from:'Example <sender@example.com>',fetchImpl:async (_url, options)=> {payload=JSON.parse(options.body);return {ok:true,json:async()=>({id:'example'})}}})
 assert.equal(payload.reply_to,'admin@empyreanglobalacademy.com')
})
