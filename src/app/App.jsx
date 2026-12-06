import { lazy, Suspense } from 'react'
import { useAuth } from './AuthProvider.jsx'
import { resolveRoute } from './routes.js'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import { LoadingIndicator, ErrorState } from '../components/common/Feedback.jsx'
import Hero from '../components/Hero.jsx'
import HomeSections from '../components/HomeSections.jsx'
import Signup from '../components/Signup.jsx'
import TutorApplication from '../components/TutorApplication.jsx'
import ApplicantWorkspace from '../components/ApplicantWorkspace.jsx'
import Login from '../components/Login.jsx'
import Catalog from '../components/Catalog.jsx'
const Dashboard = lazy(() => import('../components/Dashboard.jsx'))
const Instructor = lazy(() => import('../components/Instructor.jsx'))
const Admin = lazy(() => import('../components/Admin.jsx'))
const Account = lazy(() => import('../components/Account.jsx'))
import PublicPages from '../components/PublicPages.jsx'

export default function App() {
  const auth = useAuth()
  const route = resolveRoute(window.location.pathname, window.location.search)
  let page
  if (route === 'home') page = <><Hero /><HomeSections /></>
  else if (route === 'catalog') page = <Catalog />
  else if (route === 'tutor-application') page = <TutorApplication />
  else if (route === 'signup') page = <Signup />
  else if (route === 'login') page = <Login />
  else if (['courses', 'about', 'services', 'centre', 'educators', 'admissions', 'contact', 'faq', 'privacy', 'terms'].includes(route)) page = <PublicPages page={route} />
  else if (route === 'not-found') page = <section className="container"><h1>Page not found</h1><a href="/">Return home</a></section>
  else if (auth.status === 'loading') page = <LoadingIndicator>Loading your account?</LoadingIndicator>
  else if (route === 'recovery') page = <Account user={auth.user} recovery />
  else if (auth.status === 'error') page = <ErrorState message={auth.error} onRetry={auth.refreshProfile} />
  else if (!auth.user) page = <Login />
  else if (route === 'account') page = <Account user={auth.user} />
  else if (auth.profile.workspace === 'applicant') page = <ApplicantWorkspace key={auth.user.id} user={auth.user} />
  else if (auth.profile.workspace === 'instructor') page = <Instructor user={auth.user} />
  else if (auth.profile.workspace === 'admin') page = <Admin user={auth.user} />
  else page = <Dashboard user={auth.user} />
  const independent = ['portal', 'account', 'recovery', 'login', 'signup', 'tutor-application'].includes(route)
  const content = <Suspense fallback={<LoadingIndicator>Loading page...</LoadingIndicator>}>{page}</Suspense>
  return independent ? content : <PublicLayout user={auth.user}>{content}</PublicLayout>
}
