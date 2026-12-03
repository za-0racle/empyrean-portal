import test from 'node:test'
import assert from 'node:assert/strict'
import { createTutorDraft, transitionTutorApplication } from '../src/services/tutorApplications.js'
import { uploadTutorDocument } from '../src/services/tutorDocuments.js'

test('draft creation forwards only permitted applicant fields', async () => {
  let payload
  const client = { from: () => ({ insert(value) { payload = value; return { select: () => ({ single: async () => ({ data: value, error: null }) }) } } }) }
  await createTutorDraft('applicant', { contact_email: 'person@example.org', status: 'approved', role: 'admin' }, client)
  assert.deepEqual(payload, { applicant_id: 'applicant', contact_email: 'person@example.org' })
})

test('applicants cannot request an administrative transition', async () => {
  await assert.rejects(() => transitionTutorApplication('id', 'approved', {}), /Unsupported applicant transition/)
})

test('document validation rejects oversized and unsupported files before uploading', async () => {
  const args = { userId: '11111111-1111-4111-8111-111111111111', applicationId: '22222222-2222-4222-8222-222222222222', category: 'cv' }
  await assert.rejects(() => uploadTutorDocument({ ...args, file: { type: 'application/pdf', size: 10485761 } }, {}), /Invalid document/)
  await assert.rejects(() => uploadTutorDocument({ ...args, file: { type: 'text/html', size: 100 } }, {}), /Invalid document/)
})
