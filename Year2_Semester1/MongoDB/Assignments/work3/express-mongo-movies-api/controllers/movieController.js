const Movie = require('../models/Movie');

const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesAboveRating = async (req, res) => {
  try {
    const minRating = Number(req.params.minRating);
    if (Number.isNaN(minRating)) {
      return res.status(400).json({ success: false, message: 'minRating must be a valid number' });
    }

    const movies = await Movie.find({ rating: { $gte: minRating } });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesReleasedBefore = async (req, res) => {
  try {
    const year = Number(req.params.year);
    if (Number.isNaN(year)) {
      return res.status(400).json({ success: false, message: 'year must be a valid number' });
    }

    const movies = await Movie.find({ year: { $lt: year } });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesGenreNot = async (req, res) => {
  try {
    const { genre } = req.params;
    const movies = await Movie.find({ genre: { $ne: genre } });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesGenresIn = async (req, res) => {
  try {
    const { list } = req.query;
    if (!list || typeof list !== 'string' || !list.trim()) {
      return res.status(400).json({ success: false, message: 'Query parameter "list" is required' });
    }

    const genres = list
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (genres.length === 0) {
      return res.status(400).json({ success: false, message: 'query parameter "list" can't be empty' });
    }

    const movies = await Movie.find({ genre: { $in: genres } });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesFilterAnd = async (req, res) => {
  try {
    const movies = await Movie.find({
      $and: [
        { year: { $gt: 2000 } },
        { rating: { $gte: 8.0 } },
        { isOscarWinner: true }
      ]
    });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesComplexQuery = async (req, res) => {
  try {
    const movies = await Movie.find({
      genre: { $ne: 'Horror' },
      $or: [
        { duration: { $lt: 95 } },
        { isOscarWinner: true }
      ]
    });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllMovies,
  getMoviesAboveRating,
  getMoviesReleasedBefore,
  getMoviesGenreNot,
  getMoviesGenresIn,
  getMoviesFilterAnd,
  getMoviesComplexQuery
};
