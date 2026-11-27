import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../api/useFetch'
import { API_URL } from '../api/url'
import Spinner from '../componets/spinner'
import type { MovieDetail as MovieDetailData } from '../types'

export default function MovieDetail() {
  const { id } = useParams()
  const { data: movie, loading, error } = useFetch<MovieDetailData>(
    `${API_URL}/movies/${id}`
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
  if (!movie) return null

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/" className="text-sm font-medium text-teal-600 hover:underline">
        ← Back to movies
      </Link>

      <h1 className="mt-4 text-4xl font-bold">{movie.title}</h1>
      <p className="mt-2 text-slate-500">
        {movie.year}
        {movie.runtime && ` · ${movie.runtime} min`}
      </p>
      <p className="mt-2 text-lg font-medium text-amber-500">
        ★ {movie.rating ?? '-'} / 10
      </p>

      <p className="mt-4 text-slate-700">
        Directed by{' '}
        {movie.director ? (
          <Link
            to={`/directors/${movie.director.id}`}
            className="font-semibold text-teal-600 hover:underline"
          >
            {movie.director.first_name} {movie.director.last_name}
          </Link>
        ) : (
          'Unknown director'
        )}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {movie.genres.map((genre) => (
          <span
            key={genre.id}
            className="rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700"
          >
            {genre.name}
          </span>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-semibold">Synopsis</h2>
      <p className="mt-2 leading-relaxed text-slate-700">
        {movie.synopsis ?? 'No synopsis available.'}
      </p>

      <h2 className="mt-8 text-xl font-semibold">Cast</h2>
      {movie.actors.length === 0 ? (
        <p className="mt-2 text-slate-500">No actors listed.</p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {movie.actors.map((actor) => (
            <Link
              key={actor.id}
              to={`/actors/${actor.id}`}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 transition hover:border-teal-500 hover:bg-teal-50 hover:shadow-sm"
            >
              <span className="font-medium">
                {actor.first_name} {actor.last_name}
              </span>
              <span className="text-teal-600">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}