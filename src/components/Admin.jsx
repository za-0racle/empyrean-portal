import CourseManagement from './admin/CourseManagement.jsx'
﻿import { useEffect, useState } from 'react'
import PortalLayout from './layout/PortalLayout.jsx'
import { SkeletonLoader } from './common/Feedback.jsx'
import { getAdminRecruitmentSummary, getRecentEnrolments } from '../services/adminReporting.js'
import { getAdminCounts } from '../services/adminMetrics.js'
const cards = [['learners','Visible learners','fa-users'],['instructors','Visible instructors','fa-chalkboard-user'],['courses','Visible courses','fa-book-open'],['enrolments','Visible enrolments','fa-graduation-cap']]
export default function Admin() {
 if (new URLSearchParams(window.location.search).get('section') === 'courses') return <CourseManagement />
 return <AdminOverview />
}
function AdminOverview() {
 const [metrics, setMetrics] = useState(null)
 const [pending, setPending] = useState({ status:'loading' })
 const [recent, setRecent] = useState({ status:'loading' })
 useEffect(() => { let active = true; getAdminCounts().then(data => { if (active) setMetrics(data) }); getAdminRecruitmentSummary().then(value => { if (active) setPending({status:'ready',value}) }).catch(() => { if (active) setPending({status:'error'}) }); getRecentEnrolments().then(value => { if (active) setRecent({status:'ready',value}) }).catch(() => { if (active) setRecent({status:'error'}) }); return () => { active = false } }, [])
 return <PortalLayout role="admin" title="Administrator overview"><section className="admin-welcome"><div className="admin-welcome-copy"><span>ACADEMY WORKSPACE</span><h2>Welcome to your academy workspace.</h2><p>Manage your learning community from one place.</p></div><img src="/images/portal/admin-welcome.webp" alt="" /></section><p className="workspace-intro">Counts reflect records accessible to your account; access policies may limit results.</p><div className="workspace-metrics">{cards.map(([key,label,icon]) => <article className="workspace-metric" key={key}><i className={`fas ${icon}`} aria-hidden="true"></i><span>{label}</span>{metrics ? <><strong>{metrics[key] === null ? 'Unavailable' : metrics[key]}</strong>{metrics[key] === null && <p>Unable to load this metric.</p>}</> : <SkeletonLoader label={`Loading ${label}`} />}</article>)}<article className="workspace-metric"><i className="fas fa-user-clock" aria-hidden="true"></i><span>Visible pending applications</span>{pending.status === 'loading' ? <SkeletonLoader label="Loading applications" /> : <strong>{pending.status === 'error' ? 'Unavailable' : pending.value}</strong>}</article></div><div className="admin-panel-grid"><section className="workspace-panel"><h2>Recent enrolments</h2>{recent.status === 'loading' ? <SkeletonLoader label="Loading recent enrolments" /> : recent.status === 'error' ? <p role="alert">Recent enrolments are unavailable.</p> : recent.value.length ? <ul>{recent.value.map(item => <li key={item.id}>Course {item.course_id} &middot; {new Date(item.created_at).toLocaleDateString()}</li>)}</ul> : <p>No visible enrolments yet.</p>}</section><section className="workspace-panel"><h2>Recent activity</h2><p>Activity reporting is not available yet.</p></section></div><section className="workspace-panel"><h2>Quick actions</h2><a href="/admin.html?section=courses">Manage courses</a> ? <a href="/dashboard.html?account=1">Account settings</a></section></PortalLayout>
}
