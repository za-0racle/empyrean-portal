import { publicNavigation } from '../config/publicContent.js'
import BrandLogo from './common/BrandLogo.jsx'
import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
export default function Navbar({ user }) {
  const [open, setOpen] = useState(false)
  async function logout() { const { error } = await supabase.auth.signOut(); if (error) alert('Logout failed: ' + error.message); else window.location.href = '/index.html' }
  return <nav className="navbar"><div className="container main-nav-container"><div className="logo"><a href="/"><BrandLogo className="brand-mark" /><div className="logo-text"><span className="brand-name">EMPYREAN</span><span className="brand-sub">EDU CONSULT</span></div></a></div><ul className={'nav-links' + (open ? ' active' : '')} id="nav-menu">{publicNavigation.map(link => <li key={link.href}><a href={link.href} aria-current={window.location.pathname === link.href ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</a></li>)}{user ? <><li><a href="/dashboard.html">Dashboard</a></li><li><a href="/dashboard.html?account=1">Account</a></li><li><button onClick={logout} className="logout-link-btn">Logout</button></li></> : <><li><a href="/login.html">Login</a></li><li><a href="/admissions.html" className="portal-btn">Admissions</a></li></>}</ul><button type="button" aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav-menu" className={'hamburger' + (open ? ' is-active' : '')} onClick={() => setOpen(!open)}><span className="bar"></span><span className="bar"></span><span className="bar"></span></button></div><div className={'nav-overlay' + (open ? ' active' : '')} onClick={() => setOpen(false)}></div></nav>
}
