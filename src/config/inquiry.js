import { programmes, findProgramme } from './publicContent.js'
import { contact } from './site.js'
export function selectedProgramme(id) { return findProgramme(programmes, id) }
export function createInquiry({ name, email, programme, message, channel }) {
  const person = String(name || '').trim(), address = String(email || '').trim()
  if (!person || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) throw new Error('Enter your name and a valid email address.')
  const selection = selectedProgramme(programme)
  if (!selection || !['Email', 'WhatsApp'].includes(channel)) throw new Error('Choose a programme and contact method.')
  const body = `Hello, I would like to enquire about Empyrean.\n\nName: ${person}\nEmail: ${address}\nProgramme: ${selection.title}\n\nMessage: ${String(message || '').trim() || 'Not provided'}`
  return { body, url: channel === 'Email' ? `mailto:${contact.enquiriesEmail}?subject=${encodeURIComponent('Programme enquiry')}&body=${encodeURIComponent(body)}` : `${contact.whatsapp}?text=${encodeURIComponent(body)}` }
}
