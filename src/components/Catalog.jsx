import { allCourses } from '../modules/courseData';


export default function Catalog() {
 return (
    <>

    <section className="catalog-hero">
      <div className="container">
        <h1>Global <span className="highlight">Course Catalog</span></h1>
        <p>Find the right program to unlock your international future.</p>
        
        
        <div className="filter-container">
          <div className="search-wrapper">
            <i className="fas fa-search"></i>
            <input type="text" id="course-search" placeholder="Search by subject, tutor, or exam..." />
          </div>
          <select id="category-filter">
            <option value="all">All Categories</option>
            <option value="Coding & Tech">Coding & Technology</option>
            <option value="Standardized Tests">Exam Prep</option>
            <option value="K-12 Core">K-12 Essentials</option>
          </select>
        </div>
      </div>
    </section>

    <section className="catalog-grid-section">
      <div className="container">
        <div className="course-market-grid" id="course-grid">
          {allCourses.map(course => (
            <div className="market-card" key={course.id}>
              <div className="card-img-wrapper">
                <img src={course.image} alt={course.title} />
                <span className="price-tag">{course.price}</span>
              </div>
              <div className="card-content">
                <span className="cat-label">{course.category}</span>
                <h3>{course.title}</h3>
                <p className="tutor-name">by <strong>{course.tutor}</strong></p>
                <div className="course-stats">
                  <span><i className="fas fa-signal"></i> {course.level}</span>
                  <span><i className="fas fa-clock"></i> {course.duration}</span>
                </div>
                <button className="btn-enroll-full">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  
    </>
 )
}
