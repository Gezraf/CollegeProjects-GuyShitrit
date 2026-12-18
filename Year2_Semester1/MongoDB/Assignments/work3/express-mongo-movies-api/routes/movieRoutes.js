const express = require('express');
const {
  getAllMovies,
  getMoviesAboveRating,
  getMoviesReleasedBefore,
  getMoviesGenreNot,
  getMoviesGenresIn,
  getMoviesFilterAnd,
  getMoviesComplexQuery
} = require('../controllers/movieController');

const router = express.Router();

router.get('/', getAllMovies);
router.get('/rating-above/:minRating', getMoviesAboveRating);
router.get('/released-before/:year', getMoviesReleasedBefore);
router.get('/genre-not/:genre', getMoviesGenreNot);
router.get('/genres-in', getMoviesGenresIn);
router.get('/filter-and', getMoviesFilterAnd);
router.get('/complex-query', getMoviesComplexQuery);

module.exports = router;
