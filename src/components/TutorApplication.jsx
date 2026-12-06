import { useRef, useState } from 'react'
import { useAuth } from '../app/AuthProvider.jsx'
import { supabase } from '../lib/supabase.js'
import AuthLayout from './layout/AuthLayout.jsx'
import PasswordInput from './common/PasswordInput.jsx'
import { ButtonLoader, LoadingIndicator, ErrorState } from './common/Feedback.jsx'
import ApplicantWorkspace from './ApplicantWorkspace.jsx'
import { createTutorDraft } from '../services/tutorApplications.js'

export default function TutorApplication() {
 const auth = useAuth()
 const [busy, setBusy] = useState(false)
 const submitting = useRef(false)
 const [confirmation, setConfirmation] = useState(false)
 const [error, setError] = useState('')
 const [password, setPassword] = useState('')
 async function submit(e) {
  e.preventDefault()
  if (submitting.current) return
  const form = new FormData(e.currentTarget)
  if (password.length < 8) { setError('Please choose a password with at least 8 characters.'); return }
  if (password !== form.get('confirm')) { setError('Passwords do not match.'); return }
  submitting.current = true; setBusy(true); setError('')
  try {
   const { data, error: failure } = await supabase.auth.signUp({ email: String(form.get('email')).trim(), password, options: { data: { full_name: String(form.get('name')).trim(), registration_intent: 'tutor' }, emailRedirectTo: `${window.location.origin}/tutor-application.html` } })
   if (failure) throw failure
   if (!data.session) setConfirmation(true)
  } catch (err) { setError(err.message || 'Unable to create your account. Please try again.') }
  finally { submitting.current = false; setBusy(false) }
 }
 if (auth.status === 'loading') return <LoadingIndicator>Loading your account...</LoadingIndicator>
 if (auth.status === 'error') return <ErrorState message={auth.error} onRetry={auth.refreshProfile} />
 if (auth.user && auth.profile.workspace === 'applicant') return <ApplicantWorkspace key={auth.user.id} user={auth.user} />
 if (auth.user) return <AuthLayout title="Apply to teach" subtitle="Start a tutor application from your account."><p>This creates a non-privileged tutor application.</p><button type="button" className="btn-portal-primary" disabled={busy} onClick={async () => { if (submitting.current) return; submitting.current = true; setBusy(true); setError(''); try { await createTutorDraft(auth.user.id, { contact_email: auth.user.email }); auth.refreshProfile() } catch (err) { setError(err.message) } finally { submitting.current = false; setBusy(false) } }}> {busy ? <ButtonLoader>Starting...</ButtonLoader> : 'Start application'} </button>{error && <p role="alert">{error}</p>}<p><a href="/dashboard.html">Return to your workspace</a></p></AuthLayout>
 return <AuthLayout title={confirmation ? 'Welcome to Empyrean!' : 'Create your tutor account'} subtitle={confirmation ? 'Check your email to continue.' : 'Create an account before starting your professional application.'} illustration="/images/recruitment/auth-tutor-signup-portrait.webp" headline="Inspire Minds. Shape Futures." description="Become part of a global community of passionate educators." benefits={['Teach with purpose.', 'Connect with learners globally.', 'Grow professionally.']}>
  {confirmation ? <div role="status"><p>If your address is eligible for registration, check your inbox for a confirmation link. After confirming, sign in and return to your tutor application.</p><p>Check your spam or junk folder if needed.</p><a href="/login.html">Sign in</a></div> : <form onSubmit={submit} className="auth-form">
   <div className="auth-input-group"><label htmlFor="tutor-name">Full name</label><div className="input-wrapper"><input id="tutor-name" name="name" autoComplete="name" required /></div></div>
   <div className="auth-input-group"><label htmlFor="tutor-email">Email address</label><div className="input-wrapper"><input id="tutor-email" name="email" type="email" autoComplete="email" required /></div></div>
   <div className="auth-input-group"><label htmlFor="tutor-password">Password</label><PasswordInput id="tutor-password" name="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" minLength={8} required /><small>{password.length < 8 ? 'Use at least 8 characters.' : /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password) ? 'Stronger password' : 'Add uppercase letters, numbers and symbols for a stronger password.'}</small></div>
   <div className="auth-input-group"><label htmlFor="tutor-confirm">Confirm password</label><PasswordInput id="tutor-confirm" name="confirm" autoComplete="new-password" required /></div>
   <label><input type="checkbox" required /> I have read the <a href="/privacy.html">privacy notice</a>.</label><label><input type="checkbox" required /> I understand that creating an account does not grant tutor access.</label>
   {error && <p role="alert" className="auth-message">{error}</p>}<button className="btn-portal-primary" disabled={busy}>{busy ? <ButtonLoader>Creating account...</ButtonLoader> : 'Create tutor account'}</button>
  </form>}
  <div className="auth-footer"><p>Already have an account? <a href="/login.html">Sign in</a></p></div>
 </AuthLayout>
}
