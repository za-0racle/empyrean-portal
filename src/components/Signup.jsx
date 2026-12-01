import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Signup() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true); setMessage(''); setError('')
    try {
      const { data, error: signupError } = await supabase.auth.signUp({ email: String(form.get('email')).trim(), password: String(form.get('password')), options: { data: { full_name: String(form.get('full_name')).trim() }, emailRedirectTo: `${window.location.origin}/dashboard.html` } })
      if (signupError) throw signupError
      if (data.session) window.location.assign('/dashboard.html')
      else setMessage('If this address can be registered, check your email for a confirmation link, then sign in.')
    } catch (err) { setError(err.message || 'Unable to create your account. Please try again.') }
    finally { setBusy(false) }
  }
  return <div className="auth-portal-wrapper"><div className="auth-card"><div className="auth-header"><img src="/Logo2.png" alt="Empyrean Logo" className="auth-logo" /><span className="auth-badge">Start Your Journey</span><h2>Create Account</h2><p>Join our global community of learners.</p></div>
    <form onSubmit={submit} className="auth-form"><div className="auth-input-group"><label htmlFor="full-name">Full Name</label><div className="input-wrapper"><i className="fas fa-user" aria-hidden="true"></i><input id="full-name" name="full_name" autoComplete="name" required /></div></div><div className="auth-input-group"><label htmlFor="email">Email Address</label><div className="input-wrapper"><i className="fas fa-envelope" aria-hidden="true"></i><input type="email" id="email" name="email" autoComplete="email" required /></div></div><div className="auth-input-group"><label htmlFor="password">Create Password</label><div className="input-wrapper"><i className="fas fa-lock" aria-hidden="true"></i><input type="password" id="password" name="password" autoComplete="new-password" minLength={6} required /></div></div>{error && <p role="alert" className="auth-message">{error}</p>}{message && <p role="status" className="auth-message">{message}</p>}<button type="submit" disabled={busy} className="btn-portal-primary">{busy ? 'Creating account…' : 'Create My Account'}</button></form><div className="auth-footer"><p>Already have an account? <a href="/login.html">Login here</a></p></div></div></div>
}
