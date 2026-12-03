import { layout } from '../emails/master/layout.js'
import { renderApplicationEmail } from '../emails/application/templates.js'
import { writeFileSync } from 'node:fs'
// Keep generated dashboard templates readable without changing their content.
function formatHtml(html) {
  const blocks = html.replace(/></g, '>\n<').split('\n')
  let depth = 0
  return blocks.map(block => {
    const closing = /^<\/(html|head|body|table|tr|td)>/i.test(block)
    if (closing) depth = Math.max(0, depth - 1)
    const line = '  '.repeat(depth) + block
    if (/^<(html|head|body|table|tr|td)(?:\s|>)/i.test(block) && !/<\/(html|head|body|table|tr|td)>$/i.test(block)) depth++
    return line
  }).join('\n')
}
const auth = {
 'confirm-signup': ['Confirm your email','Confirm your email address to complete your account registration.','Confirm email'],
 'invite-user': ['You are invited','Accept your invitation to create your Empyrean account.','Accept invitation'],
 'magic-link': ['Your sign-in link','Use this secure link to sign in to your account.','Sign in'],
 'change-email': ['Confirm your new email address','Use the secure link to confirm your email address change.','Confirm email change'],
 'reset-password': ['Reset your password','Use the secure link to choose a new password.','Reset password'],
 'reauthentication': ['Your verification code','Use this verification code to confirm your identity: {{ .Token }}',null],
}
for (const [name,[title,body,button]] of Object.entries(auth)) {
 if (['change-email', 'reset-password'].includes(name)) continue
 let html = layout({ title, body, button, action: button ? '{{ .ConfirmationURL }}' : null, trustedSupabaseAction: true, note:'If you did not request this, please contact our team.' })
 html = html.replaceAll('{{ .Token }}','{{ .Token }}')
 writeFileSync(`emails/supabase/${name}.html`,formatHtml(html)+'\n')
}
writeFileSync('emails/supabase/subjects.txt', Object.entries(auth).map(([name, [title]]) => `${name}.html: ${title}`).join('\n') + '\n')
const notifications = {
 'password-changed': ['Your password was changed','The password for your account was changed.'],
 'email-changed': ['Your email address was changed','Your account email address was changed.'],
 'phone-changed': ['Your phone number was changed','Your account phone number was changed.'],
 'identity-linked': ['A sign-in method was linked','A sign-in method was linked to your account.'],
 'identity-unlinked': ['A sign-in method was removed','A sign-in method was removed from your account.'],
 'factor-enrolled': ['A verification method was added','A verification method was added to your account.'],
 'factor-unenrolled': ['A verification method was removed','A verification method was removed from your account.'],
}
for (const [name,[title,body]] of Object.entries(notifications)) writeFileSync(`emails/supabase/${name}.html`,formatHtml(layout({ title, body, note:'If you did not make this change, contact our team immediately.' }))+'\n')
const preview = html => html
const sample = { name:'Alex', actionUrl:'https://www.empyreanglobalacademy.com/login.html' }
for (const type of ['welcome','admissions','course']) writeFileSync(`emails/previews/${type}.html`,formatHtml(preview(renderApplicationEmail(type,sample).html))+'\n')
for (const [name, [title, body, button]] of Object.entries(auth)) {
 const previewBody = body.replace('{{ .Token }}', '123456')
 const html = layout({ title, body: previewBody, button, action: button ? 'https://www.empyreanglobalacademy.com/login.html' : null, note:'Preview only; no authentication token is included.' })
 writeFileSync(`emails/previews/${name}.html`,formatHtml(preview(html))+'\n')
}
for (const [device, width] of [['desktop',640], ['mobile',390]]) {
 const panels = Object.entries(auth).map(([name, [title]]) => `<section><h2>${title}</h2><iframe title="${title} ${device} preview" src="${name}.html" width="${width}" height="1150" style="width:${width}px;max-width:100%;border:1px solid #cbd5e1;background:white;"></iframe></section>`).join('\n')
 writeFileSync(`emails/previews/${device}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${device} email previews</title></head><body style="font-family:Arial,sans-serif;background:#eef2ff;padding:16px;"><h1>${device} previews (${width}px)</h1><p>Local previews only; no authentication tokens.</p>${panels}</body></html>\n`)
}
console.log('Generated Supabase templates and sample previews.')
