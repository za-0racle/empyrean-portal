import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { illustratedLayout } from '../emails/master/illustrated-layout.js'

test('signup draft preserves the Supabase action and uses meaningful HTML', () => {
 const html=readFileSync('emails/drafts/confirm-signup.html','utf8')
 assert.match(html,/\{\{ .ConfirmationURL \}\}/); assert.match(html,/Verify My Email/); assert.match(html,/Hello there,/); assert.match(html,/YOUR LEARNING JOURNEY BEGINS/); assert.match(html,/email_header_compact\.png/)
 assert.doesNotMatch(html,/service_online_learning/)
})
test('institutional variant supports separate service illustrations', () => {
 const assets={header:'header.png',footer:'footer.png',online:'online.png',educators:'educators.png',academic:'academic.png',technology:'technology.png'}
 const html=illustratedLayout({title:'Welcome',label:'Hello',greeting:'Hi',body:'Test',information:'Details',button:'Continue',action:'https://example.com',note:'Notice',assets,services:true})
 assert.match(html,/online\.png/); assert.match(html,/technology\.png/); assert.match(html,/Learning support/)
})
