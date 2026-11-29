export default function Tutors() {
  return (

    <section id="tutors" className="tutors-section">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Expert Faculty</span>
          <h2 className="vibrant-title">Meet Our Lead Educators</h2>
          <p>Vetted professionals dedicated to nurturing the next generation of global leaders.</p>
        </div>

        <div className="tutor-slider" id="tutor-slider">
          
          <div className="tutor-card">
            <div className="tutor-image">
              <img src="/Tutor3.jpg" alt="Oluranti Akintunde" />
            </div>
            <div className="tutor-info">
              <span className="tutor-badge">CEO & Founder</span>
              <h3>Oluranti Akintunde</h3>
              <p className="specialty">GCSE English Specialist</p>
              <p className="bio">12+ years pioneering learning strategies that consistently deliver Grade 9 results.</p>
              <div className="tutor-social">
                <a href="#"><i className="fab fa-linkedin"></i></a>
                <a href="#"><i className="fas fa-envelope"></i></a>
              </div>
            </div>
          </div>

          
          <div className="tutor-card">
            <div className="tutor-image">
              <img src="/khaleed.jpg" alt="Khaleed Adedokun" />
            </div>
            <div className="tutor-info">
              <span className="tutor-badge">Coding Instructor</span>
              <h3>Khaleed O. Adedokun</h3>
              <p className="specialty">STEAM & Robotics Educator</p>
              <p className="bio">Teaches complex logic, Python, Javascript, Block Coding and Generative AI mastery.</p>
              <div className="tutor-social">
                <a href="#"><i className="fab fa-github"></i></a>
                <a href="#"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
          </div>

          
          <div className="tutor-card">
            <div className="tutor-image">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500" alt="Kalu Gift" />
            </div>
            <div className="tutor-info">
              <span className="tutor-badge">Educator</span>
              <h3>Kalu Gift</h3>
              <p className="specialty">Science & Research</p>
              <p className="bio">Expert in Physics and Chemistry, fostering a deep love for scientific inquiry.</p>
              <div className="tutor-social">
                <a href="#"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
          </div>

          <div className="tutor-card">
            <div className="tutor-image">
              <img src="/Tutor4.jpg" alt="Miss Iyanuoluwa Awomeju" />
            </div>
            <div className="tutor-info">
              <span className="tutor-badge">Virtual Administrative Assistant</span>
              <h3>Miss Iyanuoluwa Awomeju</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  
  )
}
