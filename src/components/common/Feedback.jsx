export function LoadingIndicator({ children = 'Loading?' }) { return <p role="status">{children}</p> }
export function ErrorState({ message, onRetry }) { return <div role="alert"><p>{message}</p>{onRetry && <button type="button" onClick={onRetry}>Try again</button>}</div> }
export function EmptyState({ children }) { return <p>{children}</p> }
