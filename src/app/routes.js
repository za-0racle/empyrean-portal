import { routes } from '../config/site.js'
export function resolveRoute(pathname, search = '') {
  const params = new URLSearchParams(search)
  if (params.has('reset')) return 'recovery'
  if (params.has('account')) return 'account'
  return ({ '/tutor-application.html': 'tutor-application', '/courses.html': 'courses', '/about.html': 'about', '/services.html': 'services', '/learning-centre.html': 'centre', '/educators.html': 'educators', '/admissions.html': 'admissions', '/contact.html': 'contact', '/faq.html': 'faq', '/privacy.html': 'privacy', '/terms.html': 'terms', [routes.home]: 'home', '/index.html': 'home', [routes.catalog]: 'catalog', [routes.login]: 'login', [routes.signup]: 'signup', [routes.dashboard]: 'portal', [routes.instructor]: 'portal', [routes.admin]: 'portal' })[pathname] || 'not-found'
}
