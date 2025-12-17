import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="container notFound">
      <h1>Page not found</h1>
      <p className="muted">The page you’re looking for doesn’t exist.</p>
      <Link className="btn btn--cta" to="/">
        Go home
      </Link>
    </section>
  )
}


