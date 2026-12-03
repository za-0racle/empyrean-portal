export default function Hero() {
  return (

    <section className="hero">
      <div className="hero-overlay"></div><div className="hero-student"><img src="/student-hero-cutout.png" alt="Student learning on a laptop" fetchPriority="high" /></div><div className="hero-landscape" aria-hidden="true"><span className="hero-cloud cloud-one"></span><span className="hero-cloud cloud-two"></span><span className="hero-hill hill-one"></span><span className="hero-hill hill-two"></span><i className="fas fa-lightbulb hero-bulb"></i><i className="fas fa-book-open hero-book"></i></div><div className="hero-doodles" aria-hidden="true"><i className="fas fa-star"></i><i className="fas fa-paper-plane"></i><i className="fas fa-sparkles"></i></div>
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
            <a href="/admissions.html" className="btn-hero-primary">Enquire about learning <i className="fas fa-arrow-right" aria-hidden="true"></i></a>
            <a href="#programs" className="btn-hero-secondary"><i className="fas fa-book-open" aria-hidden="true"></i> Explore programmes</a>
          </div>
        </div>
      </div>
    </section>
  
  )
}
