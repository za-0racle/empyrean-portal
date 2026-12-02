import { Button, FormField, Input, Select } from './common/Forms.jsx'
import PortalLayout from './layout/PortalLayout.jsx'
import { useEffect, useState } from 'react'
import { getInstructorCourses } from '../services/courses.js'
import { publishResource } from '../services/resources.js'
export default function Instructor({ user }) {
 const [courses, setCourses] = useState([])
 const [loading, setLoading] = useState(true)
 const [busy, setBusy] = useState(false)
 const [message, setMessage] = useState('')
 useEffect(() => { let active = true; setLoading(true); getInstructorCourses(user.id).then(data => { if (active) setCourses(data) }).catch(() => { if (active) setMessage('Unable to load your courses. Please try again later.') }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [user.id])
 async function submit(e) { e.preventDefault(); const form = e.currentTarget; const values = new FormData(form); setBusy(true); setMessage(''); try { await publishResource({ title: values.get('title'), url: values.get('url'), type: values.get('type'), courseId: values.get('course') }); setMessage('The material has been published.'); form.reset() } catch (error) { setMessage(error.message) } finally { setBusy(false) } }
 return (

    <PortalLayout role="instructor" title="Tutor Command Center"><div className="ins-main">


        <p className="sample-notice">Illustrative overview data; not live institutional records.</p>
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
            
            {message && <p role="status" className="auth-message">{message}</p>}
            <form id="resource-form" onSubmit={submit} className="resource-upload-form">
              <FormField id="res-title" label="Resource Title">
                <Input type="text" id="res-title" name="title" placeholder="e.g. Week 1: Python Basics" required />
              </FormField>
              <FormField id="res-url" label="Resource URL">
                <Input type="url" id="res-url" name="url" placeholder="https://youtube.com/..." required />
              </FormField>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div className="auth-input-group">
                  <label htmlFor="res-type">Material Type</label>
                  <Select id="res-type" name="type">
                    <option value="video">Video Lesson</option>
                    <option value="pdf">PDF Notes</option>
                    <option value="assignment">Assignment Task</option>
                    <option value="link">External Link</option>
                  </Select>
                </div>
                <div className="auth-input-group">
                  <label htmlFor="res-course">Assign to Course</label>
                  <Select id="res-course" name="course" required>
                    <option value="">{loading ? "Loading courses..." : "Select a course"}</option>{courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
                  </Select>
                </div>
              </div>

              <Button type="submit" disabled={busy || loading || !courses.length} className="btn-portal-primary" style={{ marginTop: '10px' }}>
                Publish to Student Dashboards
              </Button>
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
      </div></PortalLayout>
  
 )
}
