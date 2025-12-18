export function Pagination({ page, totalPages, onPageChange, disabled }) {
  const canPrev = page > 1
  const canNext = page < totalPages

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || !canPrev}
      >
        Previous
      </button>
      <p className="pagination__text" aria-live="polite">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </p>
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || !canNext}
      >
        Next
      </button>
    </nav>
  )
}


