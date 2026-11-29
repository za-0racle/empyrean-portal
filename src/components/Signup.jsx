import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
export default function Signup() {
 const [busy, setBusy] = useState(false)
 async function submit(e) { e.preventDefault(); setBusy(true); const form = new FormData(e.currentTarget); const { error } = await supabase.auth.signUp({ email: form.get('email'), password: form.get('password'), options: { data: { full_name: form.get('full_name') } } }); if (error) { alert('Registration Error: ' + error.message); setBusy(false) } else { alert('Welcome to Empyrean! Please check your email to verify your account.'); window.location.href = '/login.html' } }
 return (

    <div className="auth-portal-wrapper">
      <div className="auth-card">
        
        <div className="auth-header">
          <img src="/Logo2.png" alt="Empyrean Logo" className="auth-logo" />
          <span className="auth-badge">Start Your Journey</span>
          <h2>Create Account</h2>
          <p>Join our global community of learners.</p>
        </div>

        <form id="signup-form" onSubmit={submit} className="auth-form">
          
          <div className="auth-input-group">
            <label for="full-name">Full Name</label>
            <div className="input-wrapper">
              <i className="fas fa-user"></i>
              <input type="text" id="full-name" name="full_name" placeholder="John Doe" required />
            </div>
          </div>

          <div className="auth-input-group">
            <label for="email">Email Address</label>
            <div className="input-wrapper">
              <i className="fas fa-envelope"></i>
              <input type="email" id="email" name="email" placeholder="name@global.com" required />
            </div>
          </div>

          <div className="auth-input-group">
            <label for="password">Create Password</label>
            <div className="input-wrapper">
              <i className="fas fa-lock"></i>
              <input type="password" id="password" name="password" placeholder="Min. 6 characters" required />
            </div>
          </div>

          <button type="submit" disabled={busy} className="btn-portal-primary">
            <span>Create My Account</span>
            <i className="fas fa-user-plus"></i>
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <a href="/login.html">Login here</a></p>
        </div>
      </div>
    </div>
  
 )
}
