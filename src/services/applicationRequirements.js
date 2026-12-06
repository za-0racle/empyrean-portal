export const applicationFields = [
 ['applicant_full_name','Full name'], ['contact_email','Contact email','email'], ['telephone','Telephone','tel'], ['country','Country'], ['time_zone','Time zone'],
 ['highest_qualification','Highest qualification'], ['teaching_experience','Teaching experience'], ['specialization','Specialization'],
 ['professional_biography','Professional biography'], ['relevant_certifications','Relevant certifications'], ['available_days','Available teaching days'], ['available_hours','Available teaching hours'], ['subjects','Subjects (comma separated)'], ['curriculum_experience','Curriculum experience'], ['preferred_age_groups','Preferred learner age groups'],
 ['availability','Teaching availability'], ['teaching_arrangements','Preferred teaching arrangements'],
]
export const requiredDocuments = [['cv','CV or résumé'], ['qualification','Academic qualification'], ['certification','Teaching certification']]
export function applicationProgress(application, documents) {
 if (!application || !Array.isArray(documents)) return null
 const fields = applicationFields.map(([key, label]) => ({ key, label, complete: Array.isArray(application[key]) ? application[key].some(x => String(x).trim()) : Boolean(String(application[key] ?? '').trim()) }))
 const docs = requiredDocuments.map(([key, label]) => ({ key, label, complete: documents.some(doc => doc.category === key && doc.processing_status === 'verified') }))
 const items = [...fields, ...docs, { key: 'passport', label: 'Verified passport photograph', complete: false }, { key: 'signature', label: 'Verified signature', complete: false }, { key: 'declaration', label: 'Declaration', complete: application.declaration_acknowledged === true }]
 const completed = items.filter(item => item.complete).length
 return { items, completed, total: items.length, percentage: Math.round(100 * completed / items.length) }
}
