import BrandLogo from './common/BrandLogo.jsx'
export default function Footer() {
  return (

    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          
          <div className="footer-col brand-info">
            <div className="footer-logo">
              <BrandLogo className="brand-mark" />
              <span className="brand-name-foot">Empyrean Edu Consult</span>
            </div>
            <p className="footer-motto">"Sic Parvis Magna"<br />Greatness from small beginnings.</p>
            <div className="footer-contact-main">
              <a href="mailto:hello@empyreanglobalacademy.com"><i className="fas fa-envelope"></i> hello@empyreanglobalacademy.com</a>
              <a href="tel:+2348106035676"><i className="fas fa-phone"></i> +234 810 603 5676</a>
            </div>
          </div>

          
          <div className="footer-col"><h4 className="footer-title">Learning</h4><ul className="footer-nav"><li><a href="/catalog.html">Programmes</a></li><li><a href="/learning-centre.html">Learning support</a></li><li><a href="/services.html">Services</a></li></ul></div>
          <div className="footer-col"><h4 className="footer-title">Get started</h4><ul className="footer-nav"><li><a href="/admissions.html">Admissions</a></li><li><a href="/contact.html">Contact</a></li><li><a href="/faq.html">Frequently asked questions</a></li></ul></div>

          <div className="footer-col last-col">
            <h4 className="footer-title">Explore Portal</h4>
            <ul className="footer-nav">
              <li><a href="/">Home</a></li>
              <li><a href="/about.html">About us</a></li><li><a href="/catalog.html">Programmes</a></li><li><a href="/admissions.html">Admissions</a></li><li><a href="/faq.html">Frequently asked questions</a></li><li><a href="/contact.html">Contact</a></li>
              <li><a href="/dashboard.html" className="highlight-link">Student Portal</a></li>
            </ul>

          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 Empyrean Edu Consult. Built for Global Excellence.</p>

        </div>
      </div>
    </footer>
  
  )
}
