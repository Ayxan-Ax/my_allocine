import { Routes, Route, Link } from 'react-router-dom'
import MovieList from './pages/MovieList'
import MovieDetail from './pages/MovieDetail'
import DirectorPage from './pages/DirectorPage'
import ActorPage from './pages/ActorPage'

export default function App() {
  return (
    <>
      <nav className="border-b border-slate-200 bg-white px-4 py-3">
        <Link to="/" className="text-xl font-bold text-teal-600">
          My Allocine
        </Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/directors/:id" element={<DirectorPage />} />
          <Route path="/actors/:id" element={<ActorPage />} />
        </Routes>
      </main>
    </>
  )
}