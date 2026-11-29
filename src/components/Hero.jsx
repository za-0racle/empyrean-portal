export default function Hero() {
  return (

    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge-wrapper">
            <span className="motto-badge">SIC PARVIS MAGNA</span>
          </div>
          <h1 className="hero-title">
            Empowering Young Minds for <br />
            <span className="highlight">Global Excellence</span>
          </h1>
          <p className="hero-description">
            Premium UK-Standard tutoring for K-12, GCSE, IGCSE, and Coding. 
            Customized learning paths for students aged 8–18, worldwide.
          </p>
          <div className="hero-btns">
            <a href="/catalog.html" className="btn-hero-primary">Enroll Now</a>
            <a href="#programs" className="btn-hero-secondary">Explore Programs</a>
          </div>
        </div>
      </div>
    </section>
  
  )
}
