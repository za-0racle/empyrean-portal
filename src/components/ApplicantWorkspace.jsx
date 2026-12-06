import { useCallback, useEffect, useRef, useState } from 'react'
import PortalLayout from './layout/PortalLayout.jsx'
import { createTutorDraft, updateTutorDraft } from '../services/tutorApplications.js'
import { loadApplicantWorkspace } from '../services/applicantWorkspace.js'
import { applicationFields, applicationProgress, requiredDocuments } from '../services/applicationRequirements.js'
import PassportPhotoCapture from './recruitment/PassportPhotoCapture.jsx'
import SignatureCapture from './recruitment/SignatureCapture.jsx'
import { applicationSteps, nextStep, previousStep, missingStepFields } from '../services/applicationWorkflow.js'
import { ButtonLoader, LoadingIndicator, ToastNotification } from './common/Feedback.jsx'

const labels = { draft:'Draft', submitted:'Submitted', under_review:'Under review', additional_information_required:'Additional information required', approved:'Approved', rejected:'Unsuccessful', withdrawn:'Withdrawn' }
const editable = status => ['draft','additional_information_required'].includes(status)
function asForm(application, email) { return Object.fromEntries(applicationFields.map(([key]) => [key, key === 'subjects' ? (application?.subjects || []).join(', ') : application?.[key] || (key === 'contact_email' ? email || '' : '')])) }
export default function ApplicantWorkspace({ user }) {
 const [application, setApplication] = useState(null)
 const [documents, setDocuments] = useState(null)
 const [feedback, setFeedback] = useState(null)
 const [form, setForm] = useState(() => asForm(null, user.email))
 const [status, setStatus] = useState('loading')
 const [message, setMessage] = useState('')
 const [step, setStep] = useState(0)
 const [stepError, setStepError] = useState('')
 const saving = useRef(false)
 const generation = useRef(0)
 const load = useCallback(async () => {
  const current = ++generation.current; setStatus('loading')
  try { const result = await loadApplicantWorkspace(user.id); if (generation.current !== current) return; setApplication(result.application); setDocuments(result.documents); setFeedback(result.feedback); setForm(asForm(result.application,user.email)); setStatus('ready') }
  catch { if (generation.current === current) setStatus('error') }
 }, [user.id,user.email])
 useEffect(() => { void load(); return () => { generation.current++ } }, [load])
 useEffect(() => { const dirty = JSON.stringify(form) !== JSON.stringify(asForm(application,user.email)); if (!dirty || status === 'loading') return; const warn = e => { e.preventDefault(); e.returnValue = '' }; window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn) }, [form,application,user.email,status])
 async function save(e) {
  e.preventDefault(); if (saving.current || (application && !editable(application.status))) return
  saving.current = true; setStatus('saving'); setMessage('')
  try { const input = { ...form, subjects: form.subjects.split(',').map(s => s.trim()).filter(Boolean) }; const result = application ? await updateTutorDraft(application.id,input) : await createTutorDraft(user.id,input); setApplication(result); setForm(asForm(result,user.email)); setMessage('Your draft has been saved.') }
  catch (err) { setMessage(err.message || 'Unable to save your draft.') }
  finally { saving.current = false; setStatus('ready') }
 }
 const progress = applicationProgress(application, documents)
 return <PortalLayout role="applicant" title="Tutor application"><div className="applicant-workspace">
  {status === 'loading' ? <LoadingIndicator>Loading your application...</LoadingIndicator> : status === 'error' ? <div role="alert"><p>Your application could not be loaded. Please try again.</p><button type="button" onClick={load}>Try again</button></div> : <>
   <section className="workspace-panel" id="overview"><h2>Welcome, {user.user_metadata?.full_name || 'applicant'}</h2><p>Application status: <strong>{application ? labels[application.status] || 'Unavailable' : 'Not started'}</strong></p>{progress ? <><p>{progress.percentage}% complete ({progress.completed} of {progress.total} requirements). Progress reflects saved information.</p><progress value={progress.percentage} max="100" aria-label="Application completion" /><h3>Application checklist</h3><ul>{progress.items.map(item => <li key={item.key}>{item.complete ? '✓' : '○'} {item.label}</li>)}</ul><p>Outstanding: {progress.items.filter(item => !item.complete).map(item => item.label).join(', ') || 'None'}</p></> : <p>{application ? 'Completion is unavailable because document information could not be loaded.' : 'Save your first draft to track progress.'}</p>}<a href="#application">Continue application</a></section>
   <section className="workspace-panel" id="application"><h2>My application</h2><p>Step {step + 1} of {applicationSteps.length}: {applicationSteps[step].title}. Step navigation does not indicate completion.</p><p>Save your draft before leaving this page. Photographs and signatures are temporary previews and cannot yet be submitted.</p><form onSubmit={save}><div className="applicant-form">{applicationFields.filter(([key]) => applicationSteps[step].fields.includes(key)).map(([key,label,type]) => <div className="auth-input-group" key={key}><label htmlFor={`app-${key}`}>{label}</label><input id={`app-${key}`} type={type || 'text'} value={form[key]} disabled={status === 'saving' || (!!application && !editable(application.status))} onChange={e => setForm({ ...form, [key]: e.target.value })} /></div>)}</div>{step === 0 && <PassportPhotoCapture />}{step === 4 && <p>CV, qualification and certification PDFs will be collected when secure inspection is available. Do not send documents yet.</p>}{step === 5 && <><h3>Review your saved application</h3>{application ? <dl>{applicationFields.map(([key,label]) => <div key={key}><dt>{label}</dt><dd>{Array.isArray(application[key]) ? application[key].join(', ') : application[key] || 'Not provided'}</dd></div>)}</dl> : <p>No draft has been saved yet.</p>}<p>Declaration: I declare that the information and documents provided in this application are accurate and complete to the best of my knowledge. I understand that Empyrean Global Academy may verify my qualifications and supporting documents as part of its recruitment process. I acknowledge that providing false or misleading information may result in the rejection of my application or subsequent termination of my engagement, subject to applicable law and institutional policies.</p><SignatureCapture /><p>Declaration acknowledgement and submission are unavailable until secure processing is ready.</p></>}{stepError && <p role="alert">{stepError}</p>}<div className="application-step-actions"><button type="button" disabled={step === 0} onClick={() => { setStep(previousStep(step)); setStepError('') }}>Back</button>{step < applicationSteps.length - 1 && <button type="button" onClick={() => { const missing=missingStepFields(step,form); if (missing.length) { setStepError(`Please complete: ${missing.map(key => applicationFields.find(field => field[0] === key)?.[1]).join(', ')}.`); return } setStepError(''); setStep(nextStep(step)) }}>Next</button>}{(!application || editable(application.status)) && <button className="btn-portal-primary" disabled={status === 'saving'}>{status === 'saving' ? <ButtonLoader>Saving...</ButtonLoader> : 'Save draft'}</button>}</div></form>{message && <ToastNotification>{message}</ToastNotification>}</section>
   <section className="workspace-panel" id="documents"><h2>Supporting documents</h2><p>Secure document collection is being prepared. Please do not send or upload documents yet.</p>{documents === null ? <p>Document information is unavailable.</p> : <ul>{requiredDocuments.map(([key,label]) => <li key={key}>{label}: {documents.some(doc => doc.category === key && doc.processing_status === 'verified') ? 'Verified' : 'Not verified'}</li>)}</ul>}</section>
   <section className="workspace-panel" id="status"><h2>Application status</h2><p>{application ? labels[application.status] || 'Unavailable' : 'Not started'}</p>{application && <ol><li>Draft created: {new Date(application.created_at).toLocaleDateString()}</li>{application.submitted_at && <li>Submitted: {new Date(application.submitted_at).toLocaleDateString()}</li>}<li>Current status: {labels[application.status] || 'Unavailable'}</li></ol>}<h3>Feedback</h3>{feedback === null ? <p>Feedback is unavailable.</p> : feedback.length ? <ul>{feedback.map((item,i) => <li key={i}>{item.applicant_feedback}</li>)}</ul> : <p>No feedback has been shared yet.</p>}<p>Submission will open when document security and backend validation have been verified.</p></section>
  </>}
 </div></PortalLayout>
}
