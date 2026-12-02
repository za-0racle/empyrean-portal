export default function BrandLogo({ className = '' }) {
  return <picture className={className}><source srcSet="/brand-logo.webp" type="image/webp" /><img src="/brand-icon.png" alt="Empyrean Edu Consult" width="512" height="512" /></picture>
}
