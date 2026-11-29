import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
export default function Login() {
 const [busy, setBusy] = useState(false)
 async function submit(e) { e.preventDefault(); setBusy(true); const form = new FormData(e.currentTarget); const { error } = await supabase.auth.signInWithPassword({ email: form.get('email'), password: form.get('password') }); if (error) { alert('Access Denied: ' + error.message); setBusy(false) } else window.location.href = '/dashboard.html' }
 return (

    <div className="auth-portal-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <img src="/Logo2.png" alt="Empyrean Logo" className="auth-logo" />
          <span className="auth-badge">Secure Access</span>
          <h2>Empyrean Portal</h2>
          <p>Global Learning & Management System</p>
        </div>

        <form id="login-form" onSubmit={submit} className="auth-form">
          <div className="auth-input-group">
            <label for="email">Email Address</label>
            <div className="input-wrapper">
              <i className="fas fa-envelope"></i>
              <input type="email" id="email" name="email" placeholder="e.g. name@global.com" required />
            </div>
          </div>

          <div className="auth-input-group">
            <label for="password">Password</label>
            <div className="input-wrapper">
              <i className="fas fa-lock"></i>
              <input type="password" id="password" name="password" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" disabled={busy} className="btn-portal-primary">
            <span>Sign In to Portal</span>
            <i className="fas fa-arrow-right"></i>
          </button>
        </form>

        <div className="auth-footer">
          <p>New to the platform? <a href="/signup.html">Create Student Account</a></p>
          <a href="#" className="forgot-pass">Forgot password?</a>
        </div>
      </div>
    </div>
  
 )
}
