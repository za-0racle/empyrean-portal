import { useState } from 'react'
import { useAuth } from '../../app/AuthProvider.jsx'
import { portalNavigation } from '../../config/site.js'
import BrandLogo from '../common/BrandLogo.jsx'
const adminGroups = {
  People: ['Learners', 'Instructors', 'Applications'],
  'Academic management': ['Programmes', 'Classes and schedules', 'Enrolments', 'Assessments', 'Attendance'],
  Operations: ['Finance', 'Communications', 'Reports and analytics'],
  System: ['User management', 'Settings', 'Audit logs'],
}
export default function PortalLayout({ role, title, children }) {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { signOut, user } = useAuth()
  async function logout() { if (busy) return; setBusy(true); try { const { error } = await signOut(); if (error) throw error; window.location.assign('/login.html') } catch { setError('Unable to sign out. Please try again.') } finally { setBusy(false) } }
  const links = portalNavigation[role] || []
  const initials = (user?.user_metadata?.full_name || user?.email || 'U').trim().slice(0, 1).toUpperCase()
  return <div className={`portal-layout ${collapsed ? 'sidebar-collapsed' : ''}`}><aside className={open ? "portal-sidebar drawer-open" : "portal-sidebar"}><div className="portal-brand"><BrandLogo className="portal-brand-mark" /><span>Empyrean Global Academy</span></div><button type="button" className="portal-collapse" onClick={() => setCollapsed(!collapsed)} aria-expanded={!collapsed} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}><i className={collapsed ? "fas fa-angles-right" : "fas fa-angles-left"} aria-hidden="true"></i></button><button type="button" className="portal-menu-toggle" aria-expanded={open} aria-controls="portal-navigation" onClick={() => setOpen(!open)}>{open ? 'Close portal menu' : 'Open portal menu'}</button><nav id="portal-navigation" aria-label={`${role} portal navigation`} className={open ? 'portal-nav is-open' : 'portal-nav'}><span className="portal-nav-label">Workspace</span>{links.map(link => <a key={link.href} href={link.href} aria-current={link.label === 'Overview' && !new URLSearchParams(window.location.search).has('section') ? 'page' : undefined} title={link.label}><i className="fas fa-house" aria-hidden="true"></i><span>{link.label}</span></a>)}{role === 'admin' && <a href="/admin.html?section=courses" aria-current={new URLSearchParams(window.location.search).get('section') === 'courses' ? 'page' : undefined}><i className="fas fa-book-open" aria-hidden="true"></i><span>Courses</span></a>}{role === 'admin' && Object.entries(adminGroups).map(([group, items]) => <details className="portal-planned" key={group}><summary>{group}</summary><ul>{items.map(item => <li key={item}>{item} <small>Planned</small></li>)}</ul></details>)}<a href="/dashboard.html?account=1" title="Account settings"><i className="fas fa-gear" aria-hidden="true"></i><span>Account settings</span></a><button type="button" onClick={logout} disabled={busy}>{busy ? 'Signing out...' : 'Sign out'}</button></nav>{error && <p role="alert">{error}</p>}</aside><div className="portal-content"><header className="portal-header"><button type="button" className="portal-top-toggle" aria-label="Toggle portal navigation" aria-expanded={open} aria-controls="portal-navigation" onClick={() => { if (window.matchMedia("(max-width: 768px)").matches) setOpen(!open); else setCollapsed(!collapsed) }}><i className="fas fa-bars" aria-hidden="true"></i></button><div><p className="portal-breadcrumb">Workspace / Overview</p><h1>{title}</h1></div><details className="portal-profile"><summary><span className="portal-avatar">{initials}</span><span>My account</span><i className="fas fa-chevron-down" aria-hidden="true"></i></summary><a href="/dashboard.html?account=1">Account settings</a><button type="button" onClick={logout} disabled={busy}>{busy ? 'Signing out...' : 'Sign out'}</button></details></header>{children}</div></div>
}
