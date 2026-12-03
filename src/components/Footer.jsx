import { useEffect, useRef } from 'react'
import BrandLogo from './common/BrandLogo.jsx'
import { contact } from '../config/site.js'

export default function Footer() {
  const footer = useRef(null)
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { footer.current?.classList.add('footer-visible'); observer.disconnect() }
    }, { threshold: 0.1 })
    observer.observe(footer.current)
    return () => observer.disconnect()
  }, [])
  return <footer ref={footer} className="footer"><div className="container"><div className="footer-grid">
    <div className="footer-col brand-info"><div className="footer-logo"><BrandLogo className="brand-mark" /><span className="logo-text brand-wordmark"><span className="brand-name">EMPYREAN</span><span className="brand-sub">GLOBAL ACADEMY</span></span></div><p className="footer-motto">Sic Parvis Magna<br />Greatness from small beginnings.</p><div className="footer-contact-main"><a href={`mailto:${contact.email}`}><i className="fas fa-envelope" aria-hidden="true"></i> {contact.email}</a><a href="tel:+2348106035676"><i className="fas fa-phone" aria-hidden="true"></i> +234 810 603 5676</a></div></div>
    <div className="footer-col"><h2 className="footer-title">Global Headquarters</h2><div className="hub-item"><span className="hub-label">United Kingdom</span><p>1 Savoy Hill, London, WC2R 0BP</p><a href="tel:+447781504529" className="hub-link">+44 7781 504529</a></div><div className="hub-item"><span className="hub-label">North America</span><p>New York, USA | Toronto, Canada</p><span className="status-badge">Satellite Support</span></div></div>
    <div className="footer-col"><h2 className="footer-title">Regional Operations</h2><div className="hub-item"><span className="hub-label">West Africa (Nigeria)</span><p>Lagos | Ibadan | Ogun State</p><a href="tel:+2348106035676" className="hub-link">+234 810 603 5676</a></div><div className="hub-item"><span className="hub-label">Ireland Support</span><p>Dublin, Ireland</p></div></div>
    <div className="footer-col"><h2 className="footer-title">Explore Empyrean</h2><ul className="footer-nav"><li><a href="/catalog.html">Programmes</a></li><li><a href="/about.html">About us</a></li><li><a href="/admissions.html">Admissions</a></li><li><a href="/contact.html">Contact</a></li><li><a href="/tutor-application.html">Join us as a tutor</a></li><li><a href="/login.html">Account access</a></li></ul><div className="footer-socials" aria-label="Social profiles are not yet available"><span className="social-icon" aria-hidden="true"><i className="fab fa-facebook-f"></i></span><span className="social-icon" aria-hidden="true"><i className="fab fa-instagram"></i></span><span className="social-icon" aria-hidden="true"><i className="fab fa-linkedin-in"></i></span></div></div>
  </div><div className="footer-bottom"><p>&copy; 2026 Empyrean Global Academy.</p><div className="footer-legal"><a href="/privacy.html">Privacy</a> <a href="/terms.html">Terms</a></div></div></div></footer>
}
