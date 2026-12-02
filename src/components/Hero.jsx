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
          <p className="hero-description">Explore academic support, examination preparation and technology learning, and talk to us about your needs.</p>
          <div className="hero-btns">
            <a href="/admissions.html" className="btn-hero-primary">Enquire about learning</a>
            <a href="#programs" className="btn-hero-secondary">Explore Programs</a>
          </div>
        </div>
      </div>
    </section>
  
  )
}
