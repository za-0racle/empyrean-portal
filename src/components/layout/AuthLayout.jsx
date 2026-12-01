import { site } from '../../config/site.js'
export default function AuthLayout({ title, subtitle, children }) {
  return <section className="auth-portal-wrapper"><div className="auth-card"><header className="auth-header"><img src="/Logo2.png" alt={`${site.name} logo`} className="auth-logo" /><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</header>{children}</div></section>
}
