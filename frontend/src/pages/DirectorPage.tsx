import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../api/useFetch'
import { API_URL } from '../api/url'
import Spinner from '../componets/spinner'
import type { DirectorDetail } from '../types'

export default function DirectorPage() {
  const { id } = useParams()
  const { data: director, loading, error } = useFetch<DirectorDetail>(
    id ? `${API_URL}/directors/${id}` : null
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
  if (!director) return null

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/" className="text-sm font-medium text-teal-600 hover:underline">
        ← Back to movies
      </Link>

      <h1 className="mt-4 text-4xl font-bold">
        {director.first_name} {director.last_name}
      </h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-slate-500">Films directed</h2>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {director.movie_count}
          </p>
          {director.birth_year && (
            <p className="mt-2 text-sm text-slate-500">Born {director.birth_year}</p>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-slate-500">Career details</h2>
          {director.first_movie_year && director.latest_movie_year ? (
            <p className="mt-2 text-slate-700">
              Films released from {director.first_movie_year} to {director.latest_movie_year}
            </p>
          ) : (
            <p className="mt-2 text-slate-500">No films listed for this director.</p>
          )}
          {director.average_rating !== null && (
            <p className="mt-2 font-medium text-amber-500">
              ★ Average rating: {director.average_rating} / 10
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
