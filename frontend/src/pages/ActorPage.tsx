import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../api/useFetch'
import { API_URL } from '../api/url'
import Spinner from '../componets/spinner'
import type { PersonWithMovies } from '../types'

export default function ActorPage() {
  const { id } = useParams()
  const { data: actor, loading, error } = useFetch<PersonWithMovies>(
    id ? `${API_URL}/actors/${id}` : null
  )

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    )
  }
  if (error) {
    return <p className="mx-auto max-w-4xl px-4 py-8 text-red-600">Error: {error}</p>
  }
  if (!actor) return null

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/" className="text-sm font-medium text-teal-600 hover:underline">
        ← Back to movies
      </Link>

      <h1 className="mt-4 text-4xl font-bold">
        {actor.first_name} {actor.last_name}
      </h1>
      {actor.birth_year && (
        <p className="mt-2 text-slate-500">Born {actor.birth_year}</p>
      )}

      <h2 className="mt-8 text-xl font-semibold">Films</h2>
      {actor.movies.length === 0 ? (
        <p className="mt-2 text-slate-500">No films listed for this actor.</p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {actor.movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movies/${movie.id}`}
              className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-teal-500 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-slate-900">{movie.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {movie.year}
                {movie.runtime && ` · ${movie.runtime} min`}
              </p>
              <p className="mt-3 font-medium text-amber-500">
                ★ {movie.rating ?? '-'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
