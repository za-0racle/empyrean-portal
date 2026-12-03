import { writeFileSync } from 'node:fs'
import { illustratedLayout } from '../emails/master/illustrated-layout.js'
import { emailIllustrations as assets } from '../emails/master/assets.js'

const templates = {
  'change-email': { title:'Confirm your new email address', label:'ACCOUNT SECURITY', greeting:'Hello there,', body:'You requested a change to the email address associated with your Empyrean account.', information:'Use the secure link below to confirm this email address change.', button:'Confirm Email Change', note:'If you did not request this change, please contact our team immediately.' },
  'reset-password': { title:'Reset your password', label:'ACCOUNT SECURITY', greeting:'Hello there,', body:'We received a request to reset the password for your Empyrean account.', information:'Use the secure link below to choose a new password.', button:'Reset My Password', note:'If you did not request a password reset, you can safely ignore this email.' },
}
for (const [name, content] of Object.entries(templates)) {
  const render = action => illustratedLayout({ ...content, assets, action })
  const html = render('{{ .ConfirmationURL }}')
  writeFileSync(`emails/supabase/${name}.html`, html.replace(/></g, '>\n<') + '\n')
  const preview = render('https://www.empyreanglobalacademy.com/')
  for (const width of [600,390,360]) {
    const body = preview.replace(/^<!doctype html><html lang="en"><head>.*?<\/head><body[^>]*>/,'').replace(/<\/body><\/html>$/,'')
    writeFileSync(`emails/previews/${name}-${width}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${content.title} ${width}px preview</title></head><body style="margin:0;background:#e4e8f6;font-family:Arial,sans-serif;"><main style="max-width:${width}px;margin:auto;">${body}</main></body></html>\n`)
  }
}
console.log('Generated change-email and reset-password templates and previews.')
