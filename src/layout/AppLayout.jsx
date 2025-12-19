import { Outlet, Link, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function AppLayout() {
  const location = useLocation();
  const mainRef = useRef(null);

  // Scroll + focus main on navigation (nice for keyboard/a11y)
  useEffect(() => {
    window.scrollTo(0, 0);
    mainRef.current?.focus();
  }, [location.pathname]);

  return (
    <div className="page">
      <a className="skipLink" href="#main-content">
        Skip to content
      </a>

      <header className="header">
        <div className="container headerInner">
          <Link className="brand" to="/">
            MovieWall
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="container"
        tabIndex="-1"
        ref={mainRef}
      >
        <Outlet />
      </main>
    </div>
  );
}
