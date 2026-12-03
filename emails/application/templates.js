import { layout, safeUrl } from '../master/layout.js'
const templates = {
 welcome: ['Welcome to Empyrean','Welcome to Empyrean Edu Consult. Explore your account and learning opportunities.','Visit your account'],
 admissions: ['Thank you for your enquiry','We have received your enquiry and our team will review it.','Visit our website'],
 enrollment: ['Your enrolment is confirmed','Your enrolment has been confirmed. Visit your account for the next steps.','Open your account'],
 course: ['A course has been assigned','A course has been assigned to your account. Sign in to view the details.','View your account'],
 instructor: ['Welcome to the instructor team','Your instructor onboarding information is available in your account.','Open your account'],
 learning: ['A learning update','There is a new update in your learning account.','Open your account'],
 tutor_received: ['Tutor application received','Your tutor application has been received.','Visit our website'],
 tutor_review: ['Tutor application under review','Your tutor application is under review.','Visit our website'],
 tutor_information: ['Additional information requested','Please contact our team about your tutor application.','Visit our website'],
 tutor_approved: ['Tutor application approved','Your tutor application has been approved.','Visit our website'],
 tutor_unsuccessful: ['Tutor application update','We have an update about your tutor application. Please contact our team.','Visit our website'],
 admin: ['An update from Empyrean','There is an update for you in your Empyrean account.','Open your account'],
}
export function renderApplicationEmail(type, { name, actionUrl } = {}) {
 const item = templates[type]
 if (!item) throw new Error('Unknown email type')
 if (typeof name !== 'string' || !name.trim() || name.length > 120) throw new Error('A recipient name is required')
 const url = safeUrl(actionUrl)
 const [title, body, button] = item
 return { subject: title, html: layout({ title, greeting: `Hello ${name.trim()},`, body, button, action: url, services: ['welcome','admissions'].includes(type) }), text: `${title}\n\nHello ${name.trim()},\n\n${body}\n\n${button}: ${url}\n\nEmpyrean Edu Consult\nSic Parvis Magna — Greatness from small beginnings.\nhttps://www.empyreanglobalacademy.com/` }
}
