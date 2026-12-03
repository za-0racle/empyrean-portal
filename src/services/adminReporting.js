import { supabase } from '../lib/supabase.js'
export async function getAdminRecruitmentSummary(client = supabase) {
 const { count, error } = await client.from('tutor_applications').select('*',{count:'exact',head:true}).in('status',['submitted','under_review','additional_information_required'])
 if (error || count == null) throw new Error('Unable to load pending applications.')
 return count
}
export async function getRecentEnrolments(client = supabase) {
 const { data, error } = await client.from('enrollments').select('id,course_id,created_at').order('created_at',{ascending:false}).limit(5)
 if (error) throw new Error('Unable to load recent enrolments.')
 return data
}
