# Welcome to My Allocine

> A fullstack movie database application built from raw SQLite queries and an Express REST API to a typed React + TypeScript interface.

## Task

Build a fullstack movie database application, from raw SQL to a real user interface. The project has three tiers:

1. **Database Tier**: A SQLite database with a normalized schema (`movies`, `directors`, `actors`, `genres`).
2. **Backend Tier**: An Express API that runs SQL queries with `JOIN`s and returns structured JSON.
3. **Frontend Tier**: A React + TypeScript frontend with search, filters, sorting, and detail pages.

The main challenges were modeling one-to-many and many-to-many relationships with foreign keys and junction tables, writing `JOIN` / `GROUP BY` queries that return connected data, and connecting the three tiers (CORS, JSON shapes, and loading / error / empty states in React).

## Description

The database is built from `database/schema.sql` and populated by `database/seed.sql` (10 movies, 5 directors, 19 actors, 5 genres). The Express backend reads it with `better-sqlite3` and exposes JSON endpoints. The React frontend (Vite, React Router, Tailwind CSS) consumes them through a reusable `useFetch` hook that handles loading, error, and data states.

### Project Structure

```text
my-allocine/
├── README.md
├── database/
│   ├── schema.sql          # Tables and constraints
│   ├── seed.sql            # Sample data
│   ├── queries.sql         # SQL queries used by the API
│   └── allocine.db         # SQLite database file
├── backend/
│   ├── server.js           # Express app (CORS, JSON, routes)
│   ├── db.js               # Database connection
│   ├── init-db.js          # Builds the database from schema.sql + seed.sql
│   └── routes/             # movies.js, directors.js, actors.js, genres.js
└── frontend/
    └── src/
        ├── api/            # useFetch hook, API URL
        ├── components/     # Reusable UI parts (e.g. Spinner)
        ├── pages/          # MovieList, MovieDetail, DirectorPage, ActorPage
        └── types/          # TypeScript types of the API responses
```

## Database Schema

| Table | Columns |
| :--- | :--- |
| `directors` | `id` PK, `first_name`, `last_name`, `birth_year` |
| `actors` | `id` PK, `first_name`, `last_name`, `birth_year` |
| `genres` | `id` PK, `name` (unique) |
| `movies` | `id` PK, `title`, `year`, `synopsis`, `runtime`, `rating` (0-10), `director_id` FK |
| `movie_actors` | `movie_id` FK, `actor_id` FK, primary key (`movie_id`, `actor_id`) |
| `movie_genres` | `movie_id` FK, `genre_id` FK, primary key (`movie_id`, `genre_id`) |

```text
directors 1 ──< movies >──< actors   (junction table: movie_actors)
                movies >──< genres   (junction table: movie_genres)
```

* **One-to-many**: One director has many movies (`movies.director_id` -> `directors.id`).
* **Many-to-many**: A movie has many actors and an actor plays in many movies; a movie has many genres and a genre groups many movies.

### Design Decisions

* **Junction tables instead of comma-separated lists**: Each link is a real row, so it can be joined, counted, and protected by foreign keys without duplicating data (normalization).
* **`ON DELETE SET NULL` on `movies.director_id`**: Deleting a director keeps their movies; only the director field becomes empty.
* **`ON DELETE CASCADE` on the junction tables**: Deleting a movie, actor, or genre removes only the link rows.
* **Separate focused queries**: Using several simple queries for a single movie (movie + director, actors, genres) instead of one large `JOIN`, which would multiply rows (`actors` × `genres`).
* **Parameterized queries (`?`)**: Used for every user-provided value to prevent SQL injection.
* **`LEFT JOIN`**: Used where a related row may be missing (e.g., a movie without a director or a director without movies).

## API Documentation

**Base URL:** `http://localhost:3000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/movies` | List movies. Optional filters: `search`, `genre`, `actor_id` |
| `GET` | `/movies/:id` | One movie with director, actors, and genres |
| `GET` | `/directors` | All directors with their movie counts |
| `GET` | `/directors/:id` | One director with all their movies |
| `GET` | `/actors` | All actors |
| `GET` | `/actors/:id` | One actor with all their movies |
| `GET` | `/genres` | All genres (used by the genre dropdown) |

* **Status codes**: `200` success, `404` the requested ID does not exist, `500` server error.
* **Error shape**: `{ "error": "Movie not found" }`

### Example Requests & Responses

#### `GET /api/movies?genre=Action`
*(Filters can be combined: `?search=dark&genre=Action`, `?actor_id=18`)*

```json
[
  {
    "id": 2,
    "title": "Apocalypse Now",
    "year": 1979,
    "runtime": 147,
    "rating": 8.4,
    "synopsis": "A captain travels up a river during the Vietnam War to find a rogue colonel.",
    "director_id": 2,
    "director": "Francis Ford Coppola"
  }
]
```
*The real response contains every matching movie, sorted by title.*

#### `GET /api/movies/8`

```json
{
  "id": 8,
  "title": "Inception",
  "year": 2010,
  "synopsis": "A thief who steals secrets through dreams is given a chance to plant an idea instead.",
  "runtime": 148,
  "rating": 8.8,
  "director_id": 1,
  "director": {
    "id": 1,
    "first_name": "Christopher",
    "last_name": "Nolan",
    "birth_year": 1970
  },
  "actors": [
    {
      "id": 15,
      "first_name": "Leonardo",
      "last_name": "DiCaprio",
      "birth_year": 1974
    },
    {
      "id": 18,
      "first_name": "Michael",
      "last_name": "Caine",
      "birth_year": 1933
    }
  ],
  "genres": [
    { "id": 1, "name": "Action" },
    { "id": 4, "name": "Sci-Fi" },
    { "id": 5, "name": "Thriller" }
  ]
}
```

#### `GET /api/movies/999` *(Status `404`)*

```json
{
  "error": "Movie not found"
}
```

#### `GET /api/directors`

```json
[
  {
    "id": 5,
    "first_name": "Joon-ho",
    "last_name": "Bong",
    "birth_year": 1969,
    "movie_count": 1
  },
  {
    "id": 2,
    "first_name": "Francis Ford",
    "last_name": "Coppola",
    "birth_year": 1939,
    "movie_count": 2
  }
]
```

#### `GET /api/directors/5`

```json
{
  "id": 5,
  "first_name": "Joon-ho",
  "last_name": "Bong",
  "birth_year": 1969,
  "movies": [
    {
      "id": 10,
      "title": "Parasite",
      "year": 2019,
      "runtime": 132,
      "rating": 8.5,
      "synopsis": "A poor family schemes to work for a wealthy household, with unexpected consequences."
    }
  ]
}
```

#### `GET /api/actors`

```json
[
  {
    "id": 11,
    "first_name": "Christian",
    "last_name": "Bale",
    "birth_year": 1974
  },
  {
    "id": 1,
    "first_name": "Marlon",
    "last_name": "Brando",
    "birth_year": 1924
  }
]
```

#### `GET /api/actors/18`

```json
{
  "id": 18,
  "first_name": "Michael",
  "last_name": "Caine",
  "birth_year": 1933,
  "movies": [
    {
      "id": 6,
      "title": "The Dark Knight",
      "year": 2008,
      "runtime": 152,
      "rating": 9,
      "synopsis": "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos."
    }
  ]
}
```
*The real response lists all of the actor's movies, sorted by year.*

#### `GET /api/genres`

```json
[
  { "id": 1, "name": "Action" },
  { "id": 3, "name": "Crime" },
  { "id": 2, "name": "Drama" },
  { "id": 4, "name": "Sci-Fi" },
  { "id": 5, "name": "Thriller" }
]
```

## Frontend

* **Movie list**: Grid of movie cards, title search bar, genre dropdown, and sorting (title, year, rating).
* **Movie detail**: Full info, genre tags, synopsis, rating, director link, and cast links.
* **Director and actor pages**: Person info and complete filmography.
* **State handling**: `useState` for search, filters, and fetched data; `useEffect` (inside `useFetch`) refetches when the URL changes; loading spinner, error message, and empty state.
* **Navigation**: Client-side routing with React Router (`/`, `/movies/:id`, `/directors/:id`, `/actors/:id`).

## What I Learned

* **Database**: A many-to-many relationship needs a junction table, and the `ON DELETE` rules decide what happens to related rows. SQLite only enforces foreign keys when `PRAGMA foreign_keys = ON` is set on the connection.
* **SQL**: `INNER JOIN` hides rows without a match while `LEFT JOIN` keeps them. Joining several one-to-many tables at once multiplies rows (`3 actors × 3 genres = 9 rows`), so the movie detail endpoint uses separate simple queries. `WHERE` filters before `GROUP BY`, while `HAVING` filters after it.
* **Express**: User values go through `?` placeholders, never string concatenation. The `/api/movies` prefix is set once in `server.js`, so each router only declares `'/'` and `'/:id'`. CORS is needed because the frontend (port `5173`) and the API (port `3000`) are different origins.
* **React**: `useEffect` with the URL as its dependency refetches data whenever the search or genre changes, and an `AbortController` cancels outdated requests so a slow old response cannot overwrite a newer one. Sorting runs in the browser on a copy of the data, so changing the sort order does not send a new request.
* **Debugging**: ESM imports need relative paths (`/routes/...` resolved to the drive root, `./routes/...` is correct). A `"Failed to fetch"` error in the browser usually meant the backend was not running. Tailwind v4 works through the `@tailwindcss/vite` plugin, not a PostCSS config.

## Installation

**Requirements:** Node.js 20 or newer and npm.

```bash
git clone <repository-url>
cd my-allocine
```

### Database & Backend

```bash
cd backend
npm install
npm run db:init
npm run dev
```

* `npm run db:init` runs `database/schema.sql` and `database/seed.sql` and creates `database/allocine.db` (running it again resets the data).
* The API starts on `http://localhost:3000`.

### Frontend *(in a second terminal)*

```bash
cd frontend
npm install
npm run dev
```

* The app opens on `http://localhost:5173`.

## Usage

Start the backend first, then the frontend, and open `http://localhost:5173`:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Type in the search bar to filter movies by title, pick a genre and a sort order, then click a movie card to open its page. From there, click the director or an actor to see their filmography.

The API can also be tested directly via `curl`:

```bash
curl http://localhost:3000/api/movies?genre=Action
curl http://localhost:3000/api/movies/8
```

---

### The Core Team

* **Aykhan Akhundov**

*Made at Qwasar SV -- Software Engineering School*