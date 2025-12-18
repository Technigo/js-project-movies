import { Link, Outlet, useLocation } from 'react-router-dom'

import { HeaderSearch } from './HeaderSearch.jsx'
import { LogoMark, LogoWordmark } from './Logo.jsx'

export function Layout() {
  const location = useLocation()

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header" role="banner">
        <div className="container header__inner header__inner--new">
          <div className="header__left">
            {/* hamburger removed */}
          </div>

          <Link className="brand header__brand" to="/" aria-label="Movies home">
            <LogoMark className="brand__markSvg" />
            <LogoWordmark />
          </Link>

          <div className="header__right">
            <HeaderSearch />
          </div>
        </div>
      </header>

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


