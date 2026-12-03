export const site = Object.freeze({ name: 'Empyrean Global Academy', tagline: 'Empowering Minds. Expanding Possibilities.', productionUrl: 'https://www.empyreanglobalacademy.com/' })
export const roles = Object.freeze(['student', 'instructor', 'admin'])

export const routes = Object.freeze({ home: '/', catalog: '/catalog.html', login: '/login.html', signup: '/signup.html', dashboard: '/dashboard.html', instructor: '/instructor.html', admin: '/admin.html' })
export const contact = Object.freeze({ email: 'hello@empyreanglobalacademy.com', whatsapp: 'https://wa.me/447781504529' })
export const portalNavigation = Object.freeze({
  student: [{ label: 'Overview', href: routes.dashboard }, { label: 'Course catalog', href: routes.catalog }],
  instructor: [{ label: 'Overview', href: routes.instructor }],
  admin: [{ label: 'Overview', href: routes.admin }],
})
