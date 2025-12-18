export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="status" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="status__text">{label}</p>
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <p className="status__title">{title}</p>
      {message ? <p className="status__text muted">{message}</p> : null}
      {onRetry ? (
        <button type="button" className="btn btn--cta" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  )
}


