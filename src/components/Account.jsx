import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Account({ user, recovery = false }) {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function update(e, field) {
    e.preventDefault()
    const value = String(new FormData(e.currentTarget).get(field)).trim()
    setBusy(true); setMessage('')
    try {
      const options = field === 'email' ? { emailRedirectTo: `${window.location.origin}/dashboard.html` } : undefined
      const { error } = await supabase.auth.updateUser({ [field]: value }, options)
      if (error) throw error
      setMessage(field === 'email' ? 'Check your email for confirmation instructions.' : 'Your password has been updated.')
      e.target.reset()
    } catch (error) { setMessage(error.message || 'Unable to update your account.') }
    finally { setBusy(false) }
  }
  if (!user) return <div className="auth-portal-wrapper"><div className="auth-card"><h2>Account link unavailable</h2><p>Sign in or request a new password reset link.</p><a href="/login.html">Go to login</a></div></div>
  return <div className="auth-portal-wrapper"><div className="auth-card"><h2>{recovery ? 'Set your password' : 'Account settings'}</h2><p>{user.email}</p>{message && <p className="auth-message" role="status">{message}</p>}<form className="auth-form" onSubmit={e => update(e, 'password')}><div className="auth-input-group"><label htmlFor="new-password">New password</label><div className="input-wrapper"><i className="fas fa-lock" aria-hidden="true"></i><input id="new-password" name="password" type="password" autoComplete="new-password" minLength={6} required /></div></div><button className="btn-portal-primary" disabled={busy}>Update password</button></form>{!recovery && <form className="auth-form" onSubmit={e => update(e, 'email')}><div className="auth-input-group"><label htmlFor="new-email">New email address</label><div className="input-wrapper"><i className="fas fa-envelope" aria-hidden="true"></i><input id="new-email" name="email" type="email" autoComplete="email" required /></div></div><button className="btn-portal-primary" disabled={busy}>Request email change</button></form>}<p><a href="/dashboard.html">Go to dashboard</a></p></div></div>
}
