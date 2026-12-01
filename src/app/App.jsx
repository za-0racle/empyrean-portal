import { useAuth } from './AuthProvider.jsx'
import { resolveRoute } from './routes.js'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import { LoadingIndicator, ErrorState } from '../components/common/Feedback.jsx'
import Hero from '../components/Hero.jsx'
import Programs from '../components/Programs.jsx'
import Tutors from '../components/Tutors.jsx'
import Reviews from '../components/Reviews.jsx'
import Contact from '../components/Contact.jsx'
import Signup from '../components/Signup.jsx'
import Login from '../components/Login.jsx'
import Catalog from '../components/Catalog.jsx'
import Dashboard from '../components/Dashboard.jsx'
import Instructor from '../components/Instructor.jsx'
import Admin from '../components/Admin.jsx'
import Account from '../components/Account.jsx'

export default function App() {
  const auth = useAuth()
  const route = resolveRoute(window.location.pathname, window.location.search)
  let page
  if (route === 'home') page = <><Hero /><Programs /><Tutors /><Reviews /><Contact /></>
  else if (route === 'catalog') page = <Catalog />
  else if (route === 'signup') page = <Signup />
  else if (route === 'login') page = <Login />
  else if (route === 'not-found') page = <section className="container"><h1>Page not found</h1><a href="/">Return home</a></section>
  else if (auth.status === 'loading') page = <LoadingIndicator>Loading your account?</LoadingIndicator>
  else if (route === 'recovery') page = <Account user={auth.user} recovery />
  else if (auth.status === 'error') page = <ErrorState message={auth.error} onRetry={auth.refreshProfile} />
  else if (!auth.user) page = <Login />
  else if (route === 'account') page = <Account user={auth.user} />
  else if (auth.profile.role === 'instructor') page = <Instructor user={auth.user} />
  else if (auth.profile.role === 'admin') page = <Admin user={auth.user} />
  else page = <Dashboard user={auth.user} />
  return <PublicLayout user={auth.user}>{page}</PublicLayout>
}
