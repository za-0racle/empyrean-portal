import { useState } from 'react'
import { useAuth } from '../../app/AuthProvider.jsx'
import { portalNavigation } from '../../config/site.js'
export default function PortalLayout({ role, title, children }) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const { signOut } = useAuth()
  async function logout() { try { const { error } = await signOut(); if (error) throw error; window.location.assign('/login.html') } catch { setError('Unable to sign out. Please try again.') } }
  const links = portalNavigation[role] || []
  return <div className="portal-layout"><aside className="portal-sidebar"><button type="button" className="portal-menu-toggle" aria-expanded={open} aria-controls="portal-navigation" onClick={() => setOpen(!open)}>Portal menu</button><nav id="portal-navigation" aria-label={`${role} portal navigation`} className={open ? 'portal-nav is-open' : 'portal-nav'}>{links.map(link => <a key={link.href} href={link.href} aria-current={link.label === 'Overview' ? 'page' : undefined}>{link.label}</a>)}<a href="/dashboard.html?account=1">Account settings</a><button type="button" onClick={logout}>Sign out</button></nav>{error && <p role="alert">{error}</p>}</aside><div className="portal-content"><header className="portal-header"><h1>{title}</h1></header>{children}</div></div>
}
