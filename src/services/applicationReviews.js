import { supabase } from '../lib/supabase.js'
export async function reviewTutorApplication(id, status, internalNotes, applicantFeedback, client = supabase) {
 if (!['under_review','additional_information_required','approved','rejected'].includes(status)) throw new Error('Invalid review decision.')
 const { error } = await client.rpc('portal_transition_tutor_application',{p_id:id,p_status:status,p_internal_notes:internalNotes || null,p_applicant_feedback:applicantFeedback || null})
 if (error) throw new Error('Unable to complete review. No approval was confirmed.')
}
