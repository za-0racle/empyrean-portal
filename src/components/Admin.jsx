import { adminStats, recentStudents } from '../modules/adminData.js';


export default function Admin() {
 return (

    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="admin-logo">EMPYREAN ADMIN</div>
        <nav className="admin-nav">
          <a href="#" className="active"><i className="fas fa-chart-line"></i> Dashboard</a>
          <a href="#"><i className="fas fa-user-graduate"></i> Students</a>
          <a href="#"><i className="fas fa-video"></i> Course Manager</a>
          <a href="#"><i className="fas fa-wallet"></i> Revenue</a>
          <a href="#"><i className="fas fa-cog"></i> Settings</a>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h2>Overview Dashboard</h2>
          <button className="btn-primary-sm">+ Create New Course</button>
        </header>

        
        <div className="admin-stats">
          <div className="stat-box">
            <i className="fas fa-users"></i>
            <div>
              <span className="label">Total Students</span>
              <span className="value">{adminStats.totalStudents}</span>
            </div>
          </div>
          <div className="stat-box">
            <i className="fas fa-dollar-sign"></i>
            <div>
              <span className="label">Total Revenue</span>
              <span className="value">{adminStats.revenue}</span>
            </div>
          </div>
          <div className="stat-box warning">
            <i className="fas fa-clock"></i>
            <div>
              <span className="label">Pending Enrollments</span>
              <span className="value">{adminStats.pendingRequests}</span>
            </div>
          </div>
        </div>

        
        <section className="admin-table-section">
          <h3>Recent Enrollments</h3>
          <div className="admin-table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Course</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map(s => (
                <tr key={s.id}>
                  <td>#{s.id}</td>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.course}</td>
                  <td><span className={`status-pill ${s.status.toLowerCase()}`}>{s.status}</span></td>
                  <td><button className="btn-edit">Manage</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </section>
      </main>
    </div>
  
 )
}
