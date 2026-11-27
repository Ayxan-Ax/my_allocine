import express from 'express';
import cors from 'cors';
import moviesRouter from './routes/movies.js';
import directorsRouter from './routes/directors.js';
import actorsRouter from './routes/actors.js';
import genresRouter from './routes/genres.js';


const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/movies', moviesRouter);
app.use('/api/actors', actorsRouter);
app.use('/api/directors', directorsRouter);
app.use('/api/genres', genresRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));