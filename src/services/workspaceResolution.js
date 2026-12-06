import { supabase } from '../lib/supabase.js'
import { getProfile } from './profiles.js'

// The application row is a workspace preference, not an authorization role.
export async function resolveWorkspace(userId, { loadProfile = getProfile, client = supabase } = {}) {
 const profile = await loadProfile(userId)
 if (profile.id !== userId) throw new Error('Profile identity mismatch')
 if (profile.role === 'admin' || profile.role === 'instructor') return { ...profile, workspace: profile.role, application: null }
 if (profile.role !== 'student') throw new Error('Unknown account role')
 const { data, error } = await client.from('tutor_applications').select('id,applicant_id,status,created_at,updated_at,submitted_at').eq('applicant_id', userId).order('created_at', { ascending: false }).limit(1).maybeSingle()
 if (error) throw new Error('Unable to verify applicant identity')
 if (data && data.applicant_id !== userId) throw new Error('Applicant identity mismatch')
 return { ...profile, workspace: data ? 'applicant' : 'student', application: data || null }
}
export function workspacePath(workspace) {
 const path = { admin: '/admin.html', instructor: '/instructor.html', student: '/dashboard.html', applicant: '/tutor-application.html' }[workspace]
 if (!path) throw new Error('Unknown workspace')
 return path
}
export function canAccessWorkspace(workspace, requested) { return workspace === requested }
