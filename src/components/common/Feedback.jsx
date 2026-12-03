import BrandLogo from './BrandLogo.jsx'
export function PageLoader({ children = 'Loading your workspace...' }) { return <div className="page-loader" role="status"><span className="page-loader-ring"><BrandLogo className="page-loader-logo" /></span><span>{children}</span></div> }
export function ButtonLoader({ children = 'Loading...' }) { return <span className="button-loader" role="status"><span className="loader-spinner" aria-hidden="true"></span>{children}</span> }
export function InlineLoader({ children = 'Loading...' }) { return <span className="inline-loader" role="status"><span className="loader-spinner" aria-hidden="true"></span>{children}</span> }
export function SkeletonLoader({ label = 'Loading content' }) { return <div className="skeleton-loader" role="status"><span className="sr-only">{label}</span><span></span><span></span><span></span></div> }
export function ProgressLoader({ value, label = 'Progress' }) { return <progress aria-label={label} value={value} max="100" /> }
export function ToastNotification({ children, error = false }) { return <div className="workspace-toast" role={error ? 'alert' : 'status'}>{children}</div> }
export function LoadingIndicator({ children }) { return <PageLoader>{children}</PageLoader> }
export function ErrorState({ message, onRetry }) { return <div role="alert"><p>{message}</p>{onRetry && <button type="button" onClick={onRetry}>Try again</button>}</div> }
export function EmptyState({ children }) { return <p>{children}</p> }
