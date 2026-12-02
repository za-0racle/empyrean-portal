export default function Programs() {
  return (

    <section id="programs" className="programs-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Our Learning Paths</span>
          <h2 className="vibrant-title">Specialized Programs</h2>
          <p>Curated curriculums designed to challenge and inspire students aged 8–18.</p>
        </div>

        <div className="program-grid">
          
          <div className="program-card">
            <div className="card-icon"><i className="fas fa-apple-alt"></i></div>
            <div className="card-content">
              <h3>K-12 Core Essentials</h3>
              <p>English, Maths, and Science tutoring for primary and secondary learners.</p>
              <div className="card-meta">
                <span><i className="fas fa-signal"></i> All Levels</span>
                <span><i className="fas fa-users"></i> 500+ Students</span>
              </div>
              <a href="/catalog.html" className="btn-text">Explore courses <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>

          
          <div className="program-card featured">
            <div className="card-icon"><i className="fas fa-code"></i></div>
            <div className="card-content">
              <h3>Coding for Kids</h3>
              <p>Master Python, Web Dev, AI, and Logic. Building the tech leaders of tomorrow.</p>
              <div className="card-meta">
                <span><i className="fas fa-laptop-code"></i> Ages 8-16</span>
                <span><i className="fas fa-star"></i> Bestseller</span>
              </div>
              <a href="/catalog.html" className="btn-text">Explore courses <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>

          
          <div className="program-card">
            <div className="card-icon"><i className="fas fa-graduation-cap"></i></div>
            <div className="card-content">
              <h3>GCSE/IGCSE Prep</h3>
              <p>Focused intensive coaching to ensure Grade 9 results in core subjects.</p>
              <div className="card-meta">
                <span><i className="fas fa-book-open"></i> Exam Prep</span>
                <span><i className="fas fa-clock"></i> 12 Weeks</span>
              </div>
              <a href="/catalog.html" className="btn-text">Explore courses <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  
  )
}
