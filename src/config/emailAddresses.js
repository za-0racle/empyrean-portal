export const emailAddresses = Object.freeze({
  general: 'hello@empyreanglobalacademy.com',
  enquiries: 'contact@empyreanglobalacademy.com',
  administration: 'admin@empyreanglobalacademy.com',
})
export function applicationReplyTo(type) {
  if (type === 'admissions') return emailAddresses.enquiries
  if (type === 'admin' || type === 'instructor' || type.startsWith('tutor_')) return emailAddresses.administration
  return emailAddresses.general
}
