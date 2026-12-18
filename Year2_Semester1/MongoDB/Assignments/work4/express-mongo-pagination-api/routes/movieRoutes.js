const express = require('express');
const {
  getTopRatedMovies,
  getLatestMovies,
  getLongestMovies,
  getMoviesByTitleAZ,
  getPagedMovies,
  browseMovies
} = require('../controllers/movieController');

const router = express.Router();

router.get('/top-rated', getTopRatedMovies);
router.get('/latest', getLatestMovies);
router.get('/longest', getLongestMovies);
router.get('/by-title-az', getMoviesByTitleAZ);
router.get('/paged', getPagedMovies);
router.get('/browse', browseMovies);

module.exports = router;
