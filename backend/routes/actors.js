import { Router } from 'express';
import db from '../db.js';


const router = Router();

router.get('/' , (req,res)=>{

  const actors = db.prepare(
    'SELECT * FROM actors ORDER BY last_name, first_name'
  ).all();

  res.json(actors);
})

router.get('/:id', (req, res) => {
  const actor = db.prepare('SELECT * FROM actors WHERE id = ?').get(req.params.id);
  if (!actor) return res.status(404).json({ error: 'Actor not found' });
 
  const movies = db.prepare(`
    SELECT movies.id, movies.title, movies.year, movies.runtime,
           movies.rating, movies.synopsis
    FROM movies
    INNER JOIN movie_actors ON movies.id = movie_actors.movie_id
    WHERE movie_actors.actor_id = ?
    ORDER BY movies.year`).all(actor.id);
 
  res.json({ ...actor, movies });
});

export default router;