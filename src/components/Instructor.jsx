import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
export default function Instructor({ user }) {
 const [courses, setCourses] = useState([])
 const [loading, setLoading] = useState(true)
 const [busy, setBusy] = useState(false)
 useEffect(() => { let active = true; supabase.from('courses').select('id, title').eq('instructor_id', user.id).then(({ data, error }) => { if (active) { if (error) console.warn(error.message); setCourses(data || []); setLoading(false) } }); return () => { active = false } }, [user.id])
 async function submit(e) { e.preventDefault(); const form = e.currentTarget; const values = new FormData(form); setBusy(true); const { error } = await supabase.from('resources').insert([{ title: values.get('title'), url: values.get('url'), type: values.get('type'), course_id: values.get('course') }]); setBusy(false); if (error) alert('Error publishing: ' + error.message); else { alert('Success! The material has been published.'); form.reset() } }
 async function logout() { const { error } = await supabase.auth.signOut(); if (error) alert(error.message); else window.location.href = '/login.html' }
 return (

    <div className="instructor-container">
      <aside className="ins-sidebar">
        <div className="ins-brand">EMPYREAN TUTOR</div>
        <nav className="ins-nav">
          <a href="#" className="active"><i className="fas fa-home"></i> Overview</a>
          <a href="#"><i className="fas fa-book-reader"></i> My Courses</a>
          <a href="#"><i className="fas fa-tasks"></i> Assignments</a>
          <a href="#"><i className="fas fa-user-graduate"></i> Student List</a>
          <hr />
          <button id="ins-logout-btn" onClick={logout} className="logout-link-btn" style={{ marginLeft: '15px', marginTop: '20px' }}>Logout</button>
        </nav>
      </aside>

      <main className="ins-main">
        <header className="ins-header">
          <div>
            <h2>Tutor Command Center</h2>
            <p>Monitor your students' "Small Start to Greatness."</p>
          </div>
        </header>

        <div className="ins-stats">
          <div className="ins-stat-card">
            <span className="label">Total Students</span>
            <span className="value">42</span>
          </div>
          <div className="ins-stat-card">
            <span className="label">Avg. Student Mark</span>
            <span className="value">84%</span>
          </div>
          <div className="ins-stat-card">
            <span className="label">Pending Grades</span>
            <span className="value">08</span>
          </div>
        </div>

        <div className="ins-grid">
          
          <section className="ins-section">
            <h3><i className="fas fa-upload"></i> Quick Resource Upload</h3>
            <p style={{ marginBottom: '20px', color: '#64748b', fontSize: '0.9rem' }}>Publish links and materials to students enrolled in your courses.</p>
            
            <form id="resource-form" onSubmit={submit} className="resource-upload-form">
              <div className="auth-input-group">
                <label>Resource Title</label>
                <input type="text" id="res-title" name="title" placeholder="e.g. Week 1: Python Basics" required />
              </div>
              <div className="auth-input-group">
                <label>Resource URL</label>
                <input type="url" id="res-url" name="url" placeholder="https://youtube.com/..." required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="auth-input-group">
                  <label>Material Type</label>
                  <select id="res-type" name="type">
                    <option value="video">Video Lesson</option>
                    <option value="pdf">PDF Notes</option>
                    <option value="assignment">Assignment Task</option>
                    <option value="link">External Link</option>
                  </select>
                </div>
                <div className="auth-input-group">
                  <label>Assign to Course</label>
                  <select id="res-course" name="course" required>
                    <option value="">{loading ? "Loading courses..." : "Select a course"}</option>{courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
                  </select>
                </div>
              </div>

              <button type="submit" disabled={busy || loading || !courses.length} className="btn-portal-primary" style={{ marginTop: '10px' }}>
                Publish to Student Dashboards
              </button>
            </form>
          </section>

          <section className="ins-section">
            <h3>Course Overview</h3>
            <div className="mini-course-card">
              <h4>Coding for Kids</h4>
              <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '65%' }}></div></div>
            </div>
          </section>
        </div>
      </main>
    </div>
  
 )
}
