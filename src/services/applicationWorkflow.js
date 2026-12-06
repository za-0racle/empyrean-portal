export const applicationSteps = [
 { title:'Personal information', fields:['applicant_full_name','contact_email','telephone','country','time_zone'] },
 { title:'Professional background', fields:['highest_qualification','teaching_experience','professional_biography','relevant_certifications','specialization'] },
 { title:'Teaching preferences', fields:['subjects','curriculum_experience','preferred_age_groups'] },
 { title:'Availability and arrangements', fields:['available_days','available_hours','availability','teaching_arrangements'] },
 { title:'Supporting documents', fields:[] },
 { title:'Review and declaration', fields:[] },
]
export function nextStep(index) { return Math.min(applicationSteps.length - 1, Math.max(0, index + 1)) }
export function previousStep(index) { return Math.max(0, Math.min(applicationSteps.length - 1, index - 1)) }
export function missingStepFields(step, data) { return (applicationSteps[step]?.fields || []).filter(key => !String(data[key] ?? '').trim()) }
export function validateLocalImage(file, kind) {
 const types = kind === 'photo' ? ['image/jpeg','image/png','image/webp'] : ['image/jpeg','image/png']
 const max = kind === 'photo' ? 5 * 1024 * 1024 : 2 * 1024 * 1024
 if (!file || !types.includes(file.type)) return 'Please choose a supported image. HEIC and SVG are not supported.'
 if (!file.size || file.size > max) return `Choose an image smaller than ${kind === 'photo' ? 5 : 2} MB.`
 return ''
}
export function stopMediaStream(stream) { if (stream) stream.getTracks().forEach(track => track.stop()) }
