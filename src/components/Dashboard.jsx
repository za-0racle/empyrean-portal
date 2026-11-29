import { studentData } from '../modules/data.js';


export default function Dashboard() {
 return (

    <div className="dashboard-container">
      
      <aside className="dash-sidebar">
        <div className="user-profile">
          <div className="avatar">{studentData.name[0]}</div>
          <h3>Welcome, {studentData.name}</h3>
          <span className="student-id">ID: EMP-2026-04</span>
        </div>
        <nav className="dash-nav">
          <a href="#" className="active"><i className="fas fa-th-large"></i> Overview</a>
          <a href="#"><i className="fas fa-book"></i> My Courses</a>
          <a href="#"><i className="fas fa-calendar-alt"></i> Schedule</a>
          <a href="#"><i className="fas fa-certificate"></i> Certificates</a>
          <hr />
          <a href="/" className="logout-link"><i className="fas fa-sign-out-alt"></i> Log Out</a>
        </nav>
      </aside>

      
      <main className="dash-content">
        <header className="dash-header">
          <h2>Student Learning Dashboard</h2>
          <div className="header-actions">
            <button className="btn-notify"><i className="fas fa-bell"></i></button>
            <button className="btn-primary-sm">Resume Learning</button>
          </div>
        </header>

        
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Active Courses</span>
            <span className="stat-value">02</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Completed Lessons</span>
            <span className="stat-value">14</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Learning Hours</span>
            <span className="stat-value">24.5h</span>
          </div>
        </div>

        <section className="my-courses">
          <h3>Continue Learning</h3>
          <div className="course-list">
            {studentData.enrolledCourses.map(course => (
              <div className="dash-course-card" key={course.id}>
              <img src={course.thumbnail} alt="course" />
                 <div className="dash-course-info">
                  <div className="course-header-row">
                    <h4>{course.title}</h4>
                    <span className="tutor-tag">Tutor: {course.tutor}</span>
                  </div>
    
                  <div className="progress-container">
                <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
               </div>

          
            <div className="resource-links">
              <a href="#" className="res-link"><i className="fas fa-file-pdf"></i> Lesson Notes</a>
              <a href="#" className="res-link"><i className="fas fa-external-link-alt"></i> External Workshop</a>
              <a href="#" className="res-link assignment"><i className="fas fa-tasks"></i> Pending Assignment</a>
            </div>
          </div>
        </div>
            ))}
          </div>
        </section>
      </main>

      
      <aside className="dash-schedule">
        <h3>Live Classes</h3>
        {studentData.upcomingClasses.map(cls => (
          <div className="schedule-card" key={`${cls.date}-${cls.subject}`}>
            <div className="date-box">
              <span className="day">{cls.date.split(' ')[1]}</span>
              <span className="month">{cls.date.split(' ')[0]}</span>
            </div>
            <div className="class-details">
              <h4>{cls.subject}</h4>
              <p><i className="far fa-clock"></i> {cls.time}</p>
            </div>
          </div>
        ))}
        <button className="btn-full">View Full Calendar</button>
      </aside>
    </div>
  
 )
}
