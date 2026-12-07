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
 const [courseError, setCourseError] = useState(false)
 useEffect(() => { let active = true; setLoading(true); getInstructorCourses(user.id).then(data => { if (active) setCourses(data) }).catch(() => { if (active) { setCourseError(true); setMessage('Unable to load your courses. Please try again later.') } }).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [user.id])
 async function submit(e) { e.preventDefault(); const form = e.currentTarget; const values = new FormData(form); setBusy(true); setMessage(''); try { await publishResource({ title: values.get('title'), url: values.get('url'), type: values.get('type'), courseId: values.get('course') }); setMessage('The material has been published.'); form.reset() } catch (error) { setMessage(error.message) } finally { setBusy(false) } }
 return (

    <PortalLayout role="instructor" title="Tutor Command Center"><div className="ins-main">


        <div className="workspace-metrics"><article className="workspace-metric"><span>Students</span><strong>Unavailable</strong><p>Live reporting is not yet connected.</p></article><article className="workspace-metric"><span>Assessments</span><strong>Unavailable</strong><p>Reporting is not yet connected.</p></article></div>

        <div className="ins-grid">
          
          <section className="ins-section">
            <h3><i className="fas fa-upload"></i> Quick Resource Upload</h3>
            <p style={{ marginBottom: '20px', color: '#64748b', fontSize: '0.9rem' }}>Publish links and materials to students enrolled in your courses. YouTube links can be played in the learner dashboard; unlisted videos are not private access control.</p>
            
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
                {busy ? 'Publishing...' : 'Publish to Student Dashboards'}
              </Button>
            </form>
          </section>

          <section className="ins-section">
            <h3>Course Overview</h3>
            {loading ? <p role="status">Loading courses...</p> : courseError ? <p>Course information is unavailable.</p> : courses.length ? courses.map(course => <div className="mini-course-card" key={course.id}><h4>{course.title}</h4></div>) : <p>No courses are available to your account yet.</p>}
          </section>
        </div>
      </div></PortalLayout>
  
 )
}
