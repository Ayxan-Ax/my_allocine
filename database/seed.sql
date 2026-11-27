INSERT INTO directors (id, first_name, last_name, birth_year) VALUES
  (1, 'Christopher', 'Nolan', 1970),
  (2, 'Francis Ford', 'Coppola', 1939),
  (3, 'Steven', 'Spielberg', 1946),
  (4, 'Quentin', 'Tarantino', 1963),
  (5, 'Joon-ho', 'Bong', 1969);

INSERT INTO genres (id, name) VALUES
  (1, 'Action'),
  (2, 'Drama'),
  (3, 'Crime'),
  (4, 'Sci-Fi'),
  (5, 'Thriller');

INSERT INTO actors (id, first_name, last_name, birth_year) VALUES
  (1, 'Marlon', 'Brando', 1924),
  (2, 'Al', 'Pacino', 1940),
  (3, 'Robert', 'Duvall', 1931),
  (4, 'Martin', 'Sheen', 1940),
  (5, 'Harrison', 'Ford', 1942),
  (6, 'Liam', 'Neeson', 1952),
  (7, 'Ralph', 'Fiennes', 1962),
  (8, 'John', 'Travolta', 1954),
  (9, 'Samuel L.', 'Jackson', 1948),
  (10, 'Uma', 'Thurman', 1970),
  (11, 'Christian', 'Bale', 1974),
  (12, 'Heath', 'Ledger', 1979),
  (13, 'Christoph', 'Waltz', 1956),
  (14, 'Brad', 'Pitt', 1963),
  (15, 'Leonardo', 'DiCaprio', 1974),
  (16, 'Matthew', 'McConaughey', 1969),
  (17, 'Anne', 'Hathaway', 1982),
  (18, 'Michael', 'Caine', 1933),
  (19, 'Kang-ho', 'Song', 1967);

INSERT INTO movies (id, title, year, synopsis, runtime, rating, director_id) VALUES
  (1, 'The Godfather', 1972, 'The aging patriarch of a crime dynasty hands control of his empire to his reluctant son.', 175, 9.2, 2),
  (2, 'Apocalypse Now', 1979, 'A captain travels up a river during the Vietnam War to find a rogue colonel.', 147, 8.4, 2),
  (3, 'Raiders of the Lost Ark', 1981, 'An archaeologist races the Nazis to find the Ark of the Covenant.', 115, 8.4, 3),
  (4, 'Schindler''s List', 1993, 'A businessman saves over a thousand Jewish refugees during the Holocaust.', 195, 9.0, 3),
  (5, 'Pulp Fiction', 1994, 'Intertwined stories of two hitmen, a boxer and a gangster''s wife in Los Angeles.', 154, 8.9, 4),
  (6, 'The Dark Knight', 2008, 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.', 152, 9.0, 1),
  (7, 'Inglourious Basterds', 2009, 'A group of soldiers plots to assassinate Nazi leaders in occupied France.', 153, 8.4, 4),
  (8, 'Inception', 2010, 'A thief who steals secrets through dreams is given a chance to plant an idea instead.', 148, 8.8, 1),
  (9, 'Interstellar', 2014, 'Astronauts travel through a wormhole to find a new home for humanity.', 169, 8.7, 1),
  (10, 'Parasite', 2019, 'A poor family schemes to work for a wealthy household, with unexpected consequences.', 132, 8.5, 5);

INSERT INTO movie_actors (movie_id, actor_id) VALUES
  (1, 1), (1, 2), (1, 3),
  (2, 1), (2, 3), (2, 4), (2, 5),
  (3, 5),
  (4, 6), (4, 7),
  (5, 8), (5, 9), (5, 10),
  (6, 11), (6, 12), (6, 18),
  (7, 13), (7, 14),
  (8, 15), (8, 18),
  (9, 16), (9, 17), (9, 18),
  (10, 19);

INSERT INTO movie_genres (movie_id, genre_id) VALUES
  (1, 3), (1, 2),
  (2, 2), (2, 1),
  (3, 1),
  (4, 2),
  (5, 3), (5, 5),
  (6, 1), (6, 3), (6, 5),
  (7, 1), (7, 2),
  (8, 4), (8, 1), (8, 5),
  (9, 4), (9, 2),
  (10, 5), (10, 2);