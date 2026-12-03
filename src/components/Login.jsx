import { ButtonLoader } from './common/Feedback.jsx'
import PasswordInput from './common/PasswordInput.jsx'
import AuthLayout from './layout/AuthLayout.jsx'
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
  if (resetMode) return <AuthLayout illustration="/images/auth-password-recovery.webp" title="Reset password" subtitle="Enter your account email to request a reset link."><form className="auth-form" onSubmit={requestReset}><div className="auth-input-group"><label htmlFor="reset-email">Email address</label><div className="input-wrapper"><input id="reset-email" type="email" value={resetEmail} onChange={e => setResetEmail(e.target.value)} required /></div></div>{message && <p className="auth-message" role="status">{message}</p>}<button className="btn-portal-primary" disabled={busy}>{busy ? <ButtonLoader>Sending...</ButtonLoader> : 'Send reset link'}</button></form><button type="button" onClick={() => { setResetMode(false); setMessage('') }}>Back to sign in</button></AuthLayout>
  return <AuthLayout title="Welcome Back" subtitle="Global Learning & Management System">
    <form onSubmit={submit} className="auth-form"><div className="auth-input-group"><label htmlFor="email">Email Address</label><div className="input-wrapper"><i className="fas fa-envelope" aria-hidden="true"></i><input type="email" id="email" name="email" autoComplete="email" required /></div></div><div className="auth-input-group"><label htmlFor="password">Password</label><PasswordInput id="password" name="password" autoComplete="current-password" required /></div>{message && <p role="alert" className="auth-message">{message}</p>}<button type="submit" disabled={busy} className="btn-portal-primary">{busy ? <ButtonLoader>Signing in...</ButtonLoader> : 'Sign In to Portal'}</button></form>
    <div className="auth-footer"><button type="button" onClick={() => { setResetMode(true); setMessage('') }}>Forgot password?</button><p>New to the platform? <a href="/signup.html">Create Student Account</a></p><p>Interested in teaching? <a href="/tutor-application.html">Join us as a tutor</a></p></div></AuthLayout>
}
