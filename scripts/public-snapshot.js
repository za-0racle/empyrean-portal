import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { programmes, publicNavigation, faqItems } from '../src/config/publicContent.js'
const h = React.createElement
const pages = {
  'index.html': ['Empowering Young Minds for Global Excellence', 'Explore academic support, examination preparation and technology learning, and talk to us about your needs.'],
  'courses.html': ['Discover individual courses', 'Current course listings are not yet available online. Explore our programmes or contact us about availability.'],
  'about.html': ['Learning with Empyrean Global Academy', 'Empyrean Global Academy brings together online education, tutoring and educational consultancy for learners and families.'],
  'services.html': ['Support for your learning journey', 'Explore tutoring and educational consultancy, and contact us to discuss available support.'],
  'learning-centre.html': ['Explore learning support', 'Discover academic support, examination preparation and technology learning.'],
  'catalog.html': ['Explore our programmes', 'Discover the learning areas described on our website and contact us to confirm availability.'],
  'admissions.html': ['Start with an enquiry', 'Explore programmes and prepare an enquiry by email or WhatsApp. This does not create an enrollment.'],
  'contact.html': ['Contact us', 'Prepare an enquiry using your preferred communication app.'],
  'educators.html': ['Meet our team', 'Contact us for current educator and subject information.'],
  'faq.html': ['Frequently asked questions', 'Find information about programme enquiries and account access.'],
}
export const prerenderedFiles = Object.keys(pages)
export function publicSnapshot(filename) {
 const data = pages[filename]
 if (!data) return null
 const programmeLinks = programmes.map(item => h('li', { key: item.id }, h('a', { href: `/catalog.html?programme=${encodeURIComponent(item.id)}` }, item.title), ': ', item.description))
 const questions = faqItems.map(item => h('li', { key: item.question }, h('strong', null, item.question), ' ', item.answer))
 return renderToStaticMarkup(h(React.Fragment, null,
   h('header', { className: 'snapshot-header' }, h('div', { className: 'container snapshot-header-inner' }, h('a', { className: 'snapshot-brand', href: '/' }, h('img', { src: '/Empyrean_logo.jpg', alt: '', width: 48, height: 48 }), h('span', null, 'EMPYREAN', h('small', null, 'GLOBAL ACADEMY'))), h('nav', { className: 'snapshot-nav', 'aria-label': 'Main navigation' }, publicNavigation.map(link => h('a', { key: link.href, href: link.href }, link.label))))),
   h('main', { id: 'app' }, h('section', { className: filename === 'index.html' ? 'snapshot-hero' : 'snapshot-section' }, h('div', { className: 'container snapshot-content' }, h('h1', null, data[0]), h('p', null, data[1]),
    (filename === 'index.html' || filename === 'catalog.html') && h('ul', null, programmeLinks),
    filename === 'faq.html' && h('ul', null, questions),
    h('a', { href: '/contact.html' }, 'Contact us')))),
   h('footer', { className: 'snapshot-footer' }, h('div', { className: 'container' }, h('p', null, 'Empyrean Global Academy')))))
}
