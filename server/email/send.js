import { applicationReplyTo } from '../../src/config/emailAddresses.js'
﻿import { renderApplicationEmail } from '../../emails/application/templates.js'
// Internal library only: no HTTP handler. A future caller must authenticate and authorize each workflow.
export async function sendTransactionalEmail({ to, type, data, eventId }, { apiKey = process.env.RESEND_API_KEY, from = process.env.RESEND_FROM, fetchImpl = fetch } = {}) {
 if (!apiKey || !from) throw new Error('Email sender is not configured')
 if (typeof to !== 'string' || to.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(to)) throw new Error('Invalid recipient')
 if (typeof eventId !== 'string' || !/^[a-zA-Z0-9_-]{8,120}$/.test(eventId)) throw new Error('A stable event ID is required')
 const message = renderApplicationEmail(type, data)
 const response = await fetchImpl('https://api.resend.com/emails', { method:'POST', headers:{ Authorization:`Bearer ${apiKey}`, 'Content-Type':'application/json', 'Idempotency-Key':`${type}/${eventId}` }, body:JSON.stringify({ from, to:[to], reply_to: applicationReplyTo(type), ...message }) })
 if (!response.ok) throw new Error('Email delivery request failed')
 const result = await response.json()
 if (!result.id) throw new Error('Email provider returned an invalid response')
 return { id: result.id }
}
