const Movie = require('../models/Movie');

const ALLOWED_SORT_FIELDS = ['title', 'director', 'year', 'rating', 'genre', 'duration', 'isOscarWinner'];

const getTopRatedMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ rating: -1 }).limit(10);
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getLatestMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ year: -1, rating: -1 }).limit(10);
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getLongestMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ duration: -1 }).limit(5);
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getMoviesByTitleAZ = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ title: 1 }).limit(20);
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getPagedMovies = async (req, res) => {
  try {
    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

    if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1) {
      return res.status(400).json({
        success: false,
        message: 'page and limit must be positive integers'
      });
    }

    const skip = (page - 1) * limit;
    const totalCount = await Movie.countDocuments();
    const movies = await Movie.find().skip(skip).limit(limit);
    const totalPages = Math.ceil(totalCount / limit);

    res.status(200).json({
      success: true,
      data: movies,
      pagination: {
        totalCount,
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const browseMovies = async (req, res) => {
  try {
    const { genre, sortBy = 'year', order = 'desc' } = req.query;
    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

    if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1) {
      return res.status(400).json({
        success: false,
        message: 'page and limit must be positive integers'
      });
    }

    if (!ALLOWED_SORT_FIELDS.includes(sortBy)) {
      return res.status(400).json({
        success: false,
        message: `Invalid sortBy field. Allowed: ${ALLOWED_SORT_FIELDS.join(', ')}`
      });
    }

    if (order !== 'asc' && order !== 'desc') {
      return res.status(400).json({
        success: false,
        message: 'order must be either "asc" or "desc"'
      });
    }

    const filter = {};
    if (genre && typeof genre === 'string' && genre.trim()) {
      filter.genre = genre.trim();
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (page - 1) * limit;

    const totalCount = await Movie.countDocuments(filter);
    const movies = await Movie.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit);
    const totalPages = Math.ceil(totalCount / limit);

    res.status(200).json({
      success: true,
      data: movies,
      pagination: {
        totalCount,
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = {
  getTopRatedMovies,
  getLatestMovies,
  getLongestMovies,
  getMoviesByTitleAZ,
  getPagedMovies,
  browseMovies
};
