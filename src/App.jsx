import { Navigate, Route, Routes } from 'react-router-dom'

import { Layout } from './components/Layout.jsx'
import { MovieDetails } from './pages/MovieDetails.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { MovieList } from './pages/MovieList.jsx'

export const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:movieId" element={<MovieDetails />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
