import { useEffect, useId, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import { IconSearch } from './icons.jsx'

export function HeaderSearch() {
  const inputId = useId()
  const inputRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  function submit(value) {
    const nextQuery = String(value || '').trim()
    const next = new URLSearchParams()
    next.set('page', '1')
    if (nextQuery) next.set('q', nextQuery)

    navigate({ pathname: '/', search: `?${next.toString()}` })
  }

  return (
    <form
      className={`searchDock ${isOpen ? 'searchDock--open' : ''}`}
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        submit(formData.get('q'))
      }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        if (document.activeElement === inputRef.current) return
        setIsOpen(false)
      }}
      onFocus={() => setIsOpen(true)}
      onBlur={(e) => {
        // close only when focus leaves the whole form
        if (e.currentTarget.contains(e.relatedTarget)) return
        setIsOpen(false)
      }}
    >
      <label className="sr-only" htmlFor={inputId}>
        Search movies
      </label>

      <button
        className="iconBtn"
        type="button"
        aria-label="Search"
        aria-controls={inputId}
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(true)
          queueMicrotask(() => inputRef.current?.focus())
        }}
      >
        <IconSearch />
      </button>

      <input
        ref={inputRef}
        id={inputId}
        name="q"
        className="searchDock__input"
        type="search"
        placeholder="Search…"
        defaultValue={query}
        autoComplete="off"
      />
      <button className="btn btn--cta searchDock__cta" type="submit">
        Search
      </button>
    </form>
  )
}


