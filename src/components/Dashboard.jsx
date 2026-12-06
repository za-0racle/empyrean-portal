import { EmptyState, SkeletonLoader } from './common/Feedback.jsx'
import PortalLayout from './layout/PortalLayout.jsx'
import { useEffect, useState } from 'react'
import { getEnrolledCourseIds } from '../services/enrollments.js'
import { getCoursesByIds } from '../services/courses.js'
import { getResourcesByCourseIds } from '../services/resources.js'

export default function Dashboard({ user }) {
  const [courses, setCourses] = useState([])
  const [resources, setResources] = useState([])
  const [status, setStatus] = useState('loading')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    let active = true
    async function load() {
      setStatus('loading')
      try {
        const ids = await getEnrolledCourseIds(user.id)
        const [courses, resources] = await Promise.all([getCoursesByIds(ids), getResourcesByCourseIds(ids)])
        if (active) { setCourses(courses); setResources(resources); setStatus('ready') }
      } catch (error) { if (active) setStatus('error') }
    }
    load()
    return () => { active = false }
  }, [user.id, retry])
  const name = user.user_metadata?.full_name || user.email || 'Student'
  return <PortalLayout role="student" title="Student Learning Dashboard"><p>Welcome, {name}</p><section className="my-courses"><h3>My Courses</h3>{status === 'loading' && <SkeletonLoader label="Loading your courses" />}{status === 'error' && <div role="alert"><p>We could not load your courses. Please try again or contact support.</p><button type="button" onClick={() => setRetry(value => value + 1)}>Try again</button></div>}{status === 'ready' && !courses.length && <EmptyState>No courses are available to your account yet. <a href="/catalog.html">Explore the catalog</a> or contact our team.</EmptyState>}<div className="course-list">{courses.map(course => <div className="dash-course-card" key={course.id}><div className="dash-course-info"><h4>{course.title}</h4><div className="resource-links">{resources.filter(resource => resource.course_id === course.id).map(resource => { let safeUrl; try { const parsed = new URL(resource.url); if (['http:', 'https:'].includes(parsed.protocol)) safeUrl = parsed.href } catch {} return safeUrl ? <a className="res-link" href={safeUrl} target="_blank" rel="noopener noreferrer" key={resource.id}>{resource.title}</a> : null })}</div></div></div>)}</div></section></PortalLayout>
}
