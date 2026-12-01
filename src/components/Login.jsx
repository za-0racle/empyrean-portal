import { useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Login() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [resetMode, setResetMode] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true); setMessage('')
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: String(form.get('email')).trim(), password: String(form.get('password')) })
      if (error) throw error
      window.location.assign('/dashboard.html')
    } catch (error) { setMessage(error.message || 'Unable to sign in. Please try again.') }
    finally { setBusy(false) }
  }
  async function requestReset(e) {
    e.preventDefault(); setBusy(true); setMessage('')
    try { const { error } = await supabase.auth.resetPasswordForEmail(resetEmail.trim(), { redirectTo: `${window.location.origin}/login.html?reset=1` }); if (error) throw error; setMessage('If an account exists for that address, check your email for a reset link.') }
    catch (error) { setMessage(error.message || 'Unable to request a reset.') }
    finally { setBusy(false) }
  }
  if (resetMode) return <div className="auth-portal-wrapper"><div className="auth-card"><h2>Reset password</h2><p>Enter your account email to request a reset link.</p><form className="auth-form" onSubmit={requestReset}><div className="auth-input-group"><label htmlFor="reset-email">Email address</label><div className="input-wrapper"><input id="reset-email" type="email" value={resetEmail} onChange={e => setResetEmail(e.target.value)} required /></div></div>{message && <p className="auth-message" role="status">{message}</p>}<button className="btn-portal-primary" disabled={busy}>Send reset link</button></form><button type="button" onClick={() => { setResetMode(false); setMessage('') }}>Back to sign in</button></div></div>
  return <div className="auth-portal-wrapper"><div className="auth-card"><div className="auth-header"><img src="/Logo2.png" alt="Empyrean Logo" className="auth-logo" /><span className="auth-badge">Secure Access</span><h2>Empyrean Portal</h2><p>Global Learning & Management System</p></div>
    <form onSubmit={submit} className="auth-form"><div className="auth-input-group"><label htmlFor="email">Email Address</label><div className="input-wrapper"><i className="fas fa-envelope" aria-hidden="true"></i><input type="email" id="email" name="email" autoComplete="email" required /></div></div><div className="auth-input-group"><label htmlFor="password">Password</label><div className="input-wrapper"><i className="fas fa-lock" aria-hidden="true"></i><input type="password" id="password" name="password" autoComplete="current-password" required /></div></div>{message && <p role="alert" className="auth-message">{message}</p>}<button type="submit" disabled={busy} className="btn-portal-primary">{busy ? 'Signing in…' : 'Sign In to Portal'}</button></form>
    <div className="auth-footer"><button type="button" onClick={() => { setResetMode(true); setMessage('') }}>Forgot password?</button><p>New to the platform? <a href="/signup.html">Create Student Account</a></p></div></div></div>
}
