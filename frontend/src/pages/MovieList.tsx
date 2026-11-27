import { useState } from 'react'
import { useFetch } from '../api/useFetch'
import { API_URL } from '../api/url'
import Spinner from '../componets/spinner'
import { Link } from 'react-router-dom'

import type { Genre, MovieListItem } from '../types'

export default function MovieList() {
  type SortKey = 'title' | 'year' | 'rating'

  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('title')
  

  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (genre) params.set('genre', genre)
  const query = params.toString()
  
  const { data: genres } = useFetch<Genre[]>(`${API_URL}/genres`)
  const { data: movies, loading, error } = useFetch<MovieListItem[]>(
      `${API_URL}/movies${query ? `?${query}` : ''}`
  )
  const sorted = [...(movies ?? [])].sort((a, b) => {
        if (sortBy === 'year') return b.year - a.year
        if (sortBy === 'rating') return (b.rating ?? 0) - (a.rating ?? 0)
        return a.title.localeCompare(b.title)
    })

return (
  <div className="mx-auto max-w-6xl px-4 py-8">
    <h1 className="mb-6 text-white text-3xl font-bold">Movies</h1>

  <div className="mb-6 flex flex-col gap-3 sm:flex-row">
    <input
      type="search"
      placeholder="Search by title..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 sm:max-w-sm"
    />
    <select
      value={genre}
      onChange={(e) => setGenre(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
    >
      <option value="">All genres</option>
      {genres?.map((g) => (
        <option key={g.id} value={g.name}>{g.name}</option>
      ))}
    </select>
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value as SortKey)}
      className="rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
    >
      <option value="title">Title (A-Z)</option>
      <option value="year">Year (newest)</option>
      <option value="rating">Rating (highest)</option>
    </select>
  </div>

    {loading && (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    )}
    {error && (
      <p className="rounded-lg bg-red-50 px-4 py-3 text-red-600">Error: {error}</p>
    )}
    {!loading && !error && movies?.length === 0 && (
      <p className="py-12 text-center text-slate-500">No movies found.</p>
    )}

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sorted.map((movie) => (
    <Link
        key={movie.id}
        to={`/movies/${movie.id}`}
        className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
        <h3 className="text-lg font-semibold text-slate-900">{movie.title}</h3>
        <p className="mt-1 text-sm text-slate-500">
        {movie.year} · {movie.director ?? 'Unknown director'}
        </p>
        <p className="mt-3 font-medium text-amber-500">★ {movie.rating ?? '-'}</p>
    </Link>
))}
    </div>
  </div>
)
}