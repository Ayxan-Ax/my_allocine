-- 1. Movies with director full name
SELECT movies.id, movies.title, movies.year, movies.rating,
       directors.first_name || ' ' || directors.last_name AS director
FROM movies
LEFT JOIN directors ON movies.director_id = directors.id;

-- 2a. Single movie with director
SELECT movies.*, directors.first_name AS director_first_name,
       directors.last_name AS director_last_name
FROM movies
LEFT JOIN directors ON movies.director_id = directors.id
WHERE movies.id = 8;

-- 2b. Its actors
SELECT actors.*
FROM actors
INNER JOIN movie_actors ON actors.id = movie_actors.actor_id
WHERE movie_actors.movie_id = 8;

-- 2c. Its genres
SELECT genres.*
FROM genres
INNER JOIN movie_genres ON genres.id = movie_genres.genre_id
WHERE movie_genres.movie_id = 8;

-- 3. Search by title
SELECT * FROM movies WHERE title LIKE '%inc%';

-- 4. Movies in a genre
SELECT movies.*
FROM movies
INNER JOIN movie_genres ON movies.id = movie_genres.movie_id
INNER JOIN genres ON movie_genres.genre_id = genres.id
WHERE genres.name = 'Action';

-- 5. Movies by an actor
SELECT movies.*
FROM movies
INNER JOIN movie_actors ON movies.id = movie_actors.movie_id
WHERE movie_actors.actor_id = 18;

-- 6. Top rated
SELECT title, rating FROM movies ORDER BY rating DESC LIMIT 10;

-- 7. Movie count per director
SELECT directors.id, directors.first_name, directors.last_name,
       COUNT(movies.id) AS movie_count
FROM directors
LEFT JOIN movies ON movies.director_id = directors.id
GROUP BY directors.id
ORDER BY movie_count DESC;

-- 8. Actors in more than one movie
SELECT actors.id, actors.first_name, actors.last_name,
       COUNT(movie_actors.movie_id) AS movie_count
FROM actors
INNER JOIN movie_actors ON actors.id = movie_actors.actor_id
GROUP BY actors.id
HAVING COUNT(*) > 1;


-- 9