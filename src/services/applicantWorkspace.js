import { supabase } from '../lib/supabase.js'
export async function loadApplicantWorkspace(userId, client = supabase) {
 const result = await client.from('tutor_applications').select('*').eq('applicant_id',userId).order('created_at',{ascending:false}).limit(1).maybeSingle()
 if (result.error) throw new Error('Unable to load application.')
 const application = result.data
 if (!application) return { application: null, documents: [], feedback: [] }
 if (application.applicant_id !== userId) throw new Error('Application identity mismatch.')
 const [docs, reviews] = await Promise.all([
  client.from('tutor_documents').select('id,category,uploaded_at').eq('application_id',application.id),
  client.rpc('portal_applicant_feedback',{p_application_id: application.id}),
 ])
 return { application, documents: docs.error ? null : docs.data, feedback: reviews.error ? null : reviews.data }
}
