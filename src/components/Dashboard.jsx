import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

export default function Dashboard({ user }) {
  const [courses, setCourses] = useState([])
  const [resources, setResources] = useState([])
  const [status, setStatus] = useState('loading')
  useEffect(() => {
    let active = true
    async function load() {
      setStatus('loading')
      try {
        const { data: enrollments, error } = await supabase.from('enrollments').select('course_id').eq('student_id', user.id)
        if (error) throw error
        const ids = [...new Set((enrollments || []).map(row => row.course_id))]
        if (!ids.length) { if (active) { setCourses([]); setResources([]); setStatus('ready') }; return }
        const [courseResult, resourceResult] = await Promise.all([
          supabase.from('courses').select('id, title').in('id', ids),
          supabase.from('resources').select('id, title, url, type, course_id').in('course_id', ids),
        ])
        if (courseResult.error || resourceResult.error) throw courseResult.error || resourceResult.error
        if (active) { setCourses(courseResult.data || []); setResources(resourceResult.data || []); setStatus('ready') }
      } catch (error) { console.error('Could not load student dashboard:', error); if (active) setStatus('error') }
    }
    load()
    return () => { active = false }
  }, [user.id])
  const name = user.user_metadata?.full_name || user.email || 'Student'
  return <div className="dashboard-container"><aside className="dash-sidebar"><div className="user-profile"><div className="avatar">{name.charAt(0).toUpperCase()}</div><h3>Welcome, {name}</h3></div><nav className="dash-nav"><a className="active" href="/dashboard.html"><i className="fas fa-th-large"></i> Overview</a><a href="/catalog.html"><i className="fas fa-book"></i> Course Catalog</a></nav></aside><main className="dash-content"><header className="dash-header"><h2>Student Learning Dashboard</h2></header><section className="my-courses"><h3>My Courses</h3>{status === 'loading' && <p role="status">Loading your courses…</p>}{status === 'error' && <p role="alert">We couldn’t load your courses. Please try again later or contact support.</p>}{status === 'ready' && !courses.length && <p>No courses are available to your account yet. <a href="/catalog.html">Explore the catalog</a> or contact our team.</p>}<div className="course-list">{courses.map(course => <div className="dash-course-card" key={course.id}><div className="dash-course-info"><h4>{course.title}</h4><div className="resource-links">{resources.filter(resource => resource.course_id === course.id).map(resource => { let safeUrl; try { const parsed = new URL(resource.url); if (['http:', 'https:'].includes(parsed.protocol)) safeUrl = parsed.href } catch {} return safeUrl ? <a className="res-link" href={safeUrl} target="_blank" rel="noopener noreferrer" key={resource.id}>{resource.title}</a> : null })}</div></div></div>)}</div></section></main></div>
}
