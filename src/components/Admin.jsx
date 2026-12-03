import PortalLayout from './layout/PortalLayout.jsx'
import { adminStats, recentStudents } from '../modules/adminData.js';


export default function Admin() {
 return (

    <PortalLayout role="admin" title="Overview Dashboard"><div className="admin-main">
        <header className="admin-header">

          <button className="btn-primary-sm">+ Create New Course</button>
        </header>


        <p className="sample-notice">Illustrative dashboard data; not live institutional records.</p>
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
      </div></PortalLayout>

 )
}
