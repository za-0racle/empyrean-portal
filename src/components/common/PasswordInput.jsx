import { useState } from 'react'

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false)
  return <div className="input-wrapper password-input">
    <i className="fas fa-lock" aria-hidden="true"></i>
    <input {...props} type={visible ? 'text' : 'password'} />
    <button type="button" className="password-toggle" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onClick={() => setVisible(!visible)}><i className={visible ? 'fas fa-eye-slash' : 'fas fa-eye'} aria-hidden="true"></i></button>
  </div>
}
