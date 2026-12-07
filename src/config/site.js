import { emailAddresses } from './emailAddresses.js'
export const site = Object.freeze({ name: 'Empyrean Global Academy', tagline: 'Empowering Minds. Expanding Possibilities.', productionUrl: 'https://www.empyreanglobalacademy.com/' })
export const roles = Object.freeze(['student', 'instructor', 'admin'])

export const routes = Object.freeze({ home: '/', catalog: '/catalog.html', login: '/login.html', signup: '/signup.html', dashboard: '/dashboard.html', instructor: '/instructor.html', admin: '/admin.html' })
export const contact = Object.freeze({ email: emailAddresses.general, enquiriesEmail: emailAddresses.enquiries, administrationEmail: emailAddresses.administration, usPhone: '+1 (904) 761-3850', usPhoneHref: 'tel:+19047613850', whatsapp: 'https://wa.me/447781504529' })
export const socialProfiles = Object.freeze([
  { label: 'Facebook page', url: 'https://web.facebook.com/theempyreanclassroom', icon: 'fa-facebook-f' },
  { label: 'Instagram profile', url: 'https://www.instagram.com/mr._olu/', icon: 'fa-instagram' },
  { label: 'Oluranti Akintunde on LinkedIn', url: 'https://www.linkedin.com/in/oluranti-akintunde-403a61372', icon: 'fa-linkedin-in' },
  { label: 'YouTube channel', url: 'https://www.youtube.com/@empyreanclassroom', icon: 'fa-youtube' },
])
export const portalNavigation = Object.freeze({
  applicant: [{ label: 'Overview', href: '/tutor-application.html#overview' }, { label: 'My application', href: '/tutor-application.html#application' }, { label: 'Supporting documents', href: '/tutor-application.html#documents' }, { label: 'Application status', href: '/tutor-application.html#status' }],
  student: [{ label: 'Overview', href: routes.dashboard }, { label: 'Course catalog', href: routes.catalog }],
  instructor: [{ label: 'Overview', href: routes.instructor }],
  admin: [{ label: 'Overview', href: routes.admin }],
})
