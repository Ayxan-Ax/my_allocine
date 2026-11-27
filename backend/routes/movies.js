import { Router } from 'express';
import db from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const { search, genre, actor_id } = req.query;
  const joins = [];
  const where = [];
  const params = [];

  if (genre) {
    joins.push(`INNER JOIN movie_genres mg ON mg.movie_id = movies.id
                INNER JOIN genres g ON g.id = mg.genre_id`);
    where.push('g.name = ?');
    params.push(genre);
  }
  if (actor_id) {
    joins.push('INNER JOIN movie_actors ma ON ma.movie_id = movies.id');
    where.push('ma.actor_id = ?');
    params.push(Number(actor_id));
  }
  if (search) {
    where.push('movies.title LIKE ?');
    params.push(`%${search}%`);
  }

  const sql = `
    SELECT movies.id, movies.title, movies.year, movies.runtime,
           movies.rating, movies.synopsis, movies.director_id,
           directors.first_name || ' ' || directors.last_name AS director
    FROM movies
    LEFT JOIN directors ON directors.id = movies.director_id
    ${joins.join(' ')}
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY movies.title`;

  res.json(db.prepare(sql).all(...params));
});

router.get('/:id', (req, res) => {
  const movie = db.prepare('SELECT * FROM movies WHERE id = ?').get(req.params.id);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });

  const director =
    db.prepare('SELECT * FROM directors WHERE id = ?').get(movie.director_id) ?? null;

  const actors = db.prepare(`
    SELECT actors.* FROM actors
    INNER JOIN movie_actors ON actors.id = movie_actors.actor_id
    WHERE movie_actors.movie_id = ?`).all(movie.id);

  const genres = db.prepare(`
    SELECT genres.* FROM genres
    INNER JOIN movie_genres ON genres.id = movie_genres.genre_id
    WHERE movie_genres.movie_id = ?`).all(movie.id);

  res.json({ ...movie, director, actors, genres });
});

export default router;