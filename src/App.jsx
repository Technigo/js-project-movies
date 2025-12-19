import { Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout.jsx";
import MoviesListPage from "../pages/MoviesListPage.jsx";
import MovieDetailPage from "../pages/MoviesDetailPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<MoviesListPage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="*" element={<p style={{ padding: 24 }}>Not found</p>} />
      </Route>
    </Routes>
  );
}
