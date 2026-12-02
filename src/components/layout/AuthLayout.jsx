import BrandLogo from '../common/BrandLogo.jsx'
export default function AuthLayout({ title, subtitle, children }) {
  return <section className="auth-portal-wrapper"><div className="auth-card"><header className="auth-header"><BrandLogo className="auth-logo" /><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</header>{children}</div></section>
}
