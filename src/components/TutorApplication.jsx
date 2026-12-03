import { useState } from 'react'
import AuthLayout from './layout/AuthLayout.jsx'
import PasswordInput from './common/PasswordInput.jsx'
const steps = ['Account information', 'Personal information', 'Professional information', 'Availability', 'Supporting documents', 'Review and declaration']
export default function TutorApplication() {
 const [step, setStep] = useState(0)
 return <AuthLayout title="Join us as a tutor" subtitle="Explore the application information we plan to request." illustration="/images/recruitment/auth-tutor-signup-portrait.webp" headline="Inspire Minds. Shape Futures." description="Become part of a global community of passionate educators." benefits={["Teach with purpose.", "Connect with learners globally.", "Grow professionally."]}>
  <p className="tutor-application-notice" role="status">Applications are not open yet. This preview does not save or submit your information. Please do not enter sensitive information.</p>
  <div className="tutor-progress" aria-label={`Step ${step + 1} of ${steps.length}`}><span>Step {step + 1} of {steps.length}</span><div className="tutor-progress-track" aria-hidden="true"><div style={{ width: `${((step + 1) / steps.length) * 100}%` }}></div></div></div><h2>{steps[step]}</h2>
  <form onSubmit={e => e.preventDefault()}>
   <fieldset hidden={step !== 0}><label htmlFor="tutor-name">Full name</label><input id="tutor-name" disabled /><label htmlFor="tutor-email">Email address</label><input id="tutor-email" type="email" disabled /><label htmlFor="tutor-password">Password</label><PasswordInput id="tutor-password" disabled /><label htmlFor="tutor-confirm">Confirm password</label><PasswordInput id="tutor-confirm" disabled /></fieldset>
   <fieldset hidden={step !== 1}><label htmlFor="tutor-phone">Telephone number</label><input id="tutor-phone" disabled /><label htmlFor="tutor-country">Country</label><input id="tutor-country" disabled /><label htmlFor="tutor-timezone">Time zone</label><input id="tutor-timezone" disabled /></fieldset>
   <fieldset hidden={step !== 2}>{['Highest qualification','Teaching experience','Professional specialization','Subjects taught','Curriculum experience','Preferred learner age groups'].map((label,i) => <div key={label}><label htmlFor={`professional-${i}`}>{label}</label><input id={`professional-${i}`} disabled /></div>)}</fieldset>
   <fieldset hidden={step !== 3}>{['Available days','Available teaching hours','Preferred teaching arrangements'].map((label,i) => <div key={label}><label htmlFor={`availability-${i}`}>{label}</label><input id={`availability-${i}`} disabled /></div>)}</fieldset>
   <fieldset hidden={step !== 4}><p>CV, qualifications and professional certifications will be requested when secure document submission is available.</p></fieldset>
   <fieldset hidden={step !== 5}><p>A review, recruitment privacy acknowledgment and declaration of accuracy will be available when applications open.</p><button type="button" disabled>Submit application</button></fieldset>
  </form><div className="tutor-step-controls"><button type="button" onClick={() => setStep(step - 1)} disabled={step === 0}><i className="fas fa-arrow-left" aria-hidden="true"></i> Back</button><button type="button" onClick={() => setStep(step + 1)} disabled={step === steps.length - 1}>Continue <i className="fas fa-arrow-right" aria-hidden="true"></i></button></div>
 </AuthLayout>
}
