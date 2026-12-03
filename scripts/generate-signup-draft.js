import { writeFileSync } from 'node:fs'
import { illustratedLayout } from '../emails/master/illustrated-layout.js'
import { emailIllustrations as assets } from '../emails/master/assets.js'
const content = { title:'Welcome to Empyrean!', label:'YOUR LEARNING JOURNEY BEGINS', greeting:'Hello there,', body:"We're delighted to welcome you to our learning community. You're one step away from unlocking a world of knowledge, discovery and new possibilities.", information:'Verify your email address to activate your account and begin your learning journey.', button:'Verify My Email', action:'{{ .ConfirmationURL }}', note:'If you did not create an Empyrean account, you can safely ignore this email.', assets }
const draft = illustratedLayout(content)
writeFileSync('emails/drafts/confirm-signup.html', draft.replace(/></g, '>\n<')+'\n')
const preview = illustratedLayout({...content,action:'https://www.empyreanglobalacademy.com/'})
writeFileSync('emails/previews/confirm-signup-composition.html',preview.replace(/></g, '>\n<')+'\n')
for (const width of [600,390,360]) writeFileSync(`emails/previews/confirm-signup-${width}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Signup email ${width}px preview</title></head><body style="margin:0;background:#e4e8f6;font-family:Arial,sans-serif;"><main style="max-width:${width}px;margin:auto;">${preview.replace(/^<!doctype html><html lang="en"><head>.*?<\/head><body[^>]*>/,'').replace(/<\/body><\/html>$/,'')}</main></body></html>`)
console.log('Created local-only signup composition and previews; no other authentication templates changed.')
