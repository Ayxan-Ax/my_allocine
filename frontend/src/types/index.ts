export interface Genre {
  id: number
  name: string
}

export interface Person {
  id: number
  first_name: string
  last_name: string
  birth_year: number | null
}

export interface MovieBase {
  id: number
  title: string
  year: number
  runtime: number | null
  rating: number | null
  synopsis: string | null
}

export interface MovieListItem extends MovieBase {
  director_id: number | null
  director: string | null
}

export interface MovieDetail extends MovieBase {
  director_id: number | null
  director: Person | null
  actors: Person[]
  genres: Genre[]
}

export interface DirectorListItem extends Person {
  movie_count: number
}

export interface DirectorDetail extends Person {
  movie_count: number
  first_movie_year: number | null
  latest_movie_year: number | null
  average_rating: number | null
}

export interface PersonWithMovies extends Person {
  movies: MovieBase[]
}