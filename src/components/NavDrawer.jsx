import { useEffect, useId } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { IconClose } from './icons.jsx'
import { LogoMark, LogoWordmark } from './Logo.jsx'

export function NavDrawer({ open, onClose }) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  if (!open) return null

  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button className="drawer__overlay" type="button" onClick={onClose} aria-label="Close menu" />

      <aside className="drawer__panel">
        <div className="drawer__top">
          <Link className="brand" to="/" onClick={onClose} aria-label="Movies home">
            <LogoMark className="brand__markSvg" />
            <LogoWordmark />
          </Link>
          <button className="iconBtn" type="button" onClick={onClose} aria-label="Close menu">
            <IconClose />
          </button>
        </div>

        <h2 className="sr-only" id={titleId}>
          Menu
        </h2>

        <nav className="drawer__nav" aria-label="Primary">
          <NavLink className="drawer__link" to="/" onClick={onClose}>
            Home
          </NavLink>
        </nav>

        <div className="drawer__footer">
          <p className="muted">Tip: use the search icon in the top bar to search movies.</p>
        </div>
      </aside>
    </div>
  )
}


