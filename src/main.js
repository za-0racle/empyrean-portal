import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/style.css'
import { supabase } from './lib/supabase.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Programs from './components/Programs.jsx'
import Tutors from './components/Tutors.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Signup from './components/Signup.jsx'
import Login from './components/Login.jsx'
import Catalog from './components/Catalog.jsx'
import Dashboard from './components/Dashboard.jsx'
import Instructor from './components/Instructor.jsx'
import Admin from './components/Admin.jsx'
import Account from './components/Account.jsx'

function App() {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState('guest')
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    let active = true
    let latest = 0
    async function updateUser(nextUser) {
      const request = ++latest
      setAuthReady(false)
      let nextRole = 'guest'
      if (nextUser) {
        const { data, error } = await supabase.from('profiles').select('role').eq('id', nextUser.id).maybeSingle()
        if (error) console.warn('Profile fetch error:', error.message)
        nextRole = data?.role || 'student'
      }
      if (active && request === latest) { setUser(nextUser); setRole(nextRole); setAuthReady(true) }
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(() => { if (active) updateUser(session?.user || null) }, 0)
    })
    return () => { active = false; subscription.unsubscribe() }
  }, [])

  const path = window.location.pathname
  let page = null
  if (authReady) {
    if (new URLSearchParams(window.location.search).has('reset')) page = React.createElement(Account, { user, recovery: true })
    else if (new URLSearchParams(window.location.search).has('account')) page = React.createElement(Account, { user })
    else if (path.includes('signup')) page = React.createElement(Signup)
    else if (path.includes('login')) page = React.createElement(Login)
    else if (path.includes('catalog')) page = React.createElement(Catalog)
    else if (path.includes('dashboard') || path.includes('instructor') || path.includes('admin')) page = user ? React.createElement(role === 'instructor' ? Instructor : role === 'admin' ? Admin : Dashboard, { user }) : React.createElement(Login)
    else page = React.createElement(React.Fragment, null, ...[Hero, Programs, Tutors, Reviews, Contact].map(Component => React.createElement(Component, { key: Component.name })))
  }
  return React.createElement(React.Fragment, null,
    React.createElement(Navbar, { user }),
    React.createElement('main', { id: 'app' }, page),
    React.createElement(Footer),
    React.createElement('a', { href: 'https://wa.me/447781504529', className: 'whatsapp-float', target: '_blank', rel: 'noopener noreferrer' },
      React.createElement('div', { className: 'wa-content' },
        React.createElement('span', { className: 'wa-text' }, 'Chat with an Expert'),
        React.createElement('i', { className: 'fab fa-whatsapp' })))
  )
}

createRoot(document.getElementById('root')).render(React.createElement(App))
