export default function Contact() {
 function submit(e) {
   e.preventDefault()
   const data = new FormData(e.currentTarget)
   const message = `Hello, I would like to enquire about Empyrean.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nLocation: ${data.get('location')}\nProgram: ${data.get('program')}\n\nLearning goals: ${data.get('message') || 'Not provided'}`
   const destination = data.get('contact_method') === 'Email'
     ? `mailto:hello@empyreanglobalacademy.com?subject=${encodeURIComponent('Admissions inquiry')}&body=${encodeURIComponent(message)}`
     : `https://wa.me/447781504529?text=${encodeURIComponent(message)}`
   window.location.href = destination
 }
 return (

    <section id="contact" className="contact-section">
      <div className="container contact-container">
        
        
        <div className="contact-form-wrapper">
          <div className="form-header">
            <h2 className="vibrant-title">Start the Journey</h2>
            <p>Speak with our admissions team about your child's future.</p>
          </div>

          <p className="contact-note">We’ll open your chosen app with a draft for you to review and send.</p>
          <form id="admissions-form" onSubmit={submit}>
            <div className="form-grid">
              <div className="auth-input-group">
                <label htmlFor="contact-name">Parent Full Name</label>
                <div className="input-wrapper">
                  <i className="fas fa-user"></i>
                  <input id="contact-name" type="text" name="name" placeholder="Enter name" required />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="contact-email">Email Address</label>
                <div className="input-wrapper">
                  <i className="fas fa-envelope"></i>
                  <input id="contact-email" type="email" name="email" placeholder="email@example.com" required />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="contact-location">Location / Country</label>
                <div className="input-wrapper">
                  <i className="fas fa-globe"></i>
                  <select id="contact-location" name="location" required>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Nigeria">Nigeria</option>
                    <option value="Canada">Canada</option>
                    <option value="USA">United States</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="contact-program">Program of Interest</label>
                <div className="input-wrapper">
                  <i className="fas fa-graduation-cap"></i>
                  <select id="contact-program" name="program" required>
                    <option value="Coding">Coding & AI</option>
                    <option value="GCSE">GCSE/IGCSE Prep</option>
                    <option value="K-12">K-12 Core Essentials</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="auth-input-group">
              <label>How should we contact you?</label>
              <div className="contact-method-group">
                <label className="radio-label">
                  <input type="radio" name="contact_method" value="WhatsApp" defaultChecked />
                  <span><i className="fab fa-whatsapp"></i> WhatsApp</span>
                </label>
                <label className="radio-label">
                  <input type="radio" name="contact_method" value="Email" />
                  <span><i className="fas fa-envelope"></i> Email</span>
                </label>
              </div>
            </div>

            <div className="auth-input-group">
              <label htmlFor="contact-message">Learning Goals / Message</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="Tell us about your student..."></textarea>
            </div>

            <button type="submit" className="btn-portal-primary" id="form-submit-btn">
              <span>Prepare Inquiry</span>
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>

          
        </div>

        
        <div className="contact-trust-sidebar">
          <div className="trust-card">
            <h4>Why Empyrean?</h4>
            <ul className="trust-list">
              <li>
                <i className="fas fa-certificate"></i>
                <div>
                  <strong>UK Standard Curriculum</strong>
                  <p>Materials aligned with top-tier international standards.</p>
                </div>
              </li>
              <li>
                <i className="fas fa-user-check"></i>
                <div>
                  <strong>Vetted Educators</strong>
                  <p>All instructors pass rigorous academic and safety checks.</p>
                </div>
              </li>
              <li>
                <i className="fas fa-bolt"></i>
                <div>
                  <strong>Immediate Start</strong>
                  <p>Enroll today and begin the journey to greatness.</p>
                </div>
              </li>
            </ul>
            
            <div className="direct-contact">
              <p>Prefer to call?</p>
              <a href="tel:+447781504529" className="phone-link">+44 7781 504529</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  
 )
}
