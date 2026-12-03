// Existing site programme descriptions; availability and details require owner confirmation.
export const programmes = [
  { image: '/academic-support.png', id: 'academic-support', title: 'K-12 academic support', category: 'Academic support', description: 'Support in English, mathematics and science for primary and secondary learners.' },
  { image: '/exam-preparation.png', id: 'exam-preparation', title: 'GCSE and IGCSE preparation', category: 'Exam preparation', description: 'Tutoring focused on GCSE and IGCSE subjects.' },
  { image: '/coding-for-kids.png', id: 'coding', title: 'Coding for young learners', category: 'Technology', description: 'Explore coding, web development and artificial intelligence.' },
]
export const publicNavigation = [
  { label: 'Home', href: '/' }, { label: 'About Us', href: '/about.html' },
  { label: 'Programmes', href: '/catalog.html' }, { label: 'Courses', href: '/courses.html' },
  { label: 'Our Educators', href: '/educators.html' }, { label: 'Contact', href: '/contact.html' },
]
export function filterProgrammes(items, search, category) {
  const term = search.trim().toLocaleLowerCase()
  return items.filter(item => (category === 'all' || item.category === category) && (!term || `${item.title} ${item.description} ${item.category}`.toLocaleLowerCase().includes(term)))
}
export function findProgramme(items, id) { return items.find(item => item.id === id) || null }

export const faqItems = [
  { question: 'How do I ask about a programme?', answer: 'Use the contact form to prepare an email or WhatsApp message for review and sending.' },
  { question: 'How do I access my account?', answer: 'Use the login link to sign in or request a password reset.' },
  { question: 'Where can I find learning areas?', answer: 'Visit the programmes page or contact us to confirm current availability.' },
]
export function programmeContactUrl(id) { return `/contact.html?programme=${encodeURIComponent(id)}` }
