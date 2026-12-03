import { ButtonLoader } from './common/Feedback.jsx'
import PasswordInput from './common/PasswordInput.jsx'
import AuthLayout from './layout/AuthLayout.jsx'
import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'

function SignupConfirmation() {
  const heading = useRef(null)
  useEffect(() => { heading.current?.focus() }, [])
  return <section className="signup-welcome-page"><div className="signup-welcome-card" role="status" aria-live="polite">
    <img className="signup-welcome-art" src="/email-graphics/email-hero.jpg" alt="" />
    <div className="signup-welcome-content"><span className="signup-welcome-icon" aria-hidden="true"><i className="fas fa-envelope-open-text"></i></span>
      <span className="signup-welcome-label">Your learning journey begins</span><h1 ref={heading} tabIndex={-1}>Welcome to Empyrean!</h1>
      <p className="signup-welcome-lead">You're one step closer to exploring a world of learning and possibilities.</p>
      <div className="signup-welcome-instructions"><h2>Check your email</h2><p>If your address is eligible for registration, check your inbox for a confirmation link. Open the link to confirm your email, then sign in.</p><p>Can't find it? Check your spam or junk folder too.</p></div>
      <div className="signup-welcome-actions"><a className="signup-welcome-button" href="/login.html">Go to sign in <i className="fas fa-arrow-right" aria-hidden="true"></i></a><a href="/contact.html">Need help?</a></div>
    </div>
  </div></section>
}

export default function Signup() {
  const [busy, setBusy] = useState(false)
  const [confirmation, setConfirmation] = useState(false)
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try {
      const { data, error: signupError } = await supabase.auth.signUp({ email: String(form.get('email')).trim(), password: String(form.get('password')), options: { data: { full_name: String(form.get('full_name')).trim() }, emailRedirectTo: `${window.location.origin}/dashboard.html` } })
      if (signupError) throw signupError
      if (data.session) window.location.assign('/dashboard.html')
      else setConfirmation(true)
    } catch (err) { setError(err.message || 'Unable to create your account. Please try again.') }
    finally { setBusy(false) }
  }
  if (confirmation) return <SignupConfirmation />
  return <AuthLayout illustration="/images/auth-student-signup.webp" title="Create Account" subtitle="Join our global community of learners.">
    <form onSubmit={submit} className="auth-form"><div className="auth-input-group"><label htmlFor="full-name">Full Name</label><div className="input-wrapper"><i className="fas fa-user" aria-hidden="true"></i><input id="full-name" name="full_name" autoComplete="name" required /></div></div><div className="auth-input-group"><label htmlFor="email">Email Address</label><div className="input-wrapper"><i className="fas fa-envelope" aria-hidden="true"></i><input type="email" id="email" name="email" autoComplete="email" required /></div></div><div className="auth-input-group"><label htmlFor="password">Create Password</label><PasswordInput id="password" name="password" autoComplete="new-password" minLength={6} required /></div>{error && <p role="alert" className="auth-message">{error}</p>}<button type="submit" disabled={busy} className="btn-portal-primary">{busy ? <ButtonLoader>Creating account...</ButtonLoader> : 'Create My Account'}</button></form><div className="auth-footer"><p>Already have an account? <a href="/login.html">Login here</a></p><p>Interested in teaching? <a href="/tutor-application.html">Join us as a tutor</a></p></div></AuthLayout>
}
