export function Button({ children, type = 'button', ...props }) { return <button type={type} {...props}>{children}</button> }
export function FormField({ id, label, children }) { return <div className="auth-input-group"><label htmlFor={id}>{label}</label>{children}</div> }
export function Input(props) { return <input {...props} /> }
export function Select({ children, ...props }) { return <select {...props}>{children}</select> }
