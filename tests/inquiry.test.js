import test from 'node:test'
import assert from 'node:assert/strict'
import { selectedProgramme, createInquiry } from '../src/config/inquiry.js'
test('programme selection handles recognised and unknown identifiers', () => {
 assert.equal(selectedProgramme('coding').id, 'coding')
 assert.equal(selectedProgramme('invalid'), null)
})
test('inquiry validates inputs before preparing a message', () => {
 assert.throws(() => createInquiry({name:'', email:'bad', programme:'coding', channel:'Email'}))
 assert.throws(() => createInquiry({name:'A', email:'a@example.com', programme:'invalid', channel:'Email'}))
 assert.throws(() => createInquiry({name:'A', email:'a@example.com', programme:'coding', channel:'Other'}))
})
test('communication URL encodes the selected programme and message', () => {
 const draft = createInquiry({name:'A & B', email:'a@example.com', programme:'coding', message:'Help & advice', channel:'Email'})
 assert.match(decodeURIComponent(draft.url), /A & B/)
 assert.match(decodeURIComponent(draft.url), /Help & advice/)
 assert.match(draft.body, /Coding for young learners/)
 const whatsapp = createInquiry({name:'A', email:'a@example.com', programme:'coding', channel:'WhatsApp'})
 assert.match(whatsapp.url, /^https:\/\/wa\.me\//)
})
