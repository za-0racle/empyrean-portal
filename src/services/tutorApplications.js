import { supabase } from '../lib/supabase.js'
const editable = ['applicant_full_name','professional_biography','relevant_certifications','available_days','available_hours','contact_email','telephone','country','time_zone','highest_qualification','teaching_experience','specialization','subjects','curriculum_experience','preferred_age_groups','availability','teaching_arrangements','declaration_acknowledged']
function fields(input) { return Object.fromEntries(editable.filter(key => input[key] !== undefined).map(key => [key,input[key]])) }
export async function getTutorApplications(client = supabase) {
 const { data, error } = await client.from('tutor_applications').select('*').order('created_at',{ascending:false})
 if (error) throw new Error('Unable to load tutor applications.')
 return data
}
export async function createTutorDraft(applicantId, input, client = supabase) {
 const { data, error } = await client.from('tutor_applications').insert({ ...fields(input), applicant_id:applicantId }).select().single()
 if (error) throw new Error('Unable to create application. An active application may already exist.')
 return data
}
export async function updateTutorDraft(id, input, client = supabase) {
 const { data, error } = await client.from('tutor_applications').update(fields(input)).eq('id',id).select().single()
 if (error) throw new Error('Unable to update application.')
 return data
}
export async function transitionTutorApplication(id, status, client = supabase) {
 if (!['submitted','withdrawn'].includes(status)) throw new Error('Unsupported applicant transition.')
 const { error } = await client.rpc('portal_transition_tutor_application',{p_id:id,p_status:status})
 if (error) throw new Error('Unable to update application status.')
}
