const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    director: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    rating: { type: Number, required: true, min: 0, max: 10 },
    genre: { type: String, required: true, trim: true },
    duration: { type: Number, required: true },
    isOscarWinner: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Movie', movieSchema);
