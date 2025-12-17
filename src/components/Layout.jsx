import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import { HeaderSearch } from './HeaderSearch.jsx'
import { NavDrawer } from './NavDrawer.jsx'
import { IconMenu } from './icons.jsx'
import { LogoMark, LogoWordmark } from './Logo.jsx'

export function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header" role="banner">
        <div className="container header__inner header__inner--new">
          <div className="header__left">
            <button
              className="iconBtn header__menuBtn"
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <IconMenu />
            </button>
          </div>

          <Link className="brand header__brand" to="/" aria-label="Movies home">
            <LogoMark className="brand__markSvg" />
            <LogoWordmark />
          </Link>

          <div className="header__right">
            <nav className="nav" aria-label="Primary">
              <NavLink className="nav__link" to="/">
                Home
              </NavLink>
            </nav>
            <HeaderSearch />
            <Link className="btn btn--cta header__cta" to="/">
              Browse
            </Link>
          </div>
        </div>
      </header>

      <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="main" className="main" tabIndex={-1}>
        <Outlet key={location.key} />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p className="muted">
            Data from <span className="nowrap">TMDB</span>.
          </p>
        </div>
      </footer>
    </div>
  )
}


