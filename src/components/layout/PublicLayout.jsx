import { contact } from '../../config/site.js'
import Navbar from '../Navbar.jsx'
import Footer from '../Footer.jsx'
import ErrorBoundary from '../common/ErrorBoundary.jsx'
export default function PublicLayout({ user, children }) {
  return <><Navbar user={user} /><main id="app"><ErrorBoundary>{children}</ErrorBoundary></main><Footer /><a href={contact.whatsapp} className="whatsapp-float" aria-label="Chat with Empyrean on WhatsApp" target="_blank" rel="noopener noreferrer"><div className="wa-content"><span className="wa-text">Chat with an Expert</span><i className="fab fa-whatsapp" aria-hidden="true" /></div></a></>
}
