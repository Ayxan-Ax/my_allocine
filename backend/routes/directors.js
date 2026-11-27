import { Router } from 'express';
import db from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  const directors = db.prepare(`
    SELECT directors.*, COUNT(movies.id) AS movie_count
    FROM directors
    LEFT JOIN movies ON movies.director_id = directors.id
    GROUP BY directors.id
    ORDER BY directors.last_name`).all();

  res.json(directors);
});

router.get('/:id', (req, res) => {
  const director = db.prepare(`
    SELECT directors.*, COUNT(movies.id) AS movie_count,
           MIN(movies.year) AS first_movie_year,
           MAX(movies.year) AS latest_movie_year,
           ROUND(AVG(movies.rating), 1) AS average_rating
    FROM directors
    LEFT JOIN movies ON movies.director_id = directors.id
    WHERE directors.id = ?
    GROUP BY directors.id`).get(req.params.id);
  if (!director) return res.status(404).json({ error: 'Director not found' });

  res.json(director);
});

export default router;