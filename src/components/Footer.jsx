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

          
          <div className="footer-col">
            <h4 className="footer-title">Locations</h4>
            <div className="hub-item">
              <span className="hub-label">United Kingdom</span>
              <p>1 Savoy Hill, London, WC2R 0BP</p>
              <a href="tel:+447781504529" className="hub-link">+44 7781 504529</a>
            </div>
            <div className="hub-item">
              <span className="hub-label">North America</span>
              <p>New York, USA | Toronto, Canada</p>
              <span className="status-badge">Satellite Support</span>
            </div>
          </div>

          
          <div className="footer-col">
            <h4 className="footer-title">Regional information</h4>
            <div className="hub-item">
              <span className="hub-label">West Africa (Nigeria)</span>
              <p>Lagos | Ibadan | Ogun State</p>
              <a href="tel:+2348106035676" className="hub-link">+234 810 603 5676</a>
            </div>
            <div className="hub-item">
              <span className="hub-label">Ireland Support</span>
              <p>Dublin, Ireland</p>
            </div>
          </div>

          
          <div className="footer-col last-col">
            <h4 className="footer-title">Explore Portal</h4>
            <ul className="footer-nav">
              <li><a href="/">Home</a></li>
              <li><a href="/catalog.html">Course Catalog</a></li>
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
