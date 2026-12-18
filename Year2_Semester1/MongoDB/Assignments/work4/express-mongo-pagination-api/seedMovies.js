/**
 * ============================================================================
 * seedMovies.js - סקריפט אכלוס נתונים עצמאי (1,000 סרטים) עבור מטלה 3 ב-MongoDB
 * ============================================================================
 * 
 * הוראות הפעלה בסביבת העבודה של הסטודנט:
 * ----------------------------------------------------------------------------
 * 1. ודאו ששרת ה-MongoDB המקומי שלכם פועל (למשל דרך Compass או שירות מקומי: mongodb://localhost:27017).
 * 2. מקמו קובץ זה בתיקיית הפרויקט שלכם (למשל תחת תיקיית seeds/ או בתיקיית השורש).
 * 3. הריצו בטרמינל את הפקודה:
 *        node seedMovies.js
 *    (או אם הקובץ בתיקייה פנימית: node seeds/seedMovies.js)
 * 4. הסקריפט יתחבר למסד הנתונים, ימחק רשומות ישנות מקולקציית movies,
 *    ויטען 1,000 סרטים מגוונים עם כל 7 השדות הנדרשים לבדיקת השאילתות.
 * ============================================================================
 */

const mongoose = require('mongoose');

// הגדרת מחרוזת החיבור מתוך משתני סביבה או כתובת מקומית כברירת מחדל
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/moviesDB';

// הגדרת סכמת הסרטים (עצמאית כדי לפעול בכל סביבה ללא תלות בקבצים חיצוניים)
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

// יצירת המודל (או שימוש במודל קיים)
const Movie = mongoose.models.Movie || mongoose.model('Movie', movieSchema);

// מאגר 1,000 הסרטים המגוונים
const moviesData = [
  {
    "title": "The Shawshank Redemption",
    "director": "Frank Darabont",
    "year": 1994,
    "rating": 9.3,
    "genre": "Drama",
    "duration": 142,
    "isOscarWinner": true
  },
  {
    "title": "The Godfather",
    "director": "Francis Ford Coppola",
    "year": 1972,
    "rating": 9.2,
    "genre": "Crime",
    "duration": 175,
    "isOscarWinner": true
  },
  {
    "title": "The Dark Knight",
    "director": "Christopher Nolan",
    "year": 2008,
    "rating": 9.0,
    "genre": "Action",
    "duration": 152,
    "isOscarWinner": true
  },
  {
    "title": "Schindler's List",
    "director": "Steven Spielberg",
    "year": 1993,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 195,
    "isOscarWinner": true
  },
  {
    "title": "Pulp Fiction",
    "director": "Quentin Tarantino",
    "year": 1994,
    "rating": 8.9,
    "genre": "Crime",
    "duration": 154,
    "isOscarWinner": true
  },
  {
    "title": "Inception",
    "director": "Christopher Nolan",
    "year": 2010,
    "rating": 8.8,
    "genre": "Sci-Fi",
    "duration": 148,
    "isOscarWinner": true
  },
  {
    "title": "Fight Club",
    "director": "David Fincher",
    "year": 1999,
    "rating": 8.8,
    "genre": "Drama",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Forrest Gump",
    "director": "Robert Zemeckis",
    "year": 1994,
    "rating": 8.8,
    "genre": "Drama",
    "duration": 142,
    "isOscarWinner": true
  },
  {
    "title": "The Matrix",
    "director": "Lana Wachowski",
    "year": 1999,
    "rating": 8.7,
    "genre": "Sci-Fi",
    "duration": 136,
    "isOscarWinner": true
  },
  {
    "title": "Goodfellas",
    "director": "Martin Scorsese",
    "year": 1990,
    "rating": 8.7,
    "genre": "Crime",
    "duration": 145,
    "isOscarWinner": true
  },
  {
    "title": "Interstellar",
    "director": "Christopher Nolan",
    "year": 2014,
    "rating": 8.7,
    "genre": "Sci-Fi",
    "duration": 169,
    "isOscarWinner": true
  },
  {
    "title": "Parasite",
    "director": "Bong Joon Ho",
    "year": 2019,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 132,
    "isOscarWinner": true
  },
  {
    "title": "Spirited Away",
    "director": "Hayao Miyazaki",
    "year": 2001,
    "rating": 8.6,
    "genre": "Animation",
    "duration": 125,
    "isOscarWinner": true
  },
  {
    "title": "The Shining",
    "director": "Stanley Kubrick",
    "year": 1980,
    "rating": 8.4,
    "genre": "Horror",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "Whiplash",
    "director": "Damien Chazelle",
    "year": 2014,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 106,
    "isOscarWinner": true
  },
  {
    "title": "The Conjuring",
    "director": "James Wan",
    "year": 2013,
    "rating": 7.5,
    "genre": "Horror",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Superbad",
    "director": "Greg Mottola",
    "year": 2007,
    "rating": 7.6,
    "genre": "Comedy",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Toy Story",
    "director": "John Lasseter",
    "year": 1995,
    "rating": 8.3,
    "genre": "Animation",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Mad Max: Fury Road",
    "director": "George Miller",
    "year": 2015,
    "rating": 8.1,
    "genre": "Action",
    "duration": 120,
    "isOscarWinner": true
  },
  {
    "title": "A Quiet Place",
    "director": "John Krasinski",
    "year": 2018,
    "rating": 7.5,
    "genre": "Horror",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Gladiator",
    "director": "Ridley Scott",
    "year": 2000,
    "rating": 8.5,
    "genre": "Action",
    "duration": 155,
    "isOscarWinner": true
  },
  {
    "title": "Alien",
    "director": "Ridley Scott",
    "year": 1979,
    "rating": 8.5,
    "genre": "Horror",
    "duration": 117,
    "isOscarWinner": true
  },
  {
    "title": "Blade Runner 2049",
    "director": "Denis Villeneuve",
    "year": 2017,
    "rating": 8.0,
    "genre": "Sci-Fi",
    "duration": 164,
    "isOscarWinner": true
  },
  {
    "title": "Dune",
    "director": "Denis Villeneuve",
    "year": 2021,
    "rating": 8.0,
    "genre": "Sci-Fi",
    "duration": 155,
    "isOscarWinner": true
  },
  {
    "title": "The Grand Budapest Hotel",
    "director": "Wes Anderson",
    "year": 2014,
    "rating": 8.1,
    "genre": "Comedy",
    "duration": 99,
    "isOscarWinner": true
  },
  {
    "title": "Get Out",
    "director": "Jordan Peele",
    "year": 2017,
    "rating": 7.8,
    "genre": "Horror",
    "duration": 104,
    "isOscarWinner": true
  },
  {
    "title": "Oppenheimer",
    "director": "Christopher Nolan",
    "year": 2023,
    "rating": 8.9,
    "genre": "Drama",
    "duration": 180,
    "isOscarWinner": true
  },
  {
    "title": "Barbie",
    "director": "Greta Gerwig",
    "year": 2023,
    "rating": 7.0,
    "genre": "Comedy",
    "duration": 114,
    "isOscarWinner": true
  },
  {
    "title": "No Country for Old Men",
    "director": "Joel Coen",
    "year": 2007,
    "rating": 8.2,
    "genre": "Crime",
    "duration": 122,
    "isOscarWinner": true
  },
  {
    "title": "Coco",
    "director": "Lee Unkrich",
    "year": 2017,
    "rating": 8.4,
    "genre": "Animation",
    "duration": 105,
    "isOscarWinner": true
  },
  {
    "title": "Infinite Journey",
    "director": "David Fincher",
    "year": 1984,
    "rating": 5.2,
    "genre": "Drama",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Dream",
    "director": "Steven Spielberg",
    "year": 1971,
    "rating": 5.0,
    "genre": "Sci-Fi",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Protocol",
    "director": "Paul Thomas Anderson",
    "year": 2004,
    "rating": 6.6,
    "genre": "Adventure",
    "duration": 153,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Knight",
    "director": "Denis Villeneuve",
    "year": 2014,
    "rating": 6.6,
    "genre": "Horror",
    "duration": 97,
    "isOscarWinner": false
  },
  {
    "title": "Great Matrix: The Final Chapter",
    "director": "Martin Scorsese",
    "year": 1992,
    "rating": 8.7,
    "genre": "Romance",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Whisper",
    "director": "Peter Jackson",
    "year": 1975,
    "rating": 7.2,
    "genre": "Fantasy",
    "duration": 157,
    "isOscarWinner": false
  },
  {
    "title": "Broken Protocol",
    "director": "Steven Spielberg",
    "year": 2012,
    "rating": 5.6,
    "genre": "Horror",
    "duration": 88,
    "isOscarWinner": false
  },
  {
    "title": "Neon Galaxy",
    "director": "Joel Coen",
    "year": 2010,
    "rating": 8.6,
    "genre": "Comedy",
    "duration": 125,
    "isOscarWinner": true
  },
  {
    "title": "Frozen Horizon",
    "director": "Denis Villeneuve",
    "year": 2004,
    "rating": 8.1,
    "genre": "Comedy",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Rising Odyssey",
    "director": "Clint Eastwood",
    "year": 2019,
    "rating": 8.3,
    "genre": "Sci-Fi",
    "duration": 183,
    "isOscarWinner": true
  },
  {
    "title": "Velvet Paradox",
    "director": "Ridley Scott",
    "year": 2006,
    "rating": 8.8,
    "genre": "Animation",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Legacy",
    "director": "David Fincher",
    "year": 2017,
    "rating": 7.3,
    "genre": "Horror",
    "duration": 173,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Paradox",
    "director": "James Cameron",
    "year": 2002,
    "rating": 6.9,
    "genre": "Action",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Legacy",
    "director": "Guy Ritchie",
    "year": 2013,
    "rating": 6.6,
    "genre": "Drama",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Voyage",
    "director": "Sam Mendes",
    "year": 1970,
    "rating": 7.8,
    "genre": "Drama",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Matrix: The Final Chapter",
    "director": "Denis Villeneuve",
    "year": 1999,
    "rating": 4.5,
    "genre": "Horror",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Last Dawn",
    "director": "Tim Burton",
    "year": 2010,
    "rating": 6.0,
    "genre": "Fantasy",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "First Legacy",
    "director": "Denis Villeneuve",
    "year": 2004,
    "rating": 9.2,
    "genre": "Crime",
    "duration": 195,
    "isOscarWinner": true
  },
  {
    "title": "Velvet Destiny: 2050",
    "director": "Edgar Wright",
    "year": 2023,
    "rating": 8.5,
    "genre": "Sci-Fi",
    "duration": 85,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Dream: Rising",
    "director": "Clint Eastwood",
    "year": 1974,
    "rating": 9.3,
    "genre": "Crime",
    "duration": 176,
    "isOscarWinner": true
  },
  {
    "title": "Cyber Chronicles",
    "director": "Tim Burton",
    "year": 2008,
    "rating": 6.6,
    "genre": "Sci-Fi",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Protocol",
    "director": "Peter Jackson",
    "year": 2012,
    "rating": 7.7,
    "genre": "Adventure",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Dimension: 2050",
    "director": "Christopher Nolan",
    "year": 2007,
    "rating": 7.2,
    "genre": "Romance",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Horizon",
    "director": "Steven Spielberg",
    "year": 1984,
    "rating": 4.8,
    "genre": "Action",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Electric Horizon",
    "director": "Stanley Kubrick",
    "year": 2012,
    "rating": 6.9,
    "genre": "Crime",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Rebellion: Rising",
    "director": "Guy Ritchie",
    "year": 1996,
    "rating": 5.4,
    "genre": "Drama",
    "duration": 162,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Labyrinth",
    "director": "Joel Coen",
    "year": 2016,
    "rating": 4.8,
    "genre": "Fantasy",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Secret Echo",
    "director": "Bong Joon Ho",
    "year": 2021,
    "rating": 8.7,
    "genre": "Sci-Fi",
    "duration": 102,
    "isOscarWinner": true
  },
  {
    "title": "Silver Storm",
    "director": "Stanley Kubrick",
    "year": 1999,
    "rating": 5.7,
    "genre": "Drama",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Rising Galaxy: Ascension",
    "director": "Clint Eastwood",
    "year": 1970,
    "rating": 9.2,
    "genre": "Sci-Fi",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Echo: Part II",
    "director": "Peter Jackson",
    "year": 1986,
    "rating": 9.0,
    "genre": "Adventure",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Rising Destiny: Reborn",
    "director": "Ridley Scott",
    "year": 1973,
    "rating": 7.3,
    "genre": "Crime",
    "duration": 85,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Echo: Rising",
    "director": "Alfonso Cuaron",
    "year": 2024,
    "rating": 7.1,
    "genre": "Action",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Furious Empire: Returns",
    "director": "Damien Chazelle",
    "year": 1985,
    "rating": 6.5,
    "genre": "Romance",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Silent Dream",
    "director": "Greta Gerwig",
    "year": 2006,
    "rating": 7.1,
    "genre": "Horror",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Dimension",
    "director": "James Cameron",
    "year": 2012,
    "rating": 7.7,
    "genre": "Adventure",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Lost Knight",
    "director": "Greta Gerwig",
    "year": 1976,
    "rating": 4.9,
    "genre": "Sci-Fi",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Storm",
    "director": "Edgar Wright",
    "year": 1974,
    "rating": 8.8,
    "genre": "Animation",
    "duration": 114,
    "isOscarWinner": true
  },
  {
    "title": "Celestial Runaway",
    "director": "Guy Ritchie",
    "year": 2011,
    "rating": 7.1,
    "genre": "Fantasy",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Rising Runaway",
    "director": "Martin Scorsese",
    "year": 1978,
    "rating": 5.8,
    "genre": "Drama",
    "duration": 173,
    "isOscarWinner": false
  },
  {
    "title": "Rising Legacy",
    "director": "Jordan Peele",
    "year": 1983,
    "rating": 8.0,
    "genre": "Sci-Fi",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Dawn",
    "director": "Edgar Wright",
    "year": 2024,
    "rating": 4.7,
    "genre": "Fantasy",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Frozen City: Origins",
    "director": "Taika Waititi",
    "year": 1986,
    "rating": 5.3,
    "genre": "Adventure",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Knight: Origins",
    "director": "Sam Mendes",
    "year": 1972,
    "rating": 8.6,
    "genre": "Romance",
    "duration": 148,
    "isOscarWinner": true
  },
  {
    "title": "Brave City",
    "director": "Edgar Wright",
    "year": 2020,
    "rating": 9.3,
    "genre": "Action",
    "duration": 193,
    "isOscarWinner": true
  },
  {
    "title": "Cosmic Galaxy",
    "director": "Sam Mendes",
    "year": 1996,
    "rating": 9.3,
    "genre": "Comedy",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Last Mirage: 2050",
    "director": "Guy Ritchie",
    "year": 1996,
    "rating": 8.4,
    "genre": "Sci-Fi",
    "duration": 112,
    "isOscarWinner": true
  },
  {
    "title": "Secret Requiem",
    "director": "Tim Burton",
    "year": 2000,
    "rating": 5.6,
    "genre": "Adventure",
    "duration": 122,
    "isOscarWinner": false
  },
  {
    "title": "Iron Odyssey: Legacy",
    "director": "Peter Jackson",
    "year": 1991,
    "rating": 5.9,
    "genre": "Drama",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Labyrinth",
    "director": "Peter Jackson",
    "year": 2013,
    "rating": 9.3,
    "genre": "Crime",
    "duration": 120,
    "isOscarWinner": true
  },
  {
    "title": "Midnight Empire",
    "director": "Stanley Kubrick",
    "year": 1972,
    "rating": 5.0,
    "genre": "Thriller",
    "duration": 122,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Eclipse",
    "director": "Alfonso Cuaron",
    "year": 1977,
    "rating": 6.4,
    "genre": "Romance",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Midnight City",
    "director": "Christopher Nolan",
    "year": 2003,
    "rating": 9.0,
    "genre": "Crime",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "First Vengeance",
    "director": "Damien Chazelle",
    "year": 1991,
    "rating": 7.6,
    "genre": "Fantasy",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Iron Dawn",
    "director": "George Miller",
    "year": 1990,
    "rating": 6.5,
    "genre": "Horror",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Brave Protocol",
    "director": "Peter Jackson",
    "year": 2013,
    "rating": 8.2,
    "genre": "Comedy",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Runaway",
    "director": "George Miller",
    "year": 2020,
    "rating": 7.3,
    "genre": "Fantasy",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Prophecy",
    "director": "Ridley Scott",
    "year": 2002,
    "rating": 6.8,
    "genre": "Comedy",
    "duration": 162,
    "isOscarWinner": false
  },
  {
    "title": "Furious Kingdom",
    "director": "Taika Waititi",
    "year": 2009,
    "rating": 6.1,
    "genre": "Sci-Fi",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Iron Odyssey",
    "director": "James Cameron",
    "year": 1971,
    "rating": 4.7,
    "genre": "Adventure",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Lost Voyage",
    "director": "Taika Waititi",
    "year": 2006,
    "rating": 5.5,
    "genre": "Thriller",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Dimension: Part II",
    "director": "Edgar Wright",
    "year": 2018,
    "rating": 8.7,
    "genre": "Drama",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Voyage: Legacy",
    "director": "Spike Lee",
    "year": 2024,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Haven",
    "director": "Jordan Peele",
    "year": 1990,
    "rating": 9.2,
    "genre": "Adventure",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Prophecy",
    "director": "Rian Johnson",
    "year": 2000,
    "rating": 6.7,
    "genre": "Sci-Fi",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Haven",
    "director": "David Fincher",
    "year": 1987,
    "rating": 6.7,
    "genre": "Horror",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Matrix",
    "director": "Sam Mendes",
    "year": 1975,
    "rating": 5.2,
    "genre": "Sci-Fi",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "Wild Frontier: The Final Chapter",
    "director": "Bong Joon Ho",
    "year": 2004,
    "rating": 6.8,
    "genre": "Action",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Requiem",
    "director": "Greta Gerwig",
    "year": 2014,
    "rating": 4.6,
    "genre": "Romance",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Knight",
    "director": "Hayao Miyazaki",
    "year": 2018,
    "rating": 6.4,
    "genre": "Thriller",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Odyssey",
    "director": "Stanley Kubrick",
    "year": 1997,
    "rating": 6.9,
    "genre": "Thriller",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Chronicles",
    "director": "Spike Lee",
    "year": 1978,
    "rating": 9.3,
    "genre": "Crime",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Dream",
    "director": "James Cameron",
    "year": 1999,
    "rating": 5.4,
    "genre": "Horror",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Frontier",
    "director": "Bong Joon Ho",
    "year": 2018,
    "rating": 8.8,
    "genre": "Horror",
    "duration": 174,
    "isOscarWinner": false
  },
  {
    "title": "Furious Rebellion: Ascension",
    "director": "Steven Spielberg",
    "year": 1992,
    "rating": 5.6,
    "genre": "Drama",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Silent Journey",
    "director": "Ridley Scott",
    "year": 2023,
    "rating": 4.6,
    "genre": "Comedy",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Brave Rebellion",
    "director": "Greta Gerwig",
    "year": 1983,
    "rating": 6.8,
    "genre": "Horror",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Broken Chronicles",
    "director": "Rian Johnson",
    "year": 2015,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Secret Journey",
    "director": "Greta Gerwig",
    "year": 2013,
    "rating": 8.9,
    "genre": "Thriller",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Galaxy (1989)",
    "director": "Tim Burton",
    "year": 2013,
    "rating": 7.4,
    "genre": "Drama",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Reckless City",
    "director": "George Miller",
    "year": 2012,
    "rating": 6.3,
    "genre": "Crime",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Electric Knight",
    "director": "Clint Eastwood",
    "year": 2001,
    "rating": 5.0,
    "genre": "Animation",
    "duration": 159,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Legacy (2016)",
    "director": "Alfonso Cuaron",
    "year": 2011,
    "rating": 5.8,
    "genre": "Crime",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Voyage",
    "director": "Rian Johnson",
    "year": 2007,
    "rating": 5.8,
    "genre": "Sci-Fi",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Furious Warrior",
    "director": "David Fincher",
    "year": 2018,
    "rating": 6.8,
    "genre": "Romance",
    "duration": 163,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Matrix: 2050",
    "director": "Denis Villeneuve",
    "year": 2001,
    "rating": 5.5,
    "genre": "Horror",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Warrior",
    "director": "Alfonso Cuaron",
    "year": 1982,
    "rating": 4.9,
    "genre": "Thriller",
    "duration": 140,
    "isOscarWinner": false
  },
  {
    "title": "Rising Dimension",
    "director": "Taika Waititi",
    "year": 2015,
    "rating": 6.9,
    "genre": "Action",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Odyssey",
    "director": "David Fincher",
    "year": 1989,
    "rating": 7.8,
    "genre": "Animation",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Eclipse",
    "director": "Sam Mendes",
    "year": 1991,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Iron Shadow: Legacy",
    "director": "Bong Joon Ho",
    "year": 1977,
    "rating": 8.1,
    "genre": "Comedy",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Warrior",
    "director": "Francis Ford Coppola",
    "year": 2003,
    "rating": 7.4,
    "genre": "Drama",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "First Kingdom: Origins",
    "director": "Hayao Miyazaki",
    "year": 1970,
    "rating": 8.0,
    "genre": "Comedy",
    "duration": 113,
    "isOscarWinner": true
  },
  {
    "title": "Golden Kingdom",
    "director": "James Cameron",
    "year": 2010,
    "rating": 8.8,
    "genre": "Adventure",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Rebellion",
    "director": "Denis Villeneuve",
    "year": 1973,
    "rating": 5.7,
    "genre": "Adventure",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Lost Paradox",
    "director": "Greta Gerwig",
    "year": 2010,
    "rating": 7.9,
    "genre": "Comedy",
    "duration": 97,
    "isOscarWinner": false
  },
  {
    "title": "Iron Dream",
    "director": "Martin Scorsese",
    "year": 2005,
    "rating": 8.2,
    "genre": "Romance",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Requiem",
    "director": "Joel Coen",
    "year": 1989,
    "rating": 8.7,
    "genre": "Thriller",
    "duration": 117,
    "isOscarWinner": true
  },
  {
    "title": "Secret Frontier",
    "director": "Stanley Kubrick",
    "year": 2012,
    "rating": 4.9,
    "genre": "Sci-Fi",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Rising Horizon: The Final Chapter",
    "director": "Joel Coen",
    "year": 2014,
    "rating": 7.4,
    "genre": "Horror",
    "duration": 82,
    "isOscarWinner": false
  },
  {
    "title": "Neon Kingdom",
    "director": "Paul Thomas Anderson",
    "year": 1999,
    "rating": 4.8,
    "genre": "Sci-Fi",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Protocol",
    "director": "Sam Mendes",
    "year": 1984,
    "rating": 7.7,
    "genre": "Horror",
    "duration": 183,
    "isOscarWinner": false
  },
  {
    "title": "Golden Chronicles",
    "director": "Jordan Peele",
    "year": 2017,
    "rating": 8.5,
    "genre": "Horror",
    "duration": 134,
    "isOscarWinner": true
  },
  {
    "title": "Iron Paradox",
    "director": "Alfonso Cuaron",
    "year": 2004,
    "rating": 6.9,
    "genre": "Drama",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Silent Eclipse",
    "director": "Jordan Peele",
    "year": 1986,
    "rating": 4.6,
    "genre": "Sci-Fi",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Journey",
    "director": "Damien Chazelle",
    "year": 2022,
    "rating": 5.8,
    "genre": "Action",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Last Rebellion",
    "director": "Joel Coen",
    "year": 1987,
    "rating": 5.4,
    "genre": "Romance",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Savage Dream",
    "director": "George Miller",
    "year": 1991,
    "rating": 6.1,
    "genre": "Drama",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Matrix",
    "director": "Wes Anderson",
    "year": 1988,
    "rating": 7.7,
    "genre": "Thriller",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Silent Voyage: Reborn",
    "director": "Bong Joon Ho",
    "year": 1977,
    "rating": 9.3,
    "genre": "Thriller",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Voyage",
    "director": "Ridley Scott",
    "year": 2003,
    "rating": 6.3,
    "genre": "Adventure",
    "duration": 158,
    "isOscarWinner": false
  },
  {
    "title": "Silver Echo: Ascension",
    "director": "James Cameron",
    "year": 1988,
    "rating": 6.6,
    "genre": "Adventure",
    "duration": 93,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Dimension",
    "director": "Hayao Miyazaki",
    "year": 2005,
    "rating": 4.6,
    "genre": "Thriller",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Neon Whisper",
    "director": "Martin Scorsese",
    "year": 2011,
    "rating": 8.6,
    "genre": "Adventure",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Mirage",
    "director": "Wes Anderson",
    "year": 1985,
    "rating": 6.7,
    "genre": "Comedy",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "First Dawn",
    "director": "James Cameron",
    "year": 1974,
    "rating": 5.9,
    "genre": "Thriller",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Warrior",
    "director": "Hayao Miyazaki",
    "year": 2016,
    "rating": 6.0,
    "genre": "Romance",
    "duration": 152,
    "isOscarWinner": false
  },
  {
    "title": "Savage Legacy",
    "director": "Wes Anderson",
    "year": 1992,
    "rating": 6.1,
    "genre": "Crime",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Memory",
    "director": "Paul Thomas Anderson",
    "year": 1985,
    "rating": 7.3,
    "genre": "Sci-Fi",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Sacred City",
    "director": "Wes Anderson",
    "year": 2015,
    "rating": 9.0,
    "genre": "Thriller",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "Wild Destiny",
    "director": "James Cameron",
    "year": 2002,
    "rating": 9.2,
    "genre": "Animation",
    "duration": 189,
    "isOscarWinner": true
  },
  {
    "title": "Silver Galaxy",
    "director": "Joel Coen",
    "year": 1970,
    "rating": 8.0,
    "genre": "Thriller",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Wild Horizon",
    "director": "Stanley Kubrick",
    "year": 1991,
    "rating": 7.6,
    "genre": "Thriller",
    "duration": 161,
    "isOscarWinner": true
  },
  {
    "title": "Electric Fortress",
    "director": "Bong Joon Ho",
    "year": 2010,
    "rating": 8.0,
    "genre": "Adventure",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Lost Dimension",
    "director": "Spike Lee",
    "year": 1988,
    "rating": 9.4,
    "genre": "Drama",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Secret Prophecy: Reborn",
    "director": "Edgar Wright",
    "year": 1971,
    "rating": 4.7,
    "genre": "Action",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Vengeance",
    "director": "David Fincher",
    "year": 2003,
    "rating": 6.5,
    "genre": "Fantasy",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Last Chronicles: The Final Chapter",
    "director": "Jordan Peele",
    "year": 2013,
    "rating": 5.7,
    "genre": "Romance",
    "duration": 96,
    "isOscarWinner": false
  },
  {
    "title": "Neon Voyage",
    "director": "Joel Coen",
    "year": 1986,
    "rating": 7.8,
    "genre": "Adventure",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Chronicles: 2050",
    "director": "Greta Gerwig",
    "year": 1989,
    "rating": 7.6,
    "genre": "Thriller",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Iron Protocol",
    "director": "Tim Burton",
    "year": 2000,
    "rating": 5.0,
    "genre": "Thriller",
    "duration": 151,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Kingdom",
    "director": "Hayao Miyazaki",
    "year": 1971,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 128,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Echo",
    "director": "Rian Johnson",
    "year": 2001,
    "rating": 8.6,
    "genre": "Horror",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Odyssey",
    "director": "Jordan Peele",
    "year": 1986,
    "rating": 7.8,
    "genre": "Fantasy",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Secret City",
    "director": "Joel Coen",
    "year": 1972,
    "rating": 7.3,
    "genre": "Comedy",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Memory",
    "director": "Denis Villeneuve",
    "year": 1982,
    "rating": 5.1,
    "genre": "Crime",
    "duration": 190,
    "isOscarWinner": false
  },
  {
    "title": "Broken Haven",
    "director": "Stanley Kubrick",
    "year": 2023,
    "rating": 5.3,
    "genre": "Adventure",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Matrix",
    "director": "Joel Coen",
    "year": 1974,
    "rating": 5.2,
    "genre": "Sci-Fi",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Vengeance: The Final Chapter",
    "director": "Christopher Nolan",
    "year": 1986,
    "rating": 7.1,
    "genre": "Adventure",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Requiem",
    "director": "Guillermo del Toro",
    "year": 1976,
    "rating": 7.8,
    "genre": "Adventure",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Rising Memory",
    "director": "David Fincher",
    "year": 2011,
    "rating": 4.8,
    "genre": "Adventure",
    "duration": 194,
    "isOscarWinner": false
  },
  {
    "title": "Iron Mirage: Part II",
    "director": "Steven Spielberg",
    "year": 1989,
    "rating": 9.4,
    "genre": "Drama",
    "duration": 90,
    "isOscarWinner": true
  },
  {
    "title": "Celestial Storm",
    "director": "Guillermo del Toro",
    "year": 2012,
    "rating": 9.2,
    "genre": "Crime",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Galaxy",
    "director": "Jordan Peele",
    "year": 1996,
    "rating": 9.1,
    "genre": "Horror",
    "duration": 82,
    "isOscarWinner": false
  },
  {
    "title": "Silver Dimension",
    "director": "Martin Scorsese",
    "year": 2013,
    "rating": 6.3,
    "genre": "Fantasy",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "Golden Paradox",
    "director": "Martin Scorsese",
    "year": 2024,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 162,
    "isOscarWinner": true
  },
  {
    "title": "Eternal Echo",
    "director": "David Fincher",
    "year": 1978,
    "rating": 8.4,
    "genre": "Sci-Fi",
    "duration": 86,
    "isOscarWinner": false
  },
  {
    "title": "Great Odyssey",
    "director": "James Cameron",
    "year": 2020,
    "rating": 8.9,
    "genre": "Action",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Brave Fortress",
    "director": "Denis Villeneuve",
    "year": 1977,
    "rating": 7.7,
    "genre": "Action",
    "duration": 94,
    "isOscarWinner": true
  },
  {
    "title": "Cosmic Memory: Reborn",
    "director": "Steven Spielberg",
    "year": 1978,
    "rating": 8.1,
    "genre": "Crime",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Prophecy",
    "director": "Alfonso Cuaron",
    "year": 2007,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Silent Haven",
    "director": "Taika Waititi",
    "year": 1971,
    "rating": 4.8,
    "genre": "Adventure",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Eclipse",
    "director": "Wes Anderson",
    "year": 2015,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 193,
    "isOscarWinner": true
  },
  {
    "title": "Wild Horizon: Ascension",
    "director": "Paul Thomas Anderson",
    "year": 1990,
    "rating": 6.4,
    "genre": "Romance",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Voyage",
    "director": "George Miller",
    "year": 1976,
    "rating": 8.4,
    "genre": "Drama",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Rising Frontier",
    "director": "Edgar Wright",
    "year": 1984,
    "rating": 6.5,
    "genre": "Adventure",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Galaxy (1990)",
    "director": "Damien Chazelle",
    "year": 1986,
    "rating": 6.3,
    "genre": "Comedy",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Horizon: Returns",
    "director": "Quentin Tarantino",
    "year": 1997,
    "rating": 5.0,
    "genre": "Animation",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Brave Echo",
    "director": "Sam Mendes",
    "year": 2005,
    "rating": 6.1,
    "genre": "Drama",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Eclipse (2016)",
    "director": "Steven Spielberg",
    "year": 1988,
    "rating": 7.4,
    "genre": "Animation",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Dawn: Rising",
    "director": "David Fincher",
    "year": 2024,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Warrior",
    "director": "Guy Ritchie",
    "year": 1997,
    "rating": 8.6,
    "genre": "Romance",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Journey: Reborn",
    "director": "Spike Lee",
    "year": 1991,
    "rating": 6.2,
    "genre": "Comedy",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Wild Paradox: Part II",
    "director": "Quentin Tarantino",
    "year": 2017,
    "rating": 7.1,
    "genre": "Thriller",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Matrix: Reborn",
    "director": "Rian Johnson",
    "year": 1990,
    "rating": 8.3,
    "genre": "Romance",
    "duration": 154,
    "isOscarWinner": true
  },
  {
    "title": "Golden Legacy: Part II",
    "director": "Damien Chazelle",
    "year": 1975,
    "rating": 5.8,
    "genre": "Fantasy",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Savage Prophecy",
    "director": "Ridley Scott",
    "year": 2018,
    "rating": 7.0,
    "genre": "Animation",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Kingdom",
    "director": "Greta Gerwig",
    "year": 2001,
    "rating": 7.1,
    "genre": "Horror",
    "duration": 83,
    "isOscarWinner": false
  },
  {
    "title": "Neon Paradox",
    "director": "Steven Spielberg",
    "year": 1970,
    "rating": 5.5,
    "genre": "Sci-Fi",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Brave Shadow",
    "director": "Martin Scorsese",
    "year": 1970,
    "rating": 6.9,
    "genre": "Thriller",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Brave Requiem",
    "director": "David Fincher",
    "year": 2002,
    "rating": 7.2,
    "genre": "Fantasy",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Horizon",
    "director": "Rian Johnson",
    "year": 1972,
    "rating": 6.6,
    "genre": "Adventure",
    "duration": 195,
    "isOscarWinner": false
  },
  {
    "title": "Lost Memory",
    "director": "Greta Gerwig",
    "year": 1995,
    "rating": 8.0,
    "genre": "Thriller",
    "duration": 115,
    "isOscarWinner": true
  },
  {
    "title": "Eternal Memory: Rising",
    "director": "Clint Eastwood",
    "year": 2014,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Haven: Reborn",
    "director": "Rian Johnson",
    "year": 1991,
    "rating": 5.6,
    "genre": "Comedy",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Whisper",
    "director": "Ridley Scott",
    "year": 2019,
    "rating": 6.2,
    "genre": "Fantasy",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Wild Dimension: Reborn",
    "director": "Ridley Scott",
    "year": 1981,
    "rating": 7.5,
    "genre": "Fantasy",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Savage Voyage",
    "director": "Francis Ford Coppola",
    "year": 2007,
    "rating": 6.7,
    "genre": "Romance",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Memory: Returns",
    "director": "Wes Anderson",
    "year": 1998,
    "rating": 7.6,
    "genre": "Horror",
    "duration": 153,
    "isOscarWinner": true
  },
  {
    "title": "Fallen Horizon",
    "director": "Joel Coen",
    "year": 1972,
    "rating": 4.8,
    "genre": "Horror",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Furious Dawn",
    "director": "Greta Gerwig",
    "year": 2005,
    "rating": 9.2,
    "genre": "Action",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "First Memory",
    "director": "Alfonso Cuaron",
    "year": 1979,
    "rating": 9.2,
    "genre": "Adventure",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "Furious Dawn (1972)",
    "director": "David Fincher",
    "year": 2015,
    "rating": 6.6,
    "genre": "Adventure",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Chronicles",
    "director": "Spike Lee",
    "year": 1988,
    "rating": 6.4,
    "genre": "Animation",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Golden Matrix: Returns",
    "director": "Sam Mendes",
    "year": 2013,
    "rating": 6.4,
    "genre": "Horror",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Wild Matrix: Origins",
    "director": "Spike Lee",
    "year": 1992,
    "rating": 6.0,
    "genre": "Fantasy",
    "duration": 167,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Storm",
    "director": "Quentin Tarantino",
    "year": 1989,
    "rating": 7.2,
    "genre": "Fantasy",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Electric Storm",
    "director": "Clint Eastwood",
    "year": 2017,
    "rating": 9.4,
    "genre": "Crime",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Broken Journey",
    "director": "Denis Villeneuve",
    "year": 1983,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Neon Storm: Reborn",
    "director": "Tim Burton",
    "year": 2020,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Ancient City",
    "director": "Edgar Wright",
    "year": 2019,
    "rating": 7.5,
    "genre": "Romance",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Last Chronicles",
    "director": "Steven Spielberg",
    "year": 1996,
    "rating": 6.3,
    "genre": "Sci-Fi",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Prophecy: Legacy",
    "director": "Hayao Miyazaki",
    "year": 2021,
    "rating": 8.3,
    "genre": "Sci-Fi",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Silver Voyage",
    "director": "Francis Ford Coppola",
    "year": 1994,
    "rating": 7.0,
    "genre": "Thriller",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "First Storm",
    "director": "Steven Spielberg",
    "year": 2011,
    "rating": 6.9,
    "genre": "Animation",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Secret Haven",
    "director": "Hayao Miyazaki",
    "year": 1975,
    "rating": 8.2,
    "genre": "Horror",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Dream",
    "director": "David Fincher",
    "year": 2022,
    "rating": 6.7,
    "genre": "Animation",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Mirage: Ascension",
    "director": "Guillermo del Toro",
    "year": 1985,
    "rating": 6.4,
    "genre": "Drama",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Neon Journey",
    "director": "Martin Scorsese",
    "year": 2023,
    "rating": 8.0,
    "genre": "Animation",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Silent Kingdom",
    "director": "Wes Anderson",
    "year": 2014,
    "rating": 8.6,
    "genre": "Adventure",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Shadow: Origins",
    "director": "Sam Mendes",
    "year": 2016,
    "rating": 7.5,
    "genre": "Thriller",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Runaway: Legacy",
    "director": "George Miller",
    "year": 2010,
    "rating": 8.4,
    "genre": "Adventure",
    "duration": 86,
    "isOscarWinner": true
  },
  {
    "title": "Savage Fortress: Ascension",
    "director": "Greta Gerwig",
    "year": 1985,
    "rating": 8.0,
    "genre": "Horror",
    "duration": 132,
    "isOscarWinner": true
  },
  {
    "title": "Phantom Dimension",
    "director": "Denis Villeneuve",
    "year": 2012,
    "rating": 7.8,
    "genre": "Crime",
    "duration": 124,
    "isOscarWinner": true
  },
  {
    "title": "Ancient Fortress",
    "director": "Alfonso Cuaron",
    "year": 2005,
    "rating": 4.6,
    "genre": "Adventure",
    "duration": 83,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Vengeance",
    "director": "Christopher Nolan",
    "year": 1992,
    "rating": 8.4,
    "genre": "Animation",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Electric Storm: Ascension",
    "director": "Bong Joon Ho",
    "year": 2022,
    "rating": 7.6,
    "genre": "Fantasy",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Empire",
    "director": "Quentin Tarantino",
    "year": 2015,
    "rating": 8.3,
    "genre": "Adventure",
    "duration": 82,
    "isOscarWinner": true
  },
  {
    "title": "Silent Protocol",
    "director": "Bong Joon Ho",
    "year": 1989,
    "rating": 7.0,
    "genre": "Crime",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Midnight City (1982)",
    "director": "Hayao Miyazaki",
    "year": 1992,
    "rating": 8.7,
    "genre": "Action",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Broken Eclipse",
    "director": "Rian Johnson",
    "year": 1998,
    "rating": 8.9,
    "genre": "Thriller",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Savage Vengeance",
    "director": "Alfonso Cuaron",
    "year": 1987,
    "rating": 8.4,
    "genre": "Thriller",
    "duration": 88,
    "isOscarWinner": false
  },
  {
    "title": "Last Fortress",
    "director": "Martin Scorsese",
    "year": 1975,
    "rating": 6.1,
    "genre": "Horror",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Silver Eclipse: Rising",
    "director": "Guillermo del Toro",
    "year": 1998,
    "rating": 4.7,
    "genre": "Animation",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Warrior",
    "director": "Guy Ritchie",
    "year": 1973,
    "rating": 4.9,
    "genre": "Fantasy",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Broken Dawn",
    "director": "Damien Chazelle",
    "year": 1980,
    "rating": 9.2,
    "genre": "Comedy",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Silent Storm: 2050",
    "director": "Guillermo del Toro",
    "year": 1994,
    "rating": 9.2,
    "genre": "Action",
    "duration": 155,
    "isOscarWinner": true
  },
  {
    "title": "Silver Vengeance",
    "director": "Francis Ford Coppola",
    "year": 1974,
    "rating": 7.3,
    "genre": "Crime",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Memory",
    "director": "David Fincher",
    "year": 1977,
    "rating": 4.6,
    "genre": "Comedy",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Requiem (1977)",
    "director": "Stanley Kubrick",
    "year": 2019,
    "rating": 5.8,
    "genre": "Adventure",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Destiny: Origins",
    "director": "Tim Burton",
    "year": 1974,
    "rating": 6.7,
    "genre": "Adventure",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Labyrinth",
    "director": "Sam Mendes",
    "year": 2004,
    "rating": 5.9,
    "genre": "Horror",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Empire",
    "director": "Alfonso Cuaron",
    "year": 1984,
    "rating": 5.1,
    "genre": "Sci-Fi",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Brave Dimension",
    "director": "Christopher Nolan",
    "year": 1993,
    "rating": 7.2,
    "genre": "Animation",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Rising Storm",
    "director": "Quentin Tarantino",
    "year": 1974,
    "rating": 6.0,
    "genre": "Adventure",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Mirage",
    "director": "Quentin Tarantino",
    "year": 1978,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Storm",
    "director": "Francis Ford Coppola",
    "year": 2005,
    "rating": 7.6,
    "genre": "Comedy",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Dawn",
    "director": "Steven Spielberg",
    "year": 2023,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Chronicles",
    "director": "Paul Thomas Anderson",
    "year": 1984,
    "rating": 6.2,
    "genre": "Crime",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Dream",
    "director": "Taika Waititi",
    "year": 2005,
    "rating": 5.8,
    "genre": "Fantasy",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Dream (1980)",
    "director": "Greta Gerwig",
    "year": 2007,
    "rating": 5.3,
    "genre": "Fantasy",
    "duration": 157,
    "isOscarWinner": false
  },
  {
    "title": "Electric City",
    "director": "Christopher Nolan",
    "year": 1975,
    "rating": 4.7,
    "genre": "Fantasy",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Shadow",
    "director": "Francis Ford Coppola",
    "year": 2006,
    "rating": 6.5,
    "genre": "Fantasy",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Savage Fortress",
    "director": "Hayao Miyazaki",
    "year": 2000,
    "rating": 5.7,
    "genre": "Fantasy",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Iron Voyage: Part II",
    "director": "Denis Villeneuve",
    "year": 1998,
    "rating": 6.5,
    "genre": "Adventure",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Electric Legacy",
    "director": "Paul Thomas Anderson",
    "year": 1990,
    "rating": 8.1,
    "genre": "Animation",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Broken Dawn (1990)",
    "director": "David Fincher",
    "year": 1999,
    "rating": 5.1,
    "genre": "Adventure",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Wild Galaxy: The Final Chapter",
    "director": "Tim Burton",
    "year": 2009,
    "rating": 6.5,
    "genre": "Comedy",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Memory: Origins",
    "director": "Wes Anderson",
    "year": 2002,
    "rating": 6.8,
    "genre": "Horror",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Dream (2002)",
    "director": "Joel Coen",
    "year": 1985,
    "rating": 5.6,
    "genre": "Animation",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Golden Kingdom (2023)",
    "director": "Taika Waititi",
    "year": 2013,
    "rating": 6.8,
    "genre": "Crime",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Secret Eclipse: Reborn",
    "director": "Rian Johnson",
    "year": 1993,
    "rating": 8.2,
    "genre": "Animation",
    "duration": 83,
    "isOscarWinner": false
  },
  {
    "title": "First Vengeance (1974)",
    "director": "Peter Jackson",
    "year": 2002,
    "rating": 6.7,
    "genre": "Crime",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Storm",
    "director": "Peter Jackson",
    "year": 1993,
    "rating": 8.4,
    "genre": "Animation",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "First Dawn (1972)",
    "director": "Steven Spielberg",
    "year": 1972,
    "rating": 5.2,
    "genre": "Animation",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Haven",
    "director": "Jordan Peele",
    "year": 2002,
    "rating": 5.2,
    "genre": "Romance",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Paradox",
    "director": "Rian Johnson",
    "year": 2023,
    "rating": 6.0,
    "genre": "Animation",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Fortress",
    "director": "Greta Gerwig",
    "year": 1989,
    "rating": 6.8,
    "genre": "Action",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Electric Whisper",
    "director": "Greta Gerwig",
    "year": 1989,
    "rating": 8.4,
    "genre": "Fantasy",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Odyssey",
    "director": "Greta Gerwig",
    "year": 2000,
    "rating": 5.3,
    "genre": "Fantasy",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Legacy",
    "director": "David Fincher",
    "year": 1972,
    "rating": 7.3,
    "genre": "Drama",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Prophecy",
    "director": "James Cameron",
    "year": 1996,
    "rating": 7.9,
    "genre": "Thriller",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Echo",
    "director": "Alfonso Cuaron",
    "year": 1983,
    "rating": 7.2,
    "genre": "Fantasy",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Requiem (1981)",
    "director": "Joel Coen",
    "year": 2004,
    "rating": 6.2,
    "genre": "Animation",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Rebellion: Legacy",
    "director": "Stanley Kubrick",
    "year": 2005,
    "rating": 6.0,
    "genre": "Horror",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Frontier",
    "director": "Wes Anderson",
    "year": 1990,
    "rating": 6.9,
    "genre": "Crime",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Kingdom: Ascension",
    "director": "Peter Jackson",
    "year": 1995,
    "rating": 8.5,
    "genre": "Comedy",
    "duration": 115,
    "isOscarWinner": true
  },
  {
    "title": "Furious Labyrinth",
    "director": "Taika Waititi",
    "year": 1986,
    "rating": 8.2,
    "genre": "Sci-Fi",
    "duration": 103,
    "isOscarWinner": false
  },
  {
    "title": "Rising Warrior: Legacy",
    "director": "David Fincher",
    "year": 1973,
    "rating": 7.8,
    "genre": "Crime",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Golden Galaxy",
    "director": "Paul Thomas Anderson",
    "year": 2000,
    "rating": 5.0,
    "genre": "Comedy",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "Rising Chronicles",
    "director": "Spike Lee",
    "year": 2000,
    "rating": 6.8,
    "genre": "Sci-Fi",
    "duration": 174,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Memory (1973)",
    "director": "Spike Lee",
    "year": 2019,
    "rating": 4.9,
    "genre": "Romance",
    "duration": 107,
    "isOscarWinner": false
  },
  {
    "title": "Celestial City",
    "director": "Denis Villeneuve",
    "year": 1996,
    "rating": 8.8,
    "genre": "Comedy",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Destiny: Reborn",
    "director": "Edgar Wright",
    "year": 1972,
    "rating": 4.5,
    "genre": "Romance",
    "duration": 155,
    "isOscarWinner": false
  },
  {
    "title": "Secret Matrix",
    "director": "Taika Waititi",
    "year": 2004,
    "rating": 7.1,
    "genre": "Comedy",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Voyage",
    "director": "Guy Ritchie",
    "year": 1977,
    "rating": 6.1,
    "genre": "Adventure",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Empire: 2050",
    "director": "Guy Ritchie",
    "year": 1988,
    "rating": 7.3,
    "genre": "Sci-Fi",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Eclipse (1975)",
    "director": "Peter Jackson",
    "year": 2012,
    "rating": 5.0,
    "genre": "Comedy",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Dimension: The Final Chapter",
    "director": "David Fincher",
    "year": 1998,
    "rating": 8.2,
    "genre": "Animation",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Vengeance",
    "director": "Steven Spielberg",
    "year": 2012,
    "rating": 5.1,
    "genre": "Horror",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Dawn",
    "director": "Edgar Wright",
    "year": 2015,
    "rating": 8.3,
    "genre": "Drama",
    "duration": 159,
    "isOscarWinner": false
  },
  {
    "title": "Neon Odyssey",
    "director": "Wes Anderson",
    "year": 1979,
    "rating": 6.7,
    "genre": "Romance",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Rebellion",
    "director": "Guy Ritchie",
    "year": 2012,
    "rating": 8.5,
    "genre": "Sci-Fi",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Furious Haven",
    "director": "Paul Thomas Anderson",
    "year": 1993,
    "rating": 4.9,
    "genre": "Romance",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Golden Dawn: Ascension",
    "director": "James Cameron",
    "year": 1980,
    "rating": 6.1,
    "genre": "Crime",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Frontier",
    "director": "Wes Anderson",
    "year": 1975,
    "rating": 8.9,
    "genre": "Adventure",
    "duration": 181,
    "isOscarWinner": true
  },
  {
    "title": "Brave Dawn",
    "director": "Greta Gerwig",
    "year": 1973,
    "rating": 7.2,
    "genre": "Fantasy",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Iron Journey",
    "director": "Clint Eastwood",
    "year": 1970,
    "rating": 8.2,
    "genre": "Romance",
    "duration": 87,
    "isOscarWinner": true
  },
  {
    "title": "Phantom Horizon (1973)",
    "director": "Spike Lee",
    "year": 1974,
    "rating": 9.3,
    "genre": "Adventure",
    "duration": 82,
    "isOscarWinner": true
  },
  {
    "title": "Last Storm",
    "director": "Rian Johnson",
    "year": 2011,
    "rating": 9.2,
    "genre": "Animation",
    "duration": 192,
    "isOscarWinner": true
  },
  {
    "title": "Rogue Requiem: Ascension",
    "director": "James Cameron",
    "year": 2011,
    "rating": 8.7,
    "genre": "Drama",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Brave Odyssey",
    "director": "Francis Ford Coppola",
    "year": 1971,
    "rating": 9.3,
    "genre": "Adventure",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Odyssey: 2050",
    "director": "James Cameron",
    "year": 1987,
    "rating": 5.4,
    "genre": "Drama",
    "duration": 82,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Journey: Returns",
    "director": "Martin Scorsese",
    "year": 2008,
    "rating": 4.7,
    "genre": "Romance",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Golden Dimension",
    "director": "Peter Jackson",
    "year": 1998,
    "rating": 5.6,
    "genre": "Sci-Fi",
    "duration": 174,
    "isOscarWinner": false
  },
  {
    "title": "Golden Storm",
    "director": "Hayao Miyazaki",
    "year": 1984,
    "rating": 8.5,
    "genre": "Romance",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Dimension (1979)",
    "director": "Damien Chazelle",
    "year": 2003,
    "rating": 5.6,
    "genre": "Horror",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Golden Empire",
    "director": "George Miller",
    "year": 2005,
    "rating": 6.9,
    "genre": "Animation",
    "duration": 198,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Haven",
    "director": "George Miller",
    "year": 1996,
    "rating": 5.2,
    "genre": "Thriller",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Rebellion: Legacy",
    "director": "Hayao Miyazaki",
    "year": 2024,
    "rating": 8.0,
    "genre": "Adventure",
    "duration": 195,
    "isOscarWinner": true
  },
  {
    "title": "Sacred Mirage (1978)",
    "director": "Peter Jackson",
    "year": 1985,
    "rating": 5.7,
    "genre": "Animation",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Furious Prophecy",
    "director": "Quentin Tarantino",
    "year": 2004,
    "rating": 8.1,
    "genre": "Sci-Fi",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Silent Horizon: Ascension",
    "director": "Ridley Scott",
    "year": 2000,
    "rating": 5.5,
    "genre": "Animation",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Frontier",
    "director": "Rian Johnson",
    "year": 1977,
    "rating": 8.2,
    "genre": "Adventure",
    "duration": 195,
    "isOscarWinner": true
  },
  {
    "title": "Great Paradox",
    "director": "Sam Mendes",
    "year": 1990,
    "rating": 8.3,
    "genre": "Thriller",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Vengeance (2001)",
    "director": "Joel Coen",
    "year": 1976,
    "rating": 8.4,
    "genre": "Adventure",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Broken Memory",
    "director": "Greta Gerwig",
    "year": 1984,
    "rating": 8.1,
    "genre": "Action",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Kingdom: 2050",
    "director": "David Fincher",
    "year": 1994,
    "rating": 7.3,
    "genre": "Sci-Fi",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Rising Matrix",
    "director": "Clint Eastwood",
    "year": 2001,
    "rating": 9.2,
    "genre": "Fantasy",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Chronicles: Ascension",
    "director": "Wes Anderson",
    "year": 1981,
    "rating": 9.0,
    "genre": "Crime",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Lost Echo",
    "director": "George Miller",
    "year": 1978,
    "rating": 8.6,
    "genre": "Sci-Fi",
    "duration": 86,
    "isOscarWinner": true
  },
  {
    "title": "Fallen Voyage (2009)",
    "director": "Taika Waititi",
    "year": 2012,
    "rating": 9.1,
    "genre": "Adventure",
    "duration": 162,
    "isOscarWinner": true
  },
  {
    "title": "Rising Mirage: Ascension",
    "director": "Rian Johnson",
    "year": 1987,
    "rating": 7.1,
    "genre": "Horror",
    "duration": 80,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Eclipse",
    "director": "Spike Lee",
    "year": 1981,
    "rating": 5.0,
    "genre": "Drama",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Wild Dimension: Ascension",
    "director": "Stanley Kubrick",
    "year": 2022,
    "rating": 6.2,
    "genre": "Thriller",
    "duration": 88,
    "isOscarWinner": false
  },
  {
    "title": "Broken Paradox",
    "director": "David Fincher",
    "year": 2014,
    "rating": 5.6,
    "genre": "Fantasy",
    "duration": 183,
    "isOscarWinner": false
  },
  {
    "title": "Furious City: The Final Chapter",
    "director": "Peter Jackson",
    "year": 2005,
    "rating": 6.8,
    "genre": "Fantasy",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Dream",
    "director": "George Miller",
    "year": 2011,
    "rating": 8.3,
    "genre": "Romance",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Silent Odyssey: Rising",
    "director": "Stanley Kubrick",
    "year": 1972,
    "rating": 9.0,
    "genre": "Fantasy",
    "duration": 196,
    "isOscarWinner": true
  },
  {
    "title": "Celestial City: 2050",
    "director": "Christopher Nolan",
    "year": 1983,
    "rating": 7.4,
    "genre": "Thriller",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Lost Runaway: Legacy",
    "director": "Greta Gerwig",
    "year": 2023,
    "rating": 8.7,
    "genre": "Fantasy",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Brave Dream",
    "director": "Guillermo del Toro",
    "year": 1973,
    "rating": 5.0,
    "genre": "Sci-Fi",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Lost Matrix",
    "director": "Jordan Peele",
    "year": 2008,
    "rating": 6.4,
    "genre": "Animation",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Prophecy",
    "director": "Guillermo del Toro",
    "year": 2005,
    "rating": 9.1,
    "genre": "Thriller",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Furious Kingdom (2015)",
    "director": "Quentin Tarantino",
    "year": 1975,
    "rating": 5.8,
    "genre": "Thriller",
    "duration": 169,
    "isOscarWinner": false
  },
  {
    "title": "Wild Requiem",
    "director": "Martin Scorsese",
    "year": 1975,
    "rating": 4.5,
    "genre": "Horror",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Broken Warrior: Returns",
    "director": "Denis Villeneuve",
    "year": 1997,
    "rating": 6.7,
    "genre": "Crime",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Galaxy: 2050",
    "director": "Sam Mendes",
    "year": 1975,
    "rating": 7.4,
    "genre": "Animation",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Knight",
    "director": "Peter Jackson",
    "year": 2019,
    "rating": 4.9,
    "genre": "Crime",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Haven: The Final Chapter",
    "director": "Denis Villeneuve",
    "year": 1978,
    "rating": 5.8,
    "genre": "Horror",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Wild Horizon: Reborn",
    "director": "George Miller",
    "year": 1989,
    "rating": 6.9,
    "genre": "Drama",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Dimension",
    "director": "Wes Anderson",
    "year": 2008,
    "rating": 7.5,
    "genre": "Adventure",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Paradox",
    "director": "Jordan Peele",
    "year": 1994,
    "rating": 8.4,
    "genre": "Animation",
    "duration": 134,
    "isOscarWinner": true
  },
  {
    "title": "Brave Runaway",
    "director": "Paul Thomas Anderson",
    "year": 1982,
    "rating": 6.8,
    "genre": "Comedy",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Kingdom",
    "director": "Taika Waititi",
    "year": 2001,
    "rating": 9.2,
    "genre": "Sci-Fi",
    "duration": 119,
    "isOscarWinner": true
  },
  {
    "title": "Atomic Vengeance: Legacy",
    "director": "Greta Gerwig",
    "year": 2004,
    "rating": 5.4,
    "genre": "Crime",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Frontier",
    "director": "Hayao Miyazaki",
    "year": 2023,
    "rating": 7.9,
    "genre": "Thriller",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Iron Dimension",
    "director": "James Cameron",
    "year": 2015,
    "rating": 6.6,
    "genre": "Thriller",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Silver Rebellion",
    "director": "Sam Mendes",
    "year": 2002,
    "rating": 9.0,
    "genre": "Thriller",
    "duration": 147,
    "isOscarWinner": true
  },
  {
    "title": "Broken Fortress",
    "director": "Spike Lee",
    "year": 1975,
    "rating": 5.0,
    "genre": "Sci-Fi",
    "duration": 162,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Chronicles",
    "director": "Steven Spielberg",
    "year": 2006,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 160,
    "isOscarWinner": true
  },
  {
    "title": "Electric Eclipse: Returns",
    "director": "Stanley Kubrick",
    "year": 1984,
    "rating": 7.0,
    "genre": "Crime",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Odyssey (1995)",
    "director": "Joel Coen",
    "year": 2019,
    "rating": 7.8,
    "genre": "Crime",
    "duration": 97,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Rebellion: The Final Chapter",
    "director": "Spike Lee",
    "year": 1975,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 122,
    "isOscarWinner": false
  },
  {
    "title": "Iron Matrix",
    "director": "Ridley Scott",
    "year": 2003,
    "rating": 6.9,
    "genre": "Adventure",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Silver Prophecy",
    "director": "Hayao Miyazaki",
    "year": 1972,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 80,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Dimension",
    "director": "Sam Mendes",
    "year": 1980,
    "rating": 6.1,
    "genre": "Thriller",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Neon Paradox (1981)",
    "director": "Taika Waititi",
    "year": 2012,
    "rating": 6.6,
    "genre": "Action",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "First Prophecy",
    "director": "Peter Jackson",
    "year": 1970,
    "rating": 8.0,
    "genre": "Sci-Fi",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Lost Galaxy",
    "director": "Sam Mendes",
    "year": 1981,
    "rating": 6.3,
    "genre": "Sci-Fi",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Shadow",
    "director": "Wes Anderson",
    "year": 2003,
    "rating": 9.2,
    "genre": "Animation",
    "duration": 154,
    "isOscarWinner": true
  },
  {
    "title": "Atomic Whisper",
    "director": "Tim Burton",
    "year": 1999,
    "rating": 7.5,
    "genre": "Fantasy",
    "duration": 168,
    "isOscarWinner": false
  },
  {
    "title": "Furious Storm",
    "director": "David Fincher",
    "year": 1989,
    "rating": 5.1,
    "genre": "Animation",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Wild Dawn",
    "director": "Jordan Peele",
    "year": 1978,
    "rating": 7.3,
    "genre": "Thriller",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Savage Fortress (2011)",
    "director": "Spike Lee",
    "year": 1981,
    "rating": 7.2,
    "genre": "Adventure",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Brave Empire",
    "director": "Joel Coen",
    "year": 2009,
    "rating": 4.8,
    "genre": "Animation",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Savage Storm: The Final Chapter",
    "director": "Sam Mendes",
    "year": 2002,
    "rating": 7.7,
    "genre": "Thriller",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Silver Destiny: Part II",
    "director": "Guy Ritchie",
    "year": 2018,
    "rating": 5.6,
    "genre": "Action",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Neon Fortress",
    "director": "Francis Ford Coppola",
    "year": 1999,
    "rating": 7.3,
    "genre": "Adventure",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Whisper (1987)",
    "director": "Francis Ford Coppola",
    "year": 2004,
    "rating": 8.5,
    "genre": "Animation",
    "duration": 147,
    "isOscarWinner": true
  },
  {
    "title": "Silver Fortress: The Final Chapter",
    "director": "Martin Scorsese",
    "year": 2017,
    "rating": 8.6,
    "genre": "Sci-Fi",
    "duration": 116,
    "isOscarWinner": true
  },
  {
    "title": "Midnight Labyrinth",
    "director": "Quentin Tarantino",
    "year": 1998,
    "rating": 8.7,
    "genre": "Drama",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Eclipse: Origins",
    "director": "Guy Ritchie",
    "year": 1983,
    "rating": 8.5,
    "genre": "Action",
    "duration": 150,
    "isOscarWinner": true
  },
  {
    "title": "Frozen Fortress: Reborn",
    "director": "Hayao Miyazaki",
    "year": 2006,
    "rating": 5.8,
    "genre": "Crime",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Secret Storm",
    "director": "Guy Ritchie",
    "year": 1996,
    "rating": 9.0,
    "genre": "Horror",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Brave Dimension: 2050",
    "director": "Clint Eastwood",
    "year": 1985,
    "rating": 8.2,
    "genre": "Fantasy",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Mirage (1974)",
    "director": "Taika Waititi",
    "year": 2020,
    "rating": 8.8,
    "genre": "Drama",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Broken Voyage",
    "director": "Bong Joon Ho",
    "year": 2007,
    "rating": 4.5,
    "genre": "Drama",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Labyrinth",
    "director": "Guy Ritchie",
    "year": 2004,
    "rating": 6.4,
    "genre": "Thriller",
    "duration": 183,
    "isOscarWinner": false
  },
  {
    "title": "Great Destiny",
    "director": "Clint Eastwood",
    "year": 1988,
    "rating": 6.2,
    "genre": "Romance",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Destiny",
    "director": "Edgar Wright",
    "year": 2013,
    "rating": 8.2,
    "genre": "Action",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Whisper",
    "director": "Denis Villeneuve",
    "year": 1998,
    "rating": 6.7,
    "genre": "Thriller",
    "duration": 103,
    "isOscarWinner": false
  },
  {
    "title": "Brave Runaway: Reborn",
    "director": "Quentin Tarantino",
    "year": 2011,
    "rating": 6.3,
    "genre": "Drama",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Echo",
    "director": "Hayao Miyazaki",
    "year": 2016,
    "rating": 7.9,
    "genre": "Sci-Fi",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Secret Knight: Returns",
    "director": "James Cameron",
    "year": 2007,
    "rating": 5.6,
    "genre": "Fantasy",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Knight (2022)",
    "director": "Martin Scorsese",
    "year": 1997,
    "rating": 7.9,
    "genre": "Adventure",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Furious Galaxy: 2050",
    "director": "Edgar Wright",
    "year": 1989,
    "rating": 5.2,
    "genre": "Comedy",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Wild Horizon (1970)",
    "director": "Jordan Peele",
    "year": 2011,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Great Legacy",
    "director": "Jordan Peele",
    "year": 2013,
    "rating": 6.7,
    "genre": "Sci-Fi",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Secret Storm (2007)",
    "director": "Rian Johnson",
    "year": 1994,
    "rating": 6.2,
    "genre": "Thriller",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Brave Dimension (1975)",
    "director": "David Fincher",
    "year": 2005,
    "rating": 7.4,
    "genre": "Romance",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Runaway: Ascension",
    "director": "Ridley Scott",
    "year": 2017,
    "rating": 6.4,
    "genre": "Fantasy",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Destiny",
    "director": "David Fincher",
    "year": 2001,
    "rating": 7.6,
    "genre": "Drama",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Vengeance",
    "director": "James Cameron",
    "year": 1994,
    "rating": 8.7,
    "genre": "Romance",
    "duration": 131,
    "isOscarWinner": true
  },
  {
    "title": "Last Rebellion (2019)",
    "director": "Quentin Tarantino",
    "year": 1971,
    "rating": 7.4,
    "genre": "Action",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Great City",
    "director": "Guy Ritchie",
    "year": 1995,
    "rating": 7.0,
    "genre": "Fantasy",
    "duration": 169,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Mirage",
    "director": "Peter Jackson",
    "year": 1975,
    "rating": 7.6,
    "genre": "Crime",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Furious Runaway: Legacy",
    "director": "Guy Ritchie",
    "year": 1979,
    "rating": 7.1,
    "genre": "Thriller",
    "duration": 153,
    "isOscarWinner": false
  },
  {
    "title": "Lost Runaway",
    "director": "Rian Johnson",
    "year": 2024,
    "rating": 5.7,
    "genre": "Sci-Fi",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Whisper",
    "director": "Jordan Peele",
    "year": 1973,
    "rating": 6.0,
    "genre": "Fantasy",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "Last Whisper: Origins",
    "director": "Paul Thomas Anderson",
    "year": 1970,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Shadow: Origins",
    "director": "Rian Johnson",
    "year": 2019,
    "rating": 8.8,
    "genre": "Drama",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Warrior (1986)",
    "director": "Paul Thomas Anderson",
    "year": 2006,
    "rating": 7.6,
    "genre": "Adventure",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Golden Destiny",
    "director": "Denis Villeneuve",
    "year": 1993,
    "rating": 5.3,
    "genre": "Drama",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Whisper: Ascension",
    "director": "Christopher Nolan",
    "year": 1972,
    "rating": 8.7,
    "genre": "Action",
    "duration": 109,
    "isOscarWinner": true
  },
  {
    "title": "Broken Requiem",
    "director": "Denis Villeneuve",
    "year": 2024,
    "rating": 4.7,
    "genre": "Fantasy",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Neon Memory: 2050",
    "director": "Stanley Kubrick",
    "year": 2022,
    "rating": 4.9,
    "genre": "Animation",
    "duration": 93,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Echo: Ascension",
    "director": "Steven Spielberg",
    "year": 1995,
    "rating": 4.8,
    "genre": "Adventure",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Runaway",
    "director": "Sam Mendes",
    "year": 1999,
    "rating": 4.5,
    "genre": "Sci-Fi",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Runaway",
    "director": "David Fincher",
    "year": 1999,
    "rating": 6.3,
    "genre": "Adventure",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "First Fortress",
    "director": "David Fincher",
    "year": 1979,
    "rating": 4.5,
    "genre": "Thriller",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Neon Fortress (2023)",
    "director": "Paul Thomas Anderson",
    "year": 1970,
    "rating": 9.2,
    "genre": "Action",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Iron Galaxy: Legacy",
    "director": "George Miller",
    "year": 2001,
    "rating": 9.2,
    "genre": "Comedy",
    "duration": 169,
    "isOscarWinner": true
  },
  {
    "title": "Silent Odyssey",
    "director": "Alfonso Cuaron",
    "year": 1996,
    "rating": 7.9,
    "genre": "Animation",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Furious Galaxy",
    "director": "Taika Waititi",
    "year": 2022,
    "rating": 6.4,
    "genre": "Romance",
    "duration": 150,
    "isOscarWinner": false
  },
  {
    "title": "Golden Eclipse",
    "director": "James Cameron",
    "year": 1985,
    "rating": 5.9,
    "genre": "Animation",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Memory (1987)",
    "director": "David Fincher",
    "year": 1974,
    "rating": 9.1,
    "genre": "Comedy",
    "duration": 177,
    "isOscarWinner": true
  },
  {
    "title": "Secret Chronicles",
    "director": "Bong Joon Ho",
    "year": 1996,
    "rating": 5.1,
    "genre": "Animation",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Great Prophecy",
    "director": "Stanley Kubrick",
    "year": 2024,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Iron City: 2050",
    "director": "James Cameron",
    "year": 1975,
    "rating": 8.0,
    "genre": "Animation",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Iron Shadow",
    "director": "Denis Villeneuve",
    "year": 1971,
    "rating": 9.2,
    "genre": "Adventure",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Galaxy",
    "director": "James Cameron",
    "year": 1977,
    "rating": 4.6,
    "genre": "Sci-Fi",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "First Paradox",
    "director": "Taika Waititi",
    "year": 2011,
    "rating": 4.9,
    "genre": "Romance",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Lost Journey",
    "director": "Ridley Scott",
    "year": 2011,
    "rating": 6.7,
    "genre": "Comedy",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Electric Whisper: Rising",
    "director": "Steven Spielberg",
    "year": 1980,
    "rating": 9.0,
    "genre": "Thriller",
    "duration": 183,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Eclipse: Legacy",
    "director": "Spike Lee",
    "year": 1981,
    "rating": 5.8,
    "genre": "Adventure",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Wild City",
    "director": "Jordan Peele",
    "year": 1985,
    "rating": 7.7,
    "genre": "Adventure",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Echo: The Final Chapter",
    "director": "James Cameron",
    "year": 1996,
    "rating": 5.5,
    "genre": "Crime",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Journey",
    "director": "Guy Ritchie",
    "year": 2015,
    "rating": 6.3,
    "genre": "Crime",
    "duration": 178,
    "isOscarWinner": false
  },
  {
    "title": "Savage Labyrinth",
    "director": "Alfonso Cuaron",
    "year": 1990,
    "rating": 6.4,
    "genre": "Comedy",
    "duration": 81,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Odyssey: Reborn",
    "director": "Steven Spielberg",
    "year": 2021,
    "rating": 9.4,
    "genre": "Crime",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Galaxy: Legacy",
    "director": "Stanley Kubrick",
    "year": 2004,
    "rating": 8.5,
    "genre": "Action",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Labyrinth",
    "director": "Tim Burton",
    "year": 1981,
    "rating": 5.4,
    "genre": "Romance",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Journey",
    "director": "Guillermo del Toro",
    "year": 2006,
    "rating": 7.3,
    "genre": "Romance",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Savage Fortress (2001)",
    "director": "Steven Spielberg",
    "year": 1975,
    "rating": 4.8,
    "genre": "Romance",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Haven",
    "director": "Bong Joon Ho",
    "year": 2009,
    "rating": 5.5,
    "genre": "Comedy",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Last Memory: Origins",
    "director": "Greta Gerwig",
    "year": 2015,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Lost Vengeance",
    "director": "Damien Chazelle",
    "year": 1995,
    "rating": 7.4,
    "genre": "Animation",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Storm",
    "director": "Rian Johnson",
    "year": 1997,
    "rating": 8.4,
    "genre": "Adventure",
    "duration": 161,
    "isOscarWinner": true
  },
  {
    "title": "Rising Labyrinth: Origins",
    "director": "Peter Jackson",
    "year": 1989,
    "rating": 8.1,
    "genre": "Horror",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Paradox (2019)",
    "director": "Greta Gerwig",
    "year": 1972,
    "rating": 5.4,
    "genre": "Animation",
    "duration": 195,
    "isOscarWinner": false
  },
  {
    "title": "Neon Galaxy (1979)",
    "director": "Bong Joon Ho",
    "year": 2017,
    "rating": 4.9,
    "genre": "Animation",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Dream (2012)",
    "director": "Taika Waititi",
    "year": 2016,
    "rating": 8.8,
    "genre": "Adventure",
    "duration": 79,
    "isOscarWinner": true
  },
  {
    "title": "Cosmic Horizon",
    "director": "Guy Ritchie",
    "year": 1976,
    "rating": 8.0,
    "genre": "Action",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Chronicles",
    "director": "Wes Anderson",
    "year": 1994,
    "rating": 6.2,
    "genre": "Thriller",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Odyssey: Returns",
    "director": "Guy Ritchie",
    "year": 2024,
    "rating": 4.7,
    "genre": "Action",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Galaxy: Origins",
    "director": "Edgar Wright",
    "year": 1994,
    "rating": 5.3,
    "genre": "Drama",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Furious Matrix",
    "director": "Jordan Peele",
    "year": 2000,
    "rating": 8.0,
    "genre": "Thriller",
    "duration": 198,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Chronicles: 2050",
    "director": "Ridley Scott",
    "year": 1982,
    "rating": 6.5,
    "genre": "Crime",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Shadow",
    "director": "Hayao Miyazaki",
    "year": 1985,
    "rating": 5.0,
    "genre": "Thriller",
    "duration": 151,
    "isOscarWinner": false
  },
  {
    "title": "Rising Destiny: 2050",
    "director": "Christopher Nolan",
    "year": 1997,
    "rating": 4.9,
    "genre": "Fantasy",
    "duration": 158,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Protocol: Legacy",
    "director": "Denis Villeneuve",
    "year": 2010,
    "rating": 5.9,
    "genre": "Drama",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Runaway",
    "director": "Wes Anderson",
    "year": 2001,
    "rating": 8.9,
    "genre": "Horror",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Broken Requiem (1998)",
    "director": "Steven Spielberg",
    "year": 1986,
    "rating": 6.7,
    "genre": "Horror",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Echo: Returns",
    "director": "Quentin Tarantino",
    "year": 2012,
    "rating": 6.2,
    "genre": "Crime",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Neon Echo",
    "director": "Clint Eastwood",
    "year": 2003,
    "rating": 6.6,
    "genre": "Crime",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Dimension",
    "director": "Quentin Tarantino",
    "year": 1995,
    "rating": 8.9,
    "genre": "Action",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Legacy: Rising",
    "director": "Denis Villeneuve",
    "year": 1980,
    "rating": 9.3,
    "genre": "Sci-Fi",
    "duration": 94,
    "isOscarWinner": true
  },
  {
    "title": "Furious Eclipse: Origins",
    "director": "Clint Eastwood",
    "year": 2008,
    "rating": 5.8,
    "genre": "Drama",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Paradox",
    "director": "Tim Burton",
    "year": 1987,
    "rating": 7.0,
    "genre": "Action",
    "duration": 178,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Mirage: Origins",
    "director": "James Cameron",
    "year": 2006,
    "rating": 7.4,
    "genre": "Drama",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Secret Galaxy",
    "director": "Tim Burton",
    "year": 2004,
    "rating": 8.8,
    "genre": "Thriller",
    "duration": 111,
    "isOscarWinner": true
  },
  {
    "title": "Savage Rebellion: Reborn",
    "director": "Peter Jackson",
    "year": 1979,
    "rating": 7.5,
    "genre": "Fantasy",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Matrix",
    "director": "Steven Spielberg",
    "year": 2017,
    "rating": 6.8,
    "genre": "Horror",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Broken Journey (2020)",
    "director": "Hayao Miyazaki",
    "year": 1989,
    "rating": 5.9,
    "genre": "Adventure",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Secret Odyssey: Rising",
    "director": "Francis Ford Coppola",
    "year": 2022,
    "rating": 6.1,
    "genre": "Thriller",
    "duration": 155,
    "isOscarWinner": false
  },
  {
    "title": "Furious Protocol",
    "director": "Spike Lee",
    "year": 2022,
    "rating": 6.5,
    "genre": "Adventure",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Vengeance",
    "director": "Alfonso Cuaron",
    "year": 2020,
    "rating": 5.3,
    "genre": "Horror",
    "duration": 168,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Paradox: Ascension",
    "director": "Edgar Wright",
    "year": 2006,
    "rating": 4.6,
    "genre": "Sci-Fi",
    "duration": 190,
    "isOscarWinner": false
  },
  {
    "title": "First Echo: Rising",
    "director": "Steven Spielberg",
    "year": 1993,
    "rating": 8.0,
    "genre": "Horror",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Paradox",
    "director": "Martin Scorsese",
    "year": 2013,
    "rating": 4.6,
    "genre": "Animation",
    "duration": 140,
    "isOscarWinner": false
  },
  {
    "title": "Silver Empire",
    "director": "Wes Anderson",
    "year": 2007,
    "rating": 7.2,
    "genre": "Animation",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Dream",
    "director": "Peter Jackson",
    "year": 1973,
    "rating": 5.3,
    "genre": "Romance",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Great Odyssey (2013)",
    "director": "Ridley Scott",
    "year": 1987,
    "rating": 7.7,
    "genre": "Crime",
    "duration": 80,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Rebellion",
    "director": "Taika Waititi",
    "year": 1981,
    "rating": 7.4,
    "genre": "Action",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Runaway",
    "director": "Paul Thomas Anderson",
    "year": 2011,
    "rating": 5.8,
    "genre": "Thriller",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Voyage",
    "director": "Joel Coen",
    "year": 1989,
    "rating": 7.8,
    "genre": "Romance",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Dawn",
    "director": "Clint Eastwood",
    "year": 2023,
    "rating": 6.3,
    "genre": "Fantasy",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Runaway (2000)",
    "director": "Quentin Tarantino",
    "year": 1991,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Iron Protocol: Legacy",
    "director": "Edgar Wright",
    "year": 1973,
    "rating": 8.4,
    "genre": "Romance",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Destiny",
    "director": "Stanley Kubrick",
    "year": 1996,
    "rating": 6.5,
    "genre": "Action",
    "duration": 152,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Protocol",
    "director": "Paul Thomas Anderson",
    "year": 1984,
    "rating": 7.9,
    "genre": "Fantasy",
    "duration": 178,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Dawn",
    "director": "Denis Villeneuve",
    "year": 2023,
    "rating": 7.7,
    "genre": "Crime",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Storm",
    "director": "Rian Johnson",
    "year": 2021,
    "rating": 7.2,
    "genre": "Comedy",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Electric Dream: Legacy",
    "director": "Rian Johnson",
    "year": 1989,
    "rating": 6.6,
    "genre": "Animation",
    "duration": 125,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Kingdom",
    "director": "Martin Scorsese",
    "year": 2000,
    "rating": 4.8,
    "genre": "Fantasy",
    "duration": 152,
    "isOscarWinner": false
  },
  {
    "title": "Lost Rebellion",
    "director": "Alfonso Cuaron",
    "year": 1977,
    "rating": 8.8,
    "genre": "Thriller",
    "duration": 145,
    "isOscarWinner": true
  },
  {
    "title": "Golden Legacy: Legacy",
    "director": "Bong Joon Ho",
    "year": 1996,
    "rating": 9.3,
    "genre": "Adventure",
    "duration": 96,
    "isOscarWinner": true
  },
  {
    "title": "Last Dream",
    "director": "Taika Waititi",
    "year": 1981,
    "rating": 6.0,
    "genre": "Action",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "Silver Warrior: Origins",
    "director": "Greta Gerwig",
    "year": 2018,
    "rating": 5.3,
    "genre": "Drama",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Eclipse",
    "director": "Wes Anderson",
    "year": 1994,
    "rating": 4.5,
    "genre": "Crime",
    "duration": 103,
    "isOscarWinner": false
  },
  {
    "title": "Broken Knight",
    "director": "Francis Ford Coppola",
    "year": 2023,
    "rating": 7.1,
    "genre": "Action",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Dimension: 2050",
    "director": "Hayao Miyazaki",
    "year": 1978,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 153,
    "isOscarWinner": false
  },
  {
    "title": "Iron Chronicles: Part II",
    "director": "Hayao Miyazaki",
    "year": 1988,
    "rating": 6.7,
    "genre": "Crime",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Matrix",
    "director": "Damien Chazelle",
    "year": 1978,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "First Chronicles",
    "director": "Spike Lee",
    "year": 2021,
    "rating": 6.5,
    "genre": "Sci-Fi",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Brave Frontier",
    "director": "Greta Gerwig",
    "year": 2002,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 169,
    "isOscarWinner": false
  },
  {
    "title": "Silent Requiem",
    "director": "Stanley Kubrick",
    "year": 2019,
    "rating": 7.1,
    "genre": "Action",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Golden Galaxy (1971)",
    "director": "Steven Spielberg",
    "year": 2014,
    "rating": 5.1,
    "genre": "Adventure",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Shadow (1979)",
    "director": "Ridley Scott",
    "year": 2014,
    "rating": 7.9,
    "genre": "Action",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "Secret Haven (2008)",
    "director": "Paul Thomas Anderson",
    "year": 1978,
    "rating": 6.6,
    "genre": "Drama",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Kingdom: Returns",
    "director": "Wes Anderson",
    "year": 1982,
    "rating": 7.5,
    "genre": "Horror",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "First Labyrinth",
    "director": "Hayao Miyazaki",
    "year": 1980,
    "rating": 4.7,
    "genre": "Adventure",
    "duration": 194,
    "isOscarWinner": false
  },
  {
    "title": "Great Rebellion",
    "director": "Christopher Nolan",
    "year": 1970,
    "rating": 7.8,
    "genre": "Drama",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Savage Legacy (2019)",
    "director": "Alfonso Cuaron",
    "year": 1974,
    "rating": 8.0,
    "genre": "Drama",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Neon Voyage (1988)",
    "director": "Stanley Kubrick",
    "year": 1999,
    "rating": 4.7,
    "genre": "Comedy",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Silent Kingdom (2013)",
    "director": "Bong Joon Ho",
    "year": 1997,
    "rating": 8.1,
    "genre": "Drama",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Silent Knight",
    "director": "Damien Chazelle",
    "year": 2011,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Silver Warrior",
    "director": "Quentin Tarantino",
    "year": 1993,
    "rating": 8.5,
    "genre": "Comedy",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Requiem",
    "director": "Wes Anderson",
    "year": 2021,
    "rating": 6.6,
    "genre": "Comedy",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Brave Echo (2024)",
    "director": "Denis Villeneuve",
    "year": 1976,
    "rating": 6.5,
    "genre": "Romance",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Prophecy: The Final Chapter",
    "director": "Francis Ford Coppola",
    "year": 1992,
    "rating": 7.5,
    "genre": "Fantasy",
    "duration": 190,
    "isOscarWinner": false
  },
  {
    "title": "Brave Rebellion (1977)",
    "director": "Edgar Wright",
    "year": 1996,
    "rating": 6.7,
    "genre": "Drama",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Knight",
    "director": "Damien Chazelle",
    "year": 2003,
    "rating": 8.3,
    "genre": "Romance",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Electric Haven",
    "director": "Paul Thomas Anderson",
    "year": 2009,
    "rating": 5.0,
    "genre": "Fantasy",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Rebellion",
    "director": "Damien Chazelle",
    "year": 2011,
    "rating": 6.4,
    "genre": "Crime",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Golden Knight",
    "director": "Denis Villeneuve",
    "year": 2002,
    "rating": 8.7,
    "genre": "Adventure",
    "duration": 189,
    "isOscarWinner": true
  },
  {
    "title": "Savage Memory: Reborn",
    "director": "Steven Spielberg",
    "year": 2002,
    "rating": 5.6,
    "genre": "Fantasy",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Dimension: Rising",
    "director": "Guy Ritchie",
    "year": 2006,
    "rating": 6.7,
    "genre": "Adventure",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Whisper",
    "director": "Rian Johnson",
    "year": 2011,
    "rating": 4.6,
    "genre": "Thriller",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Silent Knight (2020)",
    "director": "Jordan Peele",
    "year": 2009,
    "rating": 7.6,
    "genre": "Crime",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Matrix",
    "director": "Steven Spielberg",
    "year": 2022,
    "rating": 5.6,
    "genre": "Adventure",
    "duration": 120,
    "isOscarWinner": false
  },
  {
    "title": "Rising Rebellion",
    "director": "Guillermo del Toro",
    "year": 2015,
    "rating": 6.7,
    "genre": "Drama",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Neon Knight",
    "director": "Clint Eastwood",
    "year": 2010,
    "rating": 9.2,
    "genre": "Horror",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Silent Chronicles",
    "director": "Clint Eastwood",
    "year": 2015,
    "rating": 8.1,
    "genre": "Thriller",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "First Protocol: The Final Chapter",
    "director": "Ridley Scott",
    "year": 1999,
    "rating": 8.5,
    "genre": "Sci-Fi",
    "duration": 169,
    "isOscarWinner": true
  },
  {
    "title": "Sacred City (2023)",
    "director": "Damien Chazelle",
    "year": 2007,
    "rating": 5.1,
    "genre": "Adventure",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Storm",
    "director": "Christopher Nolan",
    "year": 2003,
    "rating": 8.1,
    "genre": "Crime",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Dawn",
    "director": "Spike Lee",
    "year": 1981,
    "rating": 7.9,
    "genre": "Comedy",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Secret Requiem (2008)",
    "director": "Edgar Wright",
    "year": 1990,
    "rating": 7.0,
    "genre": "Thriller",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Warrior",
    "director": "Bong Joon Ho",
    "year": 1988,
    "rating": 6.7,
    "genre": "Comedy",
    "duration": 95,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Dawn",
    "director": "Paul Thomas Anderson",
    "year": 2005,
    "rating": 8.7,
    "genre": "Crime",
    "duration": 158,
    "isOscarWinner": true
  },
  {
    "title": "Great Kingdom",
    "director": "Spike Lee",
    "year": 2013,
    "rating": 5.2,
    "genre": "Fantasy",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Fortress (1990)",
    "director": "Paul Thomas Anderson",
    "year": 1977,
    "rating": 8.2,
    "genre": "Crime",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Fortress",
    "director": "Tim Burton",
    "year": 1997,
    "rating": 8.5,
    "genre": "Crime",
    "duration": 91,
    "isOscarWinner": true
  },
  {
    "title": "Wild Echo",
    "director": "Ridley Scott",
    "year": 1987,
    "rating": 8.2,
    "genre": "Comedy",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Golden Kingdom: Ascension",
    "director": "Steven Spielberg",
    "year": 1992,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Neon Requiem: Reborn",
    "director": "Paul Thomas Anderson",
    "year": 2012,
    "rating": 4.7,
    "genre": "Thriller",
    "duration": 127,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Memory",
    "director": "Steven Spielberg",
    "year": 1970,
    "rating": 8.1,
    "genre": "Sci-Fi",
    "duration": 157,
    "isOscarWinner": false
  },
  {
    "title": "Silver Odyssey",
    "director": "Paul Thomas Anderson",
    "year": 2015,
    "rating": 7.7,
    "genre": "Romance",
    "duration": 147,
    "isOscarWinner": false
  },
  {
    "title": "First Protocol",
    "director": "Denis Villeneuve",
    "year": 2013,
    "rating": 4.9,
    "genre": "Comedy",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Whisper (1997)",
    "director": "Stanley Kubrick",
    "year": 2005,
    "rating": 5.8,
    "genre": "Comedy",
    "duration": 152,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Knight",
    "director": "Paul Thomas Anderson",
    "year": 1979,
    "rating": 4.7,
    "genre": "Animation",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Golden Runaway",
    "director": "Greta Gerwig",
    "year": 2005,
    "rating": 6.3,
    "genre": "Animation",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Neon Empire",
    "director": "Guy Ritchie",
    "year": 2002,
    "rating": 5.3,
    "genre": "Crime",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Dream",
    "director": "Edgar Wright",
    "year": 1983,
    "rating": 7.8,
    "genre": "Animation",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Rebellion",
    "director": "Clint Eastwood",
    "year": 2018,
    "rating": 9.3,
    "genre": "Action",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic City",
    "director": "Bong Joon Ho",
    "year": 1994,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 127,
    "isOscarWinner": true
  },
  {
    "title": "Shadow Journey",
    "director": "Clint Eastwood",
    "year": 2019,
    "rating": 6.3,
    "genre": "Crime",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Savage City",
    "director": "Taika Waititi",
    "year": 1982,
    "rating": 6.1,
    "genre": "Drama",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Fortress",
    "director": "Taika Waititi",
    "year": 1974,
    "rating": 5.5,
    "genre": "Fantasy",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Great Eclipse",
    "director": "Ridley Scott",
    "year": 2004,
    "rating": 8.6,
    "genre": "Thriller",
    "duration": 160,
    "isOscarWinner": true
  },
  {
    "title": "Wild Journey",
    "director": "Bong Joon Ho",
    "year": 1972,
    "rating": 4.9,
    "genre": "Action",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Horizon",
    "director": "David Fincher",
    "year": 1986,
    "rating": 6.5,
    "genre": "Adventure",
    "duration": 158,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Eclipse (1994)",
    "director": "Damien Chazelle",
    "year": 1977,
    "rating": 7.1,
    "genre": "Fantasy",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Lost City",
    "director": "Quentin Tarantino",
    "year": 1992,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Furious Kingdom (1998)",
    "director": "Peter Jackson",
    "year": 1995,
    "rating": 8.5,
    "genre": "Action",
    "duration": 138,
    "isOscarWinner": true
  },
  {
    "title": "Neon Storm",
    "director": "Guy Ritchie",
    "year": 2021,
    "rating": 8.7,
    "genre": "Horror",
    "duration": 159,
    "isOscarWinner": true
  },
  {
    "title": "Broken Knight (2005)",
    "director": "James Cameron",
    "year": 1977,
    "rating": 4.7,
    "genre": "Romance",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Fortress",
    "director": "Quentin Tarantino",
    "year": 1989,
    "rating": 5.5,
    "genre": "Animation",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Dawn: Origins",
    "director": "David Fincher",
    "year": 2009,
    "rating": 8.6,
    "genre": "Sci-Fi",
    "duration": 92,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Echo (2005)",
    "director": "Joel Coen",
    "year": 2011,
    "rating": 7.2,
    "genre": "Horror",
    "duration": 163,
    "isOscarWinner": false
  },
  {
    "title": "Lost Shadow: Rising",
    "director": "Bong Joon Ho",
    "year": 1992,
    "rating": 5.1,
    "genre": "Fantasy",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Secret Kingdom",
    "director": "Edgar Wright",
    "year": 1982,
    "rating": 6.1,
    "genre": "Adventure",
    "duration": 120,
    "isOscarWinner": false
  },
  {
    "title": "Iron Legacy",
    "director": "Guillermo del Toro",
    "year": 2021,
    "rating": 6.1,
    "genre": "Thriller",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Memory: Legacy",
    "director": "Paul Thomas Anderson",
    "year": 2017,
    "rating": 7.6,
    "genre": "Horror",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Electric Rebellion",
    "director": "Guillermo del Toro",
    "year": 2019,
    "rating": 6.0,
    "genre": "Crime",
    "duration": 91,
    "isOscarWinner": false
  },
  {
    "title": "Last Dream (2024)",
    "director": "Clint Eastwood",
    "year": 1978,
    "rating": 8.9,
    "genre": "Sci-Fi",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Lost Journey (2010)",
    "director": "Christopher Nolan",
    "year": 2022,
    "rating": 7.4,
    "genre": "Thriller",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Great City (2004)",
    "director": "Edgar Wright",
    "year": 2004,
    "rating": 6.8,
    "genre": "Comedy",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Odyssey",
    "director": "Greta Gerwig",
    "year": 2016,
    "rating": 8.7,
    "genre": "Comedy",
    "duration": 137,
    "isOscarWinner": true
  },
  {
    "title": "Broken Dawn: Legacy",
    "director": "Tim Burton",
    "year": 2021,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Empire (2006)",
    "director": "Damien Chazelle",
    "year": 1979,
    "rating": 8.1,
    "genre": "Adventure",
    "duration": 198,
    "isOscarWinner": false
  },
  {
    "title": "Neon Destiny: Reborn",
    "director": "Guillermo del Toro",
    "year": 1984,
    "rating": 4.7,
    "genre": "Sci-Fi",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Broken Requiem (1999)",
    "director": "Edgar Wright",
    "year": 1972,
    "rating": 4.7,
    "genre": "Fantasy",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Secret Haven (1987)",
    "director": "Clint Eastwood",
    "year": 2017,
    "rating": 5.8,
    "genre": "Crime",
    "duration": 150,
    "isOscarWinner": false
  },
  {
    "title": "Last Requiem",
    "director": "Guillermo del Toro",
    "year": 2007,
    "rating": 7.7,
    "genre": "Drama",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Neon Haven",
    "director": "Clint Eastwood",
    "year": 1992,
    "rating": 6.9,
    "genre": "Adventure",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Dawn (1998)",
    "director": "Denis Villeneuve",
    "year": 1984,
    "rating": 4.9,
    "genre": "Fantasy",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Great Legacy: 2050",
    "director": "Jordan Peele",
    "year": 2015,
    "rating": 8.5,
    "genre": "Fantasy",
    "duration": 107,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Rebellion",
    "director": "Wes Anderson",
    "year": 1983,
    "rating": 7.4,
    "genre": "Fantasy",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Journey: Origins",
    "director": "Greta Gerwig",
    "year": 2007,
    "rating": 5.3,
    "genre": "Fantasy",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Silent Legacy: Reborn",
    "director": "Spike Lee",
    "year": 1981,
    "rating": 7.0,
    "genre": "Thriller",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Journey (2016)",
    "director": "Damien Chazelle",
    "year": 2022,
    "rating": 5.9,
    "genre": "Drama",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Silver Rebellion (1980)",
    "director": "David Fincher",
    "year": 2023,
    "rating": 6.5,
    "genre": "Comedy",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Last Dawn (2016)",
    "director": "Damien Chazelle",
    "year": 1991,
    "rating": 9.0,
    "genre": "Romance",
    "duration": 153,
    "isOscarWinner": true
  },
  {
    "title": "Rogue Requiem: Part II",
    "director": "Ridley Scott",
    "year": 2003,
    "rating": 8.7,
    "genre": "Crime",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Secret Empire",
    "director": "Jordan Peele",
    "year": 2008,
    "rating": 4.7,
    "genre": "Crime",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Dream",
    "director": "James Cameron",
    "year": 2008,
    "rating": 7.1,
    "genre": "Action",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Haven",
    "director": "Tim Burton",
    "year": 1972,
    "rating": 7.9,
    "genre": "Thriller",
    "duration": 107,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Requiem",
    "director": "Guy Ritchie",
    "year": 2017,
    "rating": 8.9,
    "genre": "Romance",
    "duration": 90,
    "isOscarWinner": false
  },
  {
    "title": "Neon Dream",
    "director": "Edgar Wright",
    "year": 2004,
    "rating": 6.5,
    "genre": "Sci-Fi",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Haven: Part II",
    "director": "Peter Jackson",
    "year": 2011,
    "rating": 5.5,
    "genre": "Animation",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Broken Galaxy: Reborn",
    "director": "Stanley Kubrick",
    "year": 2024,
    "rating": 7.1,
    "genre": "Romance",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Paradox",
    "director": "George Miller",
    "year": 2005,
    "rating": 8.3,
    "genre": "Adventure",
    "duration": 100,
    "isOscarWinner": true
  },
  {
    "title": "Rising Rebellion (1989)",
    "director": "Greta Gerwig",
    "year": 1992,
    "rating": 8.3,
    "genre": "Thriller",
    "duration": 172,
    "isOscarWinner": true
  },
  {
    "title": "Infinite Odyssey",
    "director": "Paul Thomas Anderson",
    "year": 1980,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Electric Echo: Part II",
    "director": "Guy Ritchie",
    "year": 1975,
    "rating": 8.5,
    "genre": "Adventure",
    "duration": 196,
    "isOscarWinner": true
  },
  {
    "title": "Midnight Odyssey",
    "director": "Jordan Peele",
    "year": 1972,
    "rating": 8.1,
    "genre": "Thriller",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Echo",
    "director": "Clint Eastwood",
    "year": 1981,
    "rating": 7.6,
    "genre": "Adventure",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Kingdom: Ascension",
    "director": "Alfonso Cuaron",
    "year": 2014,
    "rating": 5.6,
    "genre": "Comedy",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Silent Vengeance: Part II",
    "director": "Denis Villeneuve",
    "year": 1975,
    "rating": 9.4,
    "genre": "Thriller",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "First Haven: Returns",
    "director": "Spike Lee",
    "year": 1975,
    "rating": 7.2,
    "genre": "Crime",
    "duration": 195,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Labyrinth",
    "director": "Stanley Kubrick",
    "year": 1984,
    "rating": 7.5,
    "genre": "Sci-Fi",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Knight",
    "director": "George Miller",
    "year": 2002,
    "rating": 5.0,
    "genre": "Drama",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Matrix (2021)",
    "director": "Alfonso Cuaron",
    "year": 1986,
    "rating": 8.8,
    "genre": "Romance",
    "duration": 110,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Rebellion",
    "director": "Francis Ford Coppola",
    "year": 1991,
    "rating": 9.2,
    "genre": "Adventure",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Rebellion: Returns",
    "director": "Peter Jackson",
    "year": 2010,
    "rating": 8.4,
    "genre": "Sci-Fi",
    "duration": 164,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Labyrinth",
    "director": "Christopher Nolan",
    "year": 2014,
    "rating": 8.6,
    "genre": "Sci-Fi",
    "duration": 114,
    "isOscarWinner": true
  },
  {
    "title": "Electric Horizon (1981)",
    "director": "Wes Anderson",
    "year": 1990,
    "rating": 6.2,
    "genre": "Romance",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Last Protocol",
    "director": "Ridley Scott",
    "year": 1985,
    "rating": 8.1,
    "genre": "Horror",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Labyrinth: Returns",
    "director": "Martin Scorsese",
    "year": 1975,
    "rating": 7.8,
    "genre": "Fantasy",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Celestial City (1993)",
    "director": "Jordan Peele",
    "year": 1990,
    "rating": 6.9,
    "genre": "Romance",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Destiny: Ascension",
    "director": "Stanley Kubrick",
    "year": 1995,
    "rating": 5.6,
    "genre": "Romance",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Golden Haven",
    "director": "Wes Anderson",
    "year": 2004,
    "rating": 4.7,
    "genre": "Animation",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Last Voyage",
    "director": "Paul Thomas Anderson",
    "year": 2003,
    "rating": 6.8,
    "genre": "Action",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Great Requiem",
    "director": "Bong Joon Ho",
    "year": 1993,
    "rating": 7.5,
    "genre": "Horror",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Warrior (2009)",
    "director": "Bong Joon Ho",
    "year": 1993,
    "rating": 5.4,
    "genre": "Thriller",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Vengeance",
    "director": "Peter Jackson",
    "year": 1987,
    "rating": 6.7,
    "genre": "Romance",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Odyssey (2016)",
    "director": "Stanley Kubrick",
    "year": 2021,
    "rating": 5.7,
    "genre": "Thriller",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Protocol: Origins",
    "director": "Wes Anderson",
    "year": 2021,
    "rating": 4.5,
    "genre": "Thriller",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Brave Haven",
    "director": "Bong Joon Ho",
    "year": 2020,
    "rating": 6.9,
    "genre": "Horror",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Echo (2014)",
    "director": "Denis Villeneuve",
    "year": 1973,
    "rating": 5.6,
    "genre": "Horror",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Secret Prophecy",
    "director": "Stanley Kubrick",
    "year": 1993,
    "rating": 6.3,
    "genre": "Crime",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Labyrinth: Returns",
    "director": "Guillermo del Toro",
    "year": 2013,
    "rating": 9.2,
    "genre": "Sci-Fi",
    "duration": 151,
    "isOscarWinner": false
  },
  {
    "title": "Last Kingdom",
    "director": "Damien Chazelle",
    "year": 2002,
    "rating": 6.9,
    "genre": "Adventure",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Furious Requiem",
    "director": "Joel Coen",
    "year": 2010,
    "rating": 9.2,
    "genre": "Comedy",
    "duration": 159,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Paradox",
    "director": "Quentin Tarantino",
    "year": 1975,
    "rating": 5.3,
    "genre": "Sci-Fi",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Kingdom (2008)",
    "director": "Taika Waititi",
    "year": 1995,
    "rating": 5.8,
    "genre": "Adventure",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Broken Haven (1996)",
    "director": "Denis Villeneuve",
    "year": 1981,
    "rating": 8.7,
    "genre": "Comedy",
    "duration": 171,
    "isOscarWinner": true
  },
  {
    "title": "Midnight Dream: The Final Chapter",
    "director": "Martin Scorsese",
    "year": 1976,
    "rating": 4.8,
    "genre": "Adventure",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Golden Journey",
    "director": "Alfonso Cuaron",
    "year": 2018,
    "rating": 9.4,
    "genre": "Drama",
    "duration": 111,
    "isOscarWinner": true
  },
  {
    "title": "Rogue Runaway: Reborn",
    "director": "Joel Coen",
    "year": 2010,
    "rating": 5.1,
    "genre": "Crime",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Journey: 2050",
    "director": "Tim Burton",
    "year": 1990,
    "rating": 8.7,
    "genre": "Adventure",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Silver Storm (2014)",
    "director": "Sam Mendes",
    "year": 1981,
    "rating": 7.4,
    "genre": "Adventure",
    "duration": 158,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Eclipse",
    "director": "Taika Waititi",
    "year": 2004,
    "rating": 6.0,
    "genre": "Animation",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Odyssey (1998)",
    "director": "Hayao Miyazaki",
    "year": 1993,
    "rating": 6.5,
    "genre": "Comedy",
    "duration": 116,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Knight (2018)",
    "director": "Tim Burton",
    "year": 1978,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Destiny",
    "director": "Wes Anderson",
    "year": 1989,
    "rating": 4.5,
    "genre": "Thriller",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Odyssey (2005)",
    "director": "Guillermo del Toro",
    "year": 1982,
    "rating": 6.5,
    "genre": "Crime",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Dimension: The Final Chapter",
    "director": "Clint Eastwood",
    "year": 1994,
    "rating": 5.6,
    "genre": "Drama",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Haven",
    "director": "Spike Lee",
    "year": 2009,
    "rating": 8.5,
    "genre": "Fantasy",
    "duration": 112,
    "isOscarWinner": true
  },
  {
    "title": "Celestial Warrior",
    "director": "Tim Burton",
    "year": 1974,
    "rating": 5.4,
    "genre": "Horror",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Prophecy (2009)",
    "director": "Wes Anderson",
    "year": 1982,
    "rating": 6.1,
    "genre": "Comedy",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Journey: Returns",
    "director": "Hayao Miyazaki",
    "year": 1987,
    "rating": 5.1,
    "genre": "Adventure",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Odyssey: Part II",
    "director": "Wes Anderson",
    "year": 1983,
    "rating": 6.2,
    "genre": "Horror",
    "duration": 178,
    "isOscarWinner": false
  },
  {
    "title": "Savage Vengeance (2020)",
    "director": "Steven Spielberg",
    "year": 1991,
    "rating": 4.9,
    "genre": "Comedy",
    "duration": 85,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Paradox: Rising",
    "director": "Denis Villeneuve",
    "year": 1982,
    "rating": 8.9,
    "genre": "Horror",
    "duration": 182,
    "isOscarWinner": true
  },
  {
    "title": "The Dark Whisper",
    "director": "Paul Thomas Anderson",
    "year": 1985,
    "rating": 6.4,
    "genre": "Adventure",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Silent Protocol (2019)",
    "director": "Martin Scorsese",
    "year": 2003,
    "rating": 7.8,
    "genre": "Sci-Fi",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Iron Memory: Part II",
    "director": "Rian Johnson",
    "year": 2005,
    "rating": 7.1,
    "genre": "Horror",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Iron Protocol (1973)",
    "director": "Tim Burton",
    "year": 2012,
    "rating": 5.6,
    "genre": "Drama",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Memory: Reborn",
    "director": "Greta Gerwig",
    "year": 1977,
    "rating": 6.4,
    "genre": "Sci-Fi",
    "duration": 79,
    "isOscarWinner": false
  },
  {
    "title": "Silent Rebellion",
    "director": "James Cameron",
    "year": 1993,
    "rating": 8.3,
    "genre": "Sci-Fi",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "Electric Echo: Origins",
    "director": "Paul Thomas Anderson",
    "year": 2004,
    "rating": 8.4,
    "genre": "Comedy",
    "duration": 140,
    "isOscarWinner": true
  },
  {
    "title": "Rising Labyrinth",
    "director": "Joel Coen",
    "year": 2016,
    "rating": 5.4,
    "genre": "Thriller",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "Brave Shadow (2001)",
    "director": "Paul Thomas Anderson",
    "year": 1998,
    "rating": 7.2,
    "genre": "Crime",
    "duration": 167,
    "isOscarWinner": false
  },
  {
    "title": "Savage Protocol",
    "director": "Sam Mendes",
    "year": 1992,
    "rating": 6.1,
    "genre": "Adventure",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Rising Chronicles: Origins",
    "director": "Joel Coen",
    "year": 1988,
    "rating": 8.5,
    "genre": "Crime",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Requiem",
    "director": "Edgar Wright",
    "year": 1971,
    "rating": 7.5,
    "genre": "Animation",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Horizon",
    "director": "Sam Mendes",
    "year": 2022,
    "rating": 6.4,
    "genre": "Crime",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Savage Legacy (1990)",
    "director": "George Miller",
    "year": 2011,
    "rating": 6.1,
    "genre": "Drama",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Lost City (1978)",
    "director": "Denis Villeneuve",
    "year": 1972,
    "rating": 5.5,
    "genre": "Adventure",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Secret City (2023)",
    "director": "Peter Jackson",
    "year": 2012,
    "rating": 6.9,
    "genre": "Romance",
    "duration": 167,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Echo",
    "director": "Jordan Peele",
    "year": 2015,
    "rating": 4.8,
    "genre": "Sci-Fi",
    "duration": 161,
    "isOscarWinner": false
  },
  {
    "title": "Savage Dream (2010)",
    "director": "Steven Spielberg",
    "year": 1993,
    "rating": 7.2,
    "genre": "Thriller",
    "duration": 183,
    "isOscarWinner": false
  },
  {
    "title": "Broken Echo",
    "director": "Stanley Kubrick",
    "year": 2003,
    "rating": 4.7,
    "genre": "Drama",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Iron Horizon",
    "director": "Alfonso Cuaron",
    "year": 1976,
    "rating": 5.0,
    "genre": "Sci-Fi",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Protocol: Legacy",
    "director": "Greta Gerwig",
    "year": 2010,
    "rating": 9.1,
    "genre": "Crime",
    "duration": 173,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Labyrinth",
    "director": "Paul Thomas Anderson",
    "year": 2012,
    "rating": 6.6,
    "genre": "Drama",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Last Paradox",
    "director": "Damien Chazelle",
    "year": 1980,
    "rating": 7.1,
    "genre": "Romance",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Memory",
    "director": "Bong Joon Ho",
    "year": 2024,
    "rating": 6.3,
    "genre": "Fantasy",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Dimension (1983)",
    "director": "Peter Jackson",
    "year": 2019,
    "rating": 7.2,
    "genre": "Horror",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Silver Prophecy (1970)",
    "director": "Rian Johnson",
    "year": 1972,
    "rating": 9.3,
    "genre": "Romance",
    "duration": 80,
    "isOscarWinner": false
  },
  {
    "title": "Iron Knight",
    "director": "David Fincher",
    "year": 1983,
    "rating": 8.7,
    "genre": "Action",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Dawn",
    "director": "Spike Lee",
    "year": 2006,
    "rating": 5.3,
    "genre": "Action",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Legacy: 2050",
    "director": "Edgar Wright",
    "year": 2007,
    "rating": 5.7,
    "genre": "Horror",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Iron Dream (2006)",
    "director": "Spike Lee",
    "year": 1983,
    "rating": 8.1,
    "genre": "Animation",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Savage Galaxy",
    "director": "Hayao Miyazaki",
    "year": 1972,
    "rating": 8.1,
    "genre": "Romance",
    "duration": 126,
    "isOscarWinner": true
  },
  {
    "title": "Golden Matrix",
    "director": "Clint Eastwood",
    "year": 1997,
    "rating": 6.5,
    "genre": "Drama",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Neon Knight (2010)",
    "director": "Peter Jackson",
    "year": 1973,
    "rating": 6.0,
    "genre": "Action",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Legacy",
    "director": "Paul Thomas Anderson",
    "year": 1984,
    "rating": 5.3,
    "genre": "Fantasy",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Prophecy",
    "director": "Greta Gerwig",
    "year": 2002,
    "rating": 4.9,
    "genre": "Thriller",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Legacy: Returns",
    "director": "Wes Anderson",
    "year": 2006,
    "rating": 8.2,
    "genre": "Crime",
    "duration": 129,
    "isOscarWinner": true
  },
  {
    "title": "Atomic Dawn (2014)",
    "director": "James Cameron",
    "year": 2018,
    "rating": 5.2,
    "genre": "Crime",
    "duration": 103,
    "isOscarWinner": false
  },
  {
    "title": "Savage Paradox",
    "director": "Ridley Scott",
    "year": 2005,
    "rating": 7.5,
    "genre": "Crime",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Eclipse",
    "director": "Spike Lee",
    "year": 2006,
    "rating": 4.9,
    "genre": "Fantasy",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Vengeance",
    "director": "Bong Joon Ho",
    "year": 1992,
    "rating": 7.4,
    "genre": "Action",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Iron Chronicles",
    "director": "Jordan Peele",
    "year": 2022,
    "rating": 9.4,
    "genre": "Adventure",
    "duration": 157,
    "isOscarWinner": true
  },
  {
    "title": "Silent Odyssey: 2050",
    "director": "James Cameron",
    "year": 2018,
    "rating": 8.1,
    "genre": "Drama",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Legacy",
    "director": "Clint Eastwood",
    "year": 1988,
    "rating": 4.6,
    "genre": "Drama",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Silver Rebellion: Legacy",
    "director": "Rian Johnson",
    "year": 2004,
    "rating": 5.5,
    "genre": "Crime",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Rebellion",
    "director": "James Cameron",
    "year": 2014,
    "rating": 7.9,
    "genre": "Action",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Ancient City (1973)",
    "director": "Hayao Miyazaki",
    "year": 1982,
    "rating": 8.4,
    "genre": "Romance",
    "duration": 112,
    "isOscarWinner": true
  },
  {
    "title": "The Dark Horizon (1987)",
    "director": "Damien Chazelle",
    "year": 2024,
    "rating": 9.0,
    "genre": "Animation",
    "duration": 188,
    "isOscarWinner": true
  },
  {
    "title": "Shadow Requiem: The Final Chapter",
    "director": "Alfonso Cuaron",
    "year": 2015,
    "rating": 5.0,
    "genre": "Animation",
    "duration": 140,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Dream: Ascension",
    "director": "Joel Coen",
    "year": 2005,
    "rating": 9.0,
    "genre": "Action",
    "duration": 83,
    "isOscarWinner": true
  },
  {
    "title": "Ancient Runaway",
    "director": "Peter Jackson",
    "year": 2017,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Labyrinth (1985)",
    "director": "Alfonso Cuaron",
    "year": 1987,
    "rating": 8.5,
    "genre": "Fantasy",
    "duration": 110,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Warrior: 2050",
    "director": "Edgar Wright",
    "year": 1995,
    "rating": 7.7,
    "genre": "Drama",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Neon Mirage: Origins",
    "director": "George Miller",
    "year": 1989,
    "rating": 9.0,
    "genre": "Animation",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Brave Fortress (1982)",
    "director": "Tim Burton",
    "year": 1978,
    "rating": 6.0,
    "genre": "Crime",
    "duration": 194,
    "isOscarWinner": false
  },
  {
    "title": "Brave Eclipse",
    "director": "Francis Ford Coppola",
    "year": 1979,
    "rating": 7.7,
    "genre": "Romance",
    "duration": 195,
    "isOscarWinner": false
  },
  {
    "title": "Lost Fortress",
    "director": "Martin Scorsese",
    "year": 1981,
    "rating": 6.1,
    "genre": "Comedy",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Memory",
    "director": "George Miller",
    "year": 1996,
    "rating": 6.0,
    "genre": "Fantasy",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Legacy",
    "director": "Martin Scorsese",
    "year": 1978,
    "rating": 5.4,
    "genre": "Romance",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Odyssey",
    "director": "David Fincher",
    "year": 2013,
    "rating": 4.6,
    "genre": "Drama",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Storm (2008)",
    "director": "Wes Anderson",
    "year": 2015,
    "rating": 7.7,
    "genre": "Comedy",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Storm: Legacy",
    "director": "Steven Spielberg",
    "year": 1996,
    "rating": 8.2,
    "genre": "Action",
    "duration": 196,
    "isOscarWinner": true
  },
  {
    "title": "Sacred Odyssey",
    "director": "Ridley Scott",
    "year": 2018,
    "rating": 5.5,
    "genre": "Comedy",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Silver Destiny",
    "director": "Tim Burton",
    "year": 1999,
    "rating": 8.8,
    "genre": "Thriller",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Memory",
    "director": "Rian Johnson",
    "year": 2006,
    "rating": 7.4,
    "genre": "Crime",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Silent Haven: Rising",
    "director": "Clint Eastwood",
    "year": 1972,
    "rating": 8.8,
    "genre": "Sci-Fi",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Silent Requiem (2010)",
    "director": "Steven Spielberg",
    "year": 1982,
    "rating": 5.9,
    "genre": "Thriller",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Iron Kingdom",
    "director": "George Miller",
    "year": 1988,
    "rating": 7.5,
    "genre": "Action",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Wild Voyage",
    "director": "Joel Coen",
    "year": 1975,
    "rating": 8.0,
    "genre": "Drama",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Storm (1990)",
    "director": "Joel Coen",
    "year": 1971,
    "rating": 5.4,
    "genre": "Romance",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "First Voyage: 2050",
    "director": "Paul Thomas Anderson",
    "year": 2011,
    "rating": 8.9,
    "genre": "Comedy",
    "duration": 169,
    "isOscarWinner": true
  },
  {
    "title": "Silver Vengeance: The Final Chapter",
    "director": "Rian Johnson",
    "year": 2020,
    "rating": 9.3,
    "genre": "Romance",
    "duration": 98,
    "isOscarWinner": true
  },
  {
    "title": "Rogue City",
    "director": "Spike Lee",
    "year": 1991,
    "rating": 7.3,
    "genre": "Fantasy",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Wild Chronicles",
    "director": "Denis Villeneuve",
    "year": 2019,
    "rating": 8.0,
    "genre": "Thriller",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Silver Kingdom",
    "director": "Martin Scorsese",
    "year": 1978,
    "rating": 9.2,
    "genre": "Action",
    "duration": 157,
    "isOscarWinner": true
  },
  {
    "title": "Savage Destiny",
    "director": "Christopher Nolan",
    "year": 2008,
    "rating": 8.8,
    "genre": "Sci-Fi",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Prophecy: Part II",
    "director": "David Fincher",
    "year": 2005,
    "rating": 5.9,
    "genre": "Fantasy",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Great Echo: Part II",
    "director": "Taika Waititi",
    "year": 1992,
    "rating": 4.7,
    "genre": "Action",
    "duration": 163,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Runaway (1975)",
    "director": "Steven Spielberg",
    "year": 1976,
    "rating": 6.5,
    "genre": "Comedy",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Empire",
    "director": "Rian Johnson",
    "year": 2007,
    "rating": 6.3,
    "genre": "Action",
    "duration": 89,
    "isOscarWinner": false
  },
  {
    "title": "Iron Memory",
    "director": "Peter Jackson",
    "year": 2022,
    "rating": 4.8,
    "genre": "Thriller",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Rising Horizon",
    "director": "James Cameron",
    "year": 1977,
    "rating": 7.9,
    "genre": "Horror",
    "duration": 120,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Frontier",
    "director": "Jordan Peele",
    "year": 1973,
    "rating": 5.0,
    "genre": "Fantasy",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Furious Rebellion",
    "director": "Jordan Peele",
    "year": 2020,
    "rating": 9.3,
    "genre": "Horror",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Labyrinth",
    "director": "Jordan Peele",
    "year": 2006,
    "rating": 6.9,
    "genre": "Fantasy",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Savage Empire",
    "director": "David Fincher",
    "year": 2015,
    "rating": 5.9,
    "genre": "Sci-Fi",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Journey (2020)",
    "director": "Martin Scorsese",
    "year": 2017,
    "rating": 8.7,
    "genre": "Romance",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Rising Frontier: Legacy",
    "director": "Paul Thomas Anderson",
    "year": 1988,
    "rating": 5.7,
    "genre": "Drama",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Iron Dawn (2019)",
    "director": "Christopher Nolan",
    "year": 1977,
    "rating": 7.9,
    "genre": "Animation",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Empire: 2050",
    "director": "Spike Lee",
    "year": 2013,
    "rating": 6.8,
    "genre": "Adventure",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Silent Storm",
    "director": "Taika Waititi",
    "year": 1999,
    "rating": 8.9,
    "genre": "Crime",
    "duration": 192,
    "isOscarWinner": true
  },
  {
    "title": "Sacred Echo",
    "director": "Hayao Miyazaki",
    "year": 2006,
    "rating": 8.1,
    "genre": "Animation",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Great Matrix",
    "director": "Edgar Wright",
    "year": 2020,
    "rating": 6.2,
    "genre": "Comedy",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Matrix",
    "director": "Taika Waititi",
    "year": 2004,
    "rating": 8.6,
    "genre": "Romance",
    "duration": 155,
    "isOscarWinner": true
  },
  {
    "title": "Infinite Runaway (1990)",
    "director": "Paul Thomas Anderson",
    "year": 1972,
    "rating": 5.8,
    "genre": "Drama",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Vengeance",
    "director": "Hayao Miyazaki",
    "year": 1983,
    "rating": 7.1,
    "genre": "Comedy",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Broken City",
    "director": "Spike Lee",
    "year": 1975,
    "rating": 6.7,
    "genre": "Action",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Dawn: 2050",
    "director": "Spike Lee",
    "year": 2000,
    "rating": 8.1,
    "genre": "Crime",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Wild Galaxy",
    "director": "Alfonso Cuaron",
    "year": 2013,
    "rating": 9.4,
    "genre": "Sci-Fi",
    "duration": 170,
    "isOscarWinner": true
  },
  {
    "title": "Rogue Haven: Reborn",
    "director": "Spike Lee",
    "year": 1972,
    "rating": 7.9,
    "genre": "Romance",
    "duration": 189,
    "isOscarWinner": true
  },
  {
    "title": "Mystic City: Reborn",
    "director": "Christopher Nolan",
    "year": 2006,
    "rating": 8.2,
    "genre": "Fantasy",
    "duration": 192,
    "isOscarWinner": true
  },
  {
    "title": "First Protocol (2004)",
    "director": "Bong Joon Ho",
    "year": 2019,
    "rating": 6.7,
    "genre": "Drama",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Wild Chronicles (1970)",
    "director": "Jordan Peele",
    "year": 2005,
    "rating": 7.0,
    "genre": "Sci-Fi",
    "duration": 147,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Memory (2015)",
    "director": "Guy Ritchie",
    "year": 1988,
    "rating": 7.3,
    "genre": "Comedy",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Iron Matrix (1973)",
    "director": "James Cameron",
    "year": 1971,
    "rating": 6.8,
    "genre": "Fantasy",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Secret Requiem: The Final Chapter",
    "director": "Peter Jackson",
    "year": 1981,
    "rating": 8.0,
    "genre": "Romance",
    "duration": 158,
    "isOscarWinner": false
  },
  {
    "title": "Silver Labyrinth",
    "director": "Clint Eastwood",
    "year": 1982,
    "rating": 8.0,
    "genre": "Fantasy",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Storm: Rising",
    "director": "Martin Scorsese",
    "year": 1999,
    "rating": 6.0,
    "genre": "Fantasy",
    "duration": 168,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Rebellion: Legacy",
    "director": "James Cameron",
    "year": 2009,
    "rating": 5.8,
    "genre": "Animation",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Last Matrix",
    "director": "Edgar Wright",
    "year": 1990,
    "rating": 6.7,
    "genre": "Action",
    "duration": 86,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Whisper",
    "director": "Joel Coen",
    "year": 2024,
    "rating": 5.3,
    "genre": "Animation",
    "duration": 155,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Storm",
    "director": "Peter Jackson",
    "year": 2022,
    "rating": 8.0,
    "genre": "Drama",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Lost Runaway (1995)",
    "director": "Greta Gerwig",
    "year": 1996,
    "rating": 5.7,
    "genre": "Sci-Fi",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Rebellion",
    "director": "Bong Joon Ho",
    "year": 1983,
    "rating": 8.5,
    "genre": "Romance",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Electric Fortress (1981)",
    "director": "Damien Chazelle",
    "year": 2012,
    "rating": 4.9,
    "genre": "Romance",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Savage Whisper",
    "director": "Joel Coen",
    "year": 1990,
    "rating": 7.2,
    "genre": "Adventure",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Iron Paradox: Returns",
    "director": "Damien Chazelle",
    "year": 2022,
    "rating": 7.4,
    "genre": "Thriller",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Savage Echo: Origins",
    "director": "Edgar Wright",
    "year": 2007,
    "rating": 8.9,
    "genre": "Fantasy",
    "duration": 181,
    "isOscarWinner": true
  },
  {
    "title": "Wild Legacy",
    "director": "Hayao Miyazaki",
    "year": 1994,
    "rating": 7.5,
    "genre": "Adventure",
    "duration": 103,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Runaway",
    "director": "Spike Lee",
    "year": 2013,
    "rating": 6.0,
    "genre": "Thriller",
    "duration": 169,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Dream",
    "director": "Jordan Peele",
    "year": 2002,
    "rating": 6.5,
    "genre": "Comedy",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Echo (2005)",
    "director": "Steven Spielberg",
    "year": 1970,
    "rating": 7.9,
    "genre": "Animation",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Dimension (2007)",
    "director": "Peter Jackson",
    "year": 2010,
    "rating": 6.1,
    "genre": "Thriller",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Eclipse",
    "director": "Damien Chazelle",
    "year": 1981,
    "rating": 6.8,
    "genre": "Sci-Fi",
    "duration": 149,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Vengeance (1979)",
    "director": "Hayao Miyazaki",
    "year": 2012,
    "rating": 5.1,
    "genre": "Action",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Legacy",
    "director": "Wes Anderson",
    "year": 2012,
    "rating": 6.6,
    "genre": "Comedy",
    "duration": 88,
    "isOscarWinner": false
  },
  {
    "title": "Brave Mirage",
    "director": "Edgar Wright",
    "year": 2020,
    "rating": 7.9,
    "genre": "Thriller",
    "duration": 157,
    "isOscarWinner": false
  },
  {
    "title": "Fallen Eclipse (1998)",
    "director": "Peter Jackson",
    "year": 1992,
    "rating": 5.6,
    "genre": "Thriller",
    "duration": 155,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Destiny (1985)",
    "director": "Paul Thomas Anderson",
    "year": 2002,
    "rating": 5.8,
    "genre": "Crime",
    "duration": 151,
    "isOscarWinner": false
  },
  {
    "title": "Broken City (2006)",
    "director": "Wes Anderson",
    "year": 2015,
    "rating": 6.3,
    "genre": "Romance",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Furious Legacy",
    "director": "Alfonso Cuaron",
    "year": 2024,
    "rating": 9.3,
    "genre": "Horror",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Furious Dimension",
    "director": "Rian Johnson",
    "year": 2012,
    "rating": 9.2,
    "genre": "Drama",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Iron Echo",
    "director": "Sam Mendes",
    "year": 2019,
    "rating": 4.6,
    "genre": "Adventure",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Matrix",
    "director": "Guy Ritchie",
    "year": 1988,
    "rating": 5.9,
    "genre": "Action",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Iron Shadow: Rising",
    "director": "Greta Gerwig",
    "year": 1980,
    "rating": 7.3,
    "genre": "Fantasy",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Kingdom",
    "director": "James Cameron",
    "year": 2002,
    "rating": 4.9,
    "genre": "Horror",
    "duration": 110,
    "isOscarWinner": false
  },
  {
    "title": "Brave Warrior",
    "director": "Stanley Kubrick",
    "year": 1970,
    "rating": 8.1,
    "genre": "Romance",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Wild Prophecy",
    "director": "Denis Villeneuve",
    "year": 1986,
    "rating": 8.3,
    "genre": "Sci-Fi",
    "duration": 140,
    "isOscarWinner": true
  },
  {
    "title": "Ancient City (1975)",
    "director": "James Cameron",
    "year": 2008,
    "rating": 9.1,
    "genre": "Comedy",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Dimension",
    "director": "Rian Johnson",
    "year": 2010,
    "rating": 5.3,
    "genre": "Romance",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Echo",
    "director": "Francis Ford Coppola",
    "year": 2022,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Rebellion",
    "director": "Rian Johnson",
    "year": 2018,
    "rating": 9.0,
    "genre": "Sci-Fi",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Legacy",
    "director": "George Miller",
    "year": 1970,
    "rating": 5.9,
    "genre": "Adventure",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Haven",
    "director": "Steven Spielberg",
    "year": 1976,
    "rating": 9.0,
    "genre": "Fantasy",
    "duration": 123,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Matrix (2021)",
    "director": "Martin Scorsese",
    "year": 1986,
    "rating": 7.7,
    "genre": "Thriller",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Protocol",
    "director": "Damien Chazelle",
    "year": 2014,
    "rating": 9.4,
    "genre": "Animation",
    "duration": 148,
    "isOscarWinner": true
  },
  {
    "title": "The Dark Horizon: Returns",
    "director": "Alfonso Cuaron",
    "year": 1976,
    "rating": 7.9,
    "genre": "Animation",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Protocol: Returns",
    "director": "Steven Spielberg",
    "year": 2008,
    "rating": 7.7,
    "genre": "Sci-Fi",
    "duration": 154,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Dream (1978)",
    "director": "Peter Jackson",
    "year": 2012,
    "rating": 8.2,
    "genre": "Fantasy",
    "duration": 150,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Empire",
    "director": "Joel Coen",
    "year": 2012,
    "rating": 9.1,
    "genre": "Fantasy",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Memory",
    "director": "Francis Ford Coppola",
    "year": 1974,
    "rating": 5.9,
    "genre": "Action",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Matrix",
    "director": "Stanley Kubrick",
    "year": 2022,
    "rating": 5.8,
    "genre": "Adventure",
    "duration": 86,
    "isOscarWinner": false
  },
  {
    "title": "Savage Protocol (1981)",
    "director": "Taika Waititi",
    "year": 2001,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Frontier",
    "director": "Martin Scorsese",
    "year": 1998,
    "rating": 8.0,
    "genre": "Drama",
    "duration": 82,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Shadow (1971)",
    "director": "Edgar Wright",
    "year": 2001,
    "rating": 5.2,
    "genre": "Fantasy",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "Silent Requiem (2014)",
    "director": "Bong Joon Ho",
    "year": 1995,
    "rating": 7.3,
    "genre": "Crime",
    "duration": 168,
    "isOscarWinner": false
  },
  {
    "title": "Savage Rebellion",
    "director": "Tim Burton",
    "year": 2016,
    "rating": 8.3,
    "genre": "Drama",
    "duration": 147,
    "isOscarWinner": true
  },
  {
    "title": "Rogue Rebellion: Ascension",
    "director": "Spike Lee",
    "year": 1992,
    "rating": 6.1,
    "genre": "Horror",
    "duration": 129,
    "isOscarWinner": false
  },
  {
    "title": "Golden Dream",
    "director": "Tim Burton",
    "year": 1991,
    "rating": 4.9,
    "genre": "Adventure",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Protocol: Part II",
    "director": "Peter Jackson",
    "year": 2012,
    "rating": 5.4,
    "genre": "Thriller",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Secret Labyrinth",
    "director": "Edgar Wright",
    "year": 2010,
    "rating": 6.6,
    "genre": "Sci-Fi",
    "duration": 95,
    "isOscarWinner": false
  },
  {
    "title": "Silent Protocol: Legacy",
    "director": "Wes Anderson",
    "year": 1994,
    "rating": 4.8,
    "genre": "Crime",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Iron Destiny",
    "director": "Clint Eastwood",
    "year": 2021,
    "rating": 6.7,
    "genre": "Action",
    "duration": 82,
    "isOscarWinner": false
  },
  {
    "title": "Electric Echo",
    "director": "Rian Johnson",
    "year": 1972,
    "rating": 6.5,
    "genre": "Sci-Fi",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Voyage",
    "director": "Tim Burton",
    "year": 2004,
    "rating": 5.2,
    "genre": "Romance",
    "duration": 107,
    "isOscarWinner": false
  },
  {
    "title": "Lost City (2001)",
    "director": "Taika Waititi",
    "year": 1971,
    "rating": 6.8,
    "genre": "Romance",
    "duration": 83,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Storm: Part II",
    "director": "Edgar Wright",
    "year": 1989,
    "rating": 8.5,
    "genre": "Drama",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Lost Galaxy: Legacy",
    "director": "Quentin Tarantino",
    "year": 2021,
    "rating": 5.5,
    "genre": "Animation",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Memory: Ascension",
    "director": "James Cameron",
    "year": 1990,
    "rating": 8.6,
    "genre": "Sci-Fi",
    "duration": 175,
    "isOscarWinner": true
  },
  {
    "title": "Last Matrix: Reborn",
    "director": "James Cameron",
    "year": 2018,
    "rating": 6.5,
    "genre": "Animation",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Prophecy: Part II",
    "director": "James Cameron",
    "year": 1976,
    "rating": 8.4,
    "genre": "Fantasy",
    "duration": 156,
    "isOscarWinner": true
  },
  {
    "title": "Hidden Journey",
    "director": "Quentin Tarantino",
    "year": 1970,
    "rating": 4.5,
    "genre": "Drama",
    "duration": 168,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Mirage",
    "director": "Guy Ritchie",
    "year": 2019,
    "rating": 6.8,
    "genre": "Comedy",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Wild Warrior",
    "director": "George Miller",
    "year": 1985,
    "rating": 9.1,
    "genre": "Romance",
    "duration": 166,
    "isOscarWinner": true
  },
  {
    "title": "Last Destiny",
    "director": "Quentin Tarantino",
    "year": 2010,
    "rating": 8.5,
    "genre": "Horror",
    "duration": 122,
    "isOscarWinner": false
  },
  {
    "title": "First Whisper",
    "director": "Martin Scorsese",
    "year": 2009,
    "rating": 6.3,
    "genre": "Crime",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Neon Voyage (2012)",
    "director": "Ridley Scott",
    "year": 1987,
    "rating": 4.8,
    "genre": "Drama",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Wild Rebellion",
    "director": "Denis Villeneuve",
    "year": 2012,
    "rating": 9.0,
    "genre": "Action",
    "duration": 160,
    "isOscarWinner": true
  },
  {
    "title": "Great Eclipse (2009)",
    "director": "Guy Ritchie",
    "year": 2018,
    "rating": 6.7,
    "genre": "Drama",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "Golden Fortress: Part II",
    "director": "Wes Anderson",
    "year": 2002,
    "rating": 5.1,
    "genre": "Sci-Fi",
    "duration": 170,
    "isOscarWinner": false
  },
  {
    "title": "Silver Memory",
    "director": "Rian Johnson",
    "year": 2013,
    "rating": 8.9,
    "genre": "Sci-Fi",
    "duration": 177,
    "isOscarWinner": true
  },
  {
    "title": "Neon Galaxy: The Final Chapter",
    "director": "Tim Burton",
    "year": 1982,
    "rating": 6.3,
    "genre": "Sci-Fi",
    "duration": 87,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Destiny: The Final Chapter",
    "director": "James Cameron",
    "year": 1983,
    "rating": 9.0,
    "genre": "Adventure",
    "duration": 100,
    "isOscarWinner": true
  },
  {
    "title": "Brave Voyage",
    "director": "Taika Waititi",
    "year": 1992,
    "rating": 9.3,
    "genre": "Sci-Fi",
    "duration": 120,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Echo (1977)",
    "director": "Tim Burton",
    "year": 1999,
    "rating": 6.7,
    "genre": "Comedy",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Electric Odyssey",
    "director": "Jordan Peele",
    "year": 1980,
    "rating": 8.4,
    "genre": "Fantasy",
    "duration": 156,
    "isOscarWinner": false
  },
  {
    "title": "Rising Odyssey: Ascension",
    "director": "Wes Anderson",
    "year": 1983,
    "rating": 7.4,
    "genre": "Adventure",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Eclipse",
    "director": "David Fincher",
    "year": 1985,
    "rating": 6.1,
    "genre": "Romance",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Wild Knight",
    "director": "Steven Spielberg",
    "year": 1972,
    "rating": 9.4,
    "genre": "Crime",
    "duration": 82,
    "isOscarWinner": false
  },
  {
    "title": "Secret Prophecy (1975)",
    "director": "Sam Mendes",
    "year": 2018,
    "rating": 4.6,
    "genre": "Thriller",
    "duration": 105,
    "isOscarWinner": false
  },
  {
    "title": "Brave Labyrinth",
    "director": "Taika Waititi",
    "year": 1975,
    "rating": 4.6,
    "genre": "Fantasy",
    "duration": 117,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Voyage",
    "director": "Rian Johnson",
    "year": 2007,
    "rating": 4.6,
    "genre": "Adventure",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Brave Paradox: 2050",
    "director": "Taika Waititi",
    "year": 1999,
    "rating": 7.9,
    "genre": "Action",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Matrix (1988)",
    "director": "George Miller",
    "year": 2018,
    "rating": 5.8,
    "genre": "Romance",
    "duration": 147,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Frontier",
    "director": "Quentin Tarantino",
    "year": 2009,
    "rating": 8.8,
    "genre": "Action",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Golden Whisper",
    "director": "Joel Coen",
    "year": 2009,
    "rating": 4.7,
    "genre": "Animation",
    "duration": 100,
    "isOscarWinner": false
  },
  {
    "title": "Rising Horizon (2019)",
    "director": "Ridley Scott",
    "year": 1978,
    "rating": 9.3,
    "genre": "Sci-Fi",
    "duration": 147,
    "isOscarWinner": true
  },
  {
    "title": "Cyber Frontier",
    "director": "Francis Ford Coppola",
    "year": 1984,
    "rating": 6.1,
    "genre": "Horror",
    "duration": 142,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Warrior: 2050",
    "director": "Guillermo del Toro",
    "year": 1998,
    "rating": 6.9,
    "genre": "Crime",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Infinite Rebellion (2013)",
    "director": "Clint Eastwood",
    "year": 2004,
    "rating": 8.9,
    "genre": "Adventure",
    "duration": 157,
    "isOscarWinner": true
  },
  {
    "title": "Lost Protocol",
    "director": "Joel Coen",
    "year": 1975,
    "rating": 4.9,
    "genre": "Comedy",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Lost Galaxy: Returns",
    "director": "Paul Thomas Anderson",
    "year": 1979,
    "rating": 6.9,
    "genre": "Sci-Fi",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Kingdom (2013)",
    "director": "Sam Mendes",
    "year": 1978,
    "rating": 6.8,
    "genre": "Thriller",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Kingdom: Part II",
    "director": "Tim Burton",
    "year": 2021,
    "rating": 5.6,
    "genre": "Crime",
    "duration": 160,
    "isOscarWinner": false
  },
  {
    "title": "Electric Mirage",
    "director": "Taika Waititi",
    "year": 2011,
    "rating": 8.4,
    "genre": "Adventure",
    "duration": 153,
    "isOscarWinner": false
  },
  {
    "title": "Rising Prophecy",
    "director": "Greta Gerwig",
    "year": 1978,
    "rating": 8.9,
    "genre": "Horror",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Broken Kingdom",
    "director": "Steven Spielberg",
    "year": 1979,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Fortress (1981)",
    "director": "Clint Eastwood",
    "year": 2015,
    "rating": 7.9,
    "genre": "Fantasy",
    "duration": 179,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Whisper: 2050",
    "director": "Greta Gerwig",
    "year": 1978,
    "rating": 6.7,
    "genre": "Animation",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Great City (1992)",
    "director": "James Cameron",
    "year": 1993,
    "rating": 6.7,
    "genre": "Comedy",
    "duration": 146,
    "isOscarWinner": false
  },
  {
    "title": "Iron Whisper",
    "director": "Peter Jackson",
    "year": 2001,
    "rating": 8.3,
    "genre": "Adventure",
    "duration": 196,
    "isOscarWinner": true
  },
  {
    "title": "The Dark Fortress",
    "director": "Bong Joon Ho",
    "year": 2011,
    "rating": 8.0,
    "genre": "Adventure",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Legacy",
    "director": "Rian Johnson",
    "year": 1998,
    "rating": 6.2,
    "genre": "Drama",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Cyber City: Ascension",
    "director": "Martin Scorsese",
    "year": 1989,
    "rating": 4.6,
    "genre": "Romance",
    "duration": 185,
    "isOscarWinner": false
  },
  {
    "title": "Neon Prophecy",
    "director": "Bong Joon Ho",
    "year": 1973,
    "rating": 7.5,
    "genre": "Sci-Fi",
    "duration": 152,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Protocol: Ascension",
    "director": "Tim Burton",
    "year": 1998,
    "rating": 7.8,
    "genre": "Drama",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Savage Memory",
    "director": "Alfonso Cuaron",
    "year": 1973,
    "rating": 9.0,
    "genre": "Animation",
    "duration": 128,
    "isOscarWinner": true
  },
  {
    "title": "Crimson Vengeance (1970)",
    "director": "Hayao Miyazaki",
    "year": 1992,
    "rating": 6.2,
    "genre": "Adventure",
    "duration": 189,
    "isOscarWinner": false
  },
  {
    "title": "Rising Dream: Rising",
    "director": "Rian Johnson",
    "year": 1996,
    "rating": 8.4,
    "genre": "Horror",
    "duration": 98,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Mirage: Returns",
    "director": "James Cameron",
    "year": 1983,
    "rating": 6.0,
    "genre": "Crime",
    "duration": 120,
    "isOscarWinner": false
  },
  {
    "title": "Lost Requiem: The Final Chapter",
    "director": "Taika Waititi",
    "year": 1987,
    "rating": 6.5,
    "genre": "Crime",
    "duration": 137,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Storm: The Final Chapter",
    "director": "Hayao Miyazaki",
    "year": 2005,
    "rating": 6.9,
    "genre": "Horror",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Iron Destiny (1999)",
    "director": "David Fincher",
    "year": 1971,
    "rating": 8.4,
    "genre": "Comedy",
    "duration": 111,
    "isOscarWinner": true
  },
  {
    "title": "Cyber Whisper (1988)",
    "director": "George Miller",
    "year": 1981,
    "rating": 6.9,
    "genre": "Fantasy",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Whisper (2001)",
    "director": "Quentin Tarantino",
    "year": 2008,
    "rating": 8.2,
    "genre": "Romance",
    "duration": 139,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Whisper (2016)",
    "director": "Greta Gerwig",
    "year": 1971,
    "rating": 8.6,
    "genre": "Comedy",
    "duration": 152,
    "isOscarWinner": true
  },
  {
    "title": "Velvet Voyage",
    "director": "James Cameron",
    "year": 1992,
    "rating": 5.3,
    "genre": "Horror",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Labyrinth: Reborn",
    "director": "Alfonso Cuaron",
    "year": 2010,
    "rating": 9.1,
    "genre": "Crime",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Secret Chronicles (1990)",
    "director": "Clint Eastwood",
    "year": 2024,
    "rating": 7.9,
    "genre": "Horror",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Broken Galaxy",
    "director": "Guillermo del Toro",
    "year": 2022,
    "rating": 5.2,
    "genre": "Comedy",
    "duration": 144,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Vengeance",
    "director": "George Miller",
    "year": 1991,
    "rating": 9.0,
    "genre": "Comedy",
    "duration": 91,
    "isOscarWinner": true
  },
  {
    "title": "Fallen Odyssey",
    "director": "Guy Ritchie",
    "year": 2005,
    "rating": 7.5,
    "genre": "Crime",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Rising Whisper",
    "director": "Spike Lee",
    "year": 1974,
    "rating": 5.1,
    "genre": "Comedy",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Rebellion",
    "director": "Paul Thomas Anderson",
    "year": 1993,
    "rating": 5.2,
    "genre": "Adventure",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Matrix: Reborn",
    "director": "Christopher Nolan",
    "year": 2017,
    "rating": 8.5,
    "genre": "Sci-Fi",
    "duration": 94,
    "isOscarWinner": false
  },
  {
    "title": "Neon Runaway: Origins",
    "director": "Quentin Tarantino",
    "year": 1997,
    "rating": 7.9,
    "genre": "Drama",
    "duration": 87,
    "isOscarWinner": true
  },
  {
    "title": "Cyber Eclipse: Returns",
    "director": "Steven Spielberg",
    "year": 2020,
    "rating": 7.7,
    "genre": "Romance",
    "duration": 85,
    "isOscarWinner": false
  },
  {
    "title": "Midnight City: Part II",
    "director": "Francis Ford Coppola",
    "year": 1976,
    "rating": 8.3,
    "genre": "Romance",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Journey: Reborn",
    "director": "Greta Gerwig",
    "year": 1992,
    "rating": 6.2,
    "genre": "Crime",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Dawn",
    "director": "Martin Scorsese",
    "year": 2022,
    "rating": 7.3,
    "genre": "Action",
    "duration": 145,
    "isOscarWinner": false
  },
  {
    "title": "Great Protocol",
    "director": "Denis Villeneuve",
    "year": 2018,
    "rating": 7.1,
    "genre": "Drama",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Great Dawn",
    "director": "Wes Anderson",
    "year": 1993,
    "rating": 7.9,
    "genre": "Comedy",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Secret Empire (1994)",
    "director": "George Miller",
    "year": 1983,
    "rating": 7.0,
    "genre": "Thriller",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Whisper (2003)",
    "director": "James Cameron",
    "year": 2001,
    "rating": 8.2,
    "genre": "Horror",
    "duration": 149,
    "isOscarWinner": true
  },
  {
    "title": "Savage Whisper (1999)",
    "director": "Jordan Peele",
    "year": 2017,
    "rating": 6.0,
    "genre": "Adventure",
    "duration": 106,
    "isOscarWinner": false
  },
  {
    "title": "Rising Mirage",
    "director": "Tim Burton",
    "year": 1997,
    "rating": 5.4,
    "genre": "Drama",
    "duration": 192,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Vengeance: Rising",
    "director": "Damien Chazelle",
    "year": 1976,
    "rating": 6.4,
    "genre": "Crime",
    "duration": 162,
    "isOscarWinner": false
  },
  {
    "title": "Furious Whisper: The Final Chapter",
    "director": "Paul Thomas Anderson",
    "year": 2007,
    "rating": 9.3,
    "genre": "Comedy",
    "duration": 86,
    "isOscarWinner": true
  },
  {
    "title": "First Matrix: The Final Chapter",
    "director": "Martin Scorsese",
    "year": 1984,
    "rating": 8.6,
    "genre": "Adventure",
    "duration": 113,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Paradox (2012)",
    "director": "Jordan Peele",
    "year": 1995,
    "rating": 9.3,
    "genre": "Crime",
    "duration": 113,
    "isOscarWinner": true
  },
  {
    "title": "Mystic Galaxy: Rising",
    "director": "Wes Anderson",
    "year": 1984,
    "rating": 7.6,
    "genre": "Comedy",
    "duration": 81,
    "isOscarWinner": true
  },
  {
    "title": "Golden Horizon",
    "director": "Christopher Nolan",
    "year": 1981,
    "rating": 6.4,
    "genre": "Fantasy",
    "duration": 119,
    "isOscarWinner": false
  },
  {
    "title": "Wild Runaway",
    "director": "Martin Scorsese",
    "year": 2018,
    "rating": 4.9,
    "genre": "Crime",
    "duration": 176,
    "isOscarWinner": false
  },
  {
    "title": "Savage Voyage: Rising",
    "director": "Wes Anderson",
    "year": 2002,
    "rating": 5.8,
    "genre": "Animation",
    "duration": 181,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Fortress: Part II",
    "director": "George Miller",
    "year": 1977,
    "rating": 6.4,
    "genre": "Animation",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Prophecy",
    "director": "Steven Spielberg",
    "year": 1981,
    "rating": 7.2,
    "genre": "Horror",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Destiny",
    "director": "Hayao Miyazaki",
    "year": 2015,
    "rating": 6.4,
    "genre": "Drama",
    "duration": 150,
    "isOscarWinner": false
  },
  {
    "title": "Savage Fortress (2000)",
    "director": "Sam Mendes",
    "year": 2024,
    "rating": 5.3,
    "genre": "Action",
    "duration": 128,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Destiny",
    "director": "Peter Jackson",
    "year": 2009,
    "rating": 7.8,
    "genre": "Horror",
    "duration": 119,
    "isOscarWinner": true
  },
  {
    "title": "Silent Storm (1992)",
    "director": "Guy Ritchie",
    "year": 2017,
    "rating": 7.4,
    "genre": "Fantasy",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Galaxy",
    "director": "Guillermo del Toro",
    "year": 1996,
    "rating": 6.2,
    "genre": "Fantasy",
    "duration": 109,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Dimension",
    "director": "Greta Gerwig",
    "year": 1975,
    "rating": 9.0,
    "genre": "Drama",
    "duration": 189,
    "isOscarWinner": true
  },
  {
    "title": "Electric Chronicles: 2050",
    "director": "Steven Spielberg",
    "year": 1999,
    "rating": 7.7,
    "genre": "Thriller",
    "duration": 150,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Warrior: Rising",
    "director": "Greta Gerwig",
    "year": 1971,
    "rating": 9.3,
    "genre": "Thriller",
    "duration": 151,
    "isOscarWinner": true
  },
  {
    "title": "Reckless Galaxy",
    "director": "Martin Scorsese",
    "year": 2014,
    "rating": 7.8,
    "genre": "Animation",
    "duration": 141,
    "isOscarWinner": false
  },
  {
    "title": "Electric Chronicles",
    "director": "Guillermo del Toro",
    "year": 1997,
    "rating": 5.5,
    "genre": "Fantasy",
    "duration": 186,
    "isOscarWinner": false
  },
  {
    "title": "Lost Fortress: Reborn",
    "director": "Steven Spielberg",
    "year": 1989,
    "rating": 9.4,
    "genre": "Thriller",
    "duration": 180,
    "isOscarWinner": true
  },
  {
    "title": "Furious Galaxy (1987)",
    "director": "Quentin Tarantino",
    "year": 2006,
    "rating": 8.4,
    "genre": "Adventure",
    "duration": 132,
    "isOscarWinner": true
  },
  {
    "title": "Lost Runaway (1989)",
    "director": "George Miller",
    "year": 2012,
    "rating": 7.1,
    "genre": "Sci-Fi",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Shadow",
    "director": "Joel Coen",
    "year": 2012,
    "rating": 8.2,
    "genre": "Comedy",
    "duration": 190,
    "isOscarWinner": true
  },
  {
    "title": "Ancient Empire",
    "director": "Ridley Scott",
    "year": 2012,
    "rating": 9.2,
    "genre": "Adventure",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Echo",
    "director": "Guillermo del Toro",
    "year": 1999,
    "rating": 5.2,
    "genre": "Comedy",
    "duration": 173,
    "isOscarWinner": false
  },
  {
    "title": "Iron Eclipse",
    "director": "Tim Burton",
    "year": 2023,
    "rating": 9.0,
    "genre": "Fantasy",
    "duration": 104,
    "isOscarWinner": false
  },
  {
    "title": "Shadow Chronicles",
    "director": "Jordan Peele",
    "year": 1985,
    "rating": 6.5,
    "genre": "Drama",
    "duration": 97,
    "isOscarWinner": false
  },
  {
    "title": "First Journey: Reborn",
    "director": "Joel Coen",
    "year": 2001,
    "rating": 7.2,
    "genre": "Thriller",
    "duration": 132,
    "isOscarWinner": false
  },
  {
    "title": "Silent Protocol: Origins",
    "director": "Christopher Nolan",
    "year": 1986,
    "rating": 8.4,
    "genre": "Horror",
    "duration": 162,
    "isOscarWinner": false
  },
  {
    "title": "Silent Destiny",
    "director": "Steven Spielberg",
    "year": 1975,
    "rating": 6.0,
    "genre": "Horror",
    "duration": 188,
    "isOscarWinner": false
  },
  {
    "title": "Lost Mirage",
    "director": "Damien Chazelle",
    "year": 2012,
    "rating": 8.8,
    "genre": "Thriller",
    "duration": 198,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Whisper",
    "director": "Alfonso Cuaron",
    "year": 1977,
    "rating": 7.1,
    "genre": "Romance",
    "duration": 177,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Shadow",
    "director": "Quentin Tarantino",
    "year": 1985,
    "rating": 7.4,
    "genre": "Animation",
    "duration": 120,
    "isOscarWinner": false
  },
  {
    "title": "Rogue Dimension (1983)",
    "director": "James Cameron",
    "year": 1976,
    "rating": 5.4,
    "genre": "Horror",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Shadow",
    "director": "Steven Spielberg",
    "year": 2001,
    "rating": 7.1,
    "genre": "Drama",
    "duration": 118,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Eclipse",
    "director": "David Fincher",
    "year": 1987,
    "rating": 8.8,
    "genre": "Comedy",
    "duration": 124,
    "isOscarWinner": false
  },
  {
    "title": "Iron Journey (2008)",
    "director": "Steven Spielberg",
    "year": 2023,
    "rating": 8.1,
    "genre": "Action",
    "duration": 166,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Shadow",
    "director": "Hayao Miyazaki",
    "year": 2010,
    "rating": 9.2,
    "genre": "Animation",
    "duration": 193,
    "isOscarWinner": false
  },
  {
    "title": "Cosmic Prophecy",
    "director": "Spike Lee",
    "year": 1995,
    "rating": 9.0,
    "genre": "Horror",
    "duration": 116,
    "isOscarWinner": true
  },
  {
    "title": "Cosmic Runaway: Origins",
    "director": "Spike Lee",
    "year": 1998,
    "rating": 7.6,
    "genre": "Fantasy",
    "duration": 130,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Dream",
    "director": "Wes Anderson",
    "year": 2000,
    "rating": 8.1,
    "genre": "Animation",
    "duration": 169,
    "isOscarWinner": false
  },
  {
    "title": "Secret Chronicles (2002)",
    "director": "Quentin Tarantino",
    "year": 1992,
    "rating": 6.6,
    "genre": "Crime",
    "duration": 172,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Voyage (2018)",
    "director": "Steven Spielberg",
    "year": 2011,
    "rating": 7.6,
    "genre": "Fantasy",
    "duration": 134,
    "isOscarWinner": false
  },
  {
    "title": "Brave Knight",
    "director": "Taika Waititi",
    "year": 1989,
    "rating": 6.0,
    "genre": "Drama",
    "duration": 92,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Dimension (2019)",
    "director": "Clint Eastwood",
    "year": 2011,
    "rating": 8.2,
    "genre": "Romance",
    "duration": 165,
    "isOscarWinner": false
  },
  {
    "title": "Silver Rebellion (1978)",
    "director": "Stanley Kubrick",
    "year": 1981,
    "rating": 7.9,
    "genre": "Animation",
    "duration": 180,
    "isOscarWinner": false
  },
  {
    "title": "Furious Mirage",
    "director": "Peter Jackson",
    "year": 1994,
    "rating": 9.1,
    "genre": "Romance",
    "duration": 106,
    "isOscarWinner": true
  },
  {
    "title": "Eternal Odyssey",
    "director": "Joel Coen",
    "year": 1982,
    "rating": 5.8,
    "genre": "Comedy",
    "duration": 84,
    "isOscarWinner": false
  },
  {
    "title": "Atomic Eclipse (1979)",
    "director": "Quentin Tarantino",
    "year": 1993,
    "rating": 5.3,
    "genre": "Romance",
    "duration": 93,
    "isOscarWinner": false
  },
  {
    "title": "The Dark Haven",
    "director": "Spike Lee",
    "year": 1999,
    "rating": 8.6,
    "genre": "Adventure",
    "duration": 93,
    "isOscarWinner": true
  },
  {
    "title": "Great Protocol (2022)",
    "director": "Guy Ritchie",
    "year": 1987,
    "rating": 5.9,
    "genre": "Adventure",
    "duration": 126,
    "isOscarWinner": false
  },
  {
    "title": "Brave Eclipse (2008)",
    "director": "Ridley Scott",
    "year": 2022,
    "rating": 5.9,
    "genre": "Fantasy",
    "duration": 102,
    "isOscarWinner": false
  },
  {
    "title": "Sacred Empire",
    "director": "James Cameron",
    "year": 1971,
    "rating": 5.9,
    "genre": "Horror",
    "duration": 108,
    "isOscarWinner": false
  },
  {
    "title": "Silver Dimension (2013)",
    "director": "Taika Waititi",
    "year": 1999,
    "rating": 4.9,
    "genre": "Adventure",
    "duration": 95,
    "isOscarWinner": false
  },
  {
    "title": "Velvet Paradox (2015)",
    "director": "Peter Jackson",
    "year": 2015,
    "rating": 6.6,
    "genre": "Romance",
    "duration": 110,
    "isOscarWinner": false
  },
  {
    "title": "Lost Galaxy (1973)",
    "director": "Bong Joon Ho",
    "year": 1985,
    "rating": 6.8,
    "genre": "Animation",
    "duration": 155,
    "isOscarWinner": false
  },
  {
    "title": "Silent Knight (2009)",
    "director": "Peter Jackson",
    "year": 1989,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 125,
    "isOscarWinner": true
  },
  {
    "title": "Rising City",
    "director": "Stanley Kubrick",
    "year": 1980,
    "rating": 7.0,
    "genre": "Animation",
    "duration": 190,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Storm: Ascension",
    "director": "George Miller",
    "year": 1979,
    "rating": 5.8,
    "genre": "Animation",
    "duration": 83,
    "isOscarWinner": false
  },
  {
    "title": "Brave Destiny",
    "director": "Clint Eastwood",
    "year": 1987,
    "rating": 8.2,
    "genre": "Thriller",
    "duration": 114,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Haven",
    "director": "Edgar Wright",
    "year": 1980,
    "rating": 6.0,
    "genre": "Adventure",
    "duration": 175,
    "isOscarWinner": false
  },
  {
    "title": "Wild Prophecy: Origins",
    "director": "Steven Spielberg",
    "year": 1984,
    "rating": 5.4,
    "genre": "Adventure",
    "duration": 111,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Voyage (2001)",
    "director": "Steven Spielberg",
    "year": 1998,
    "rating": 6.2,
    "genre": "Crime",
    "duration": 140,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Destiny: Origins",
    "director": "Martin Scorsese",
    "year": 1992,
    "rating": 5.0,
    "genre": "Horror",
    "duration": 101,
    "isOscarWinner": false
  },
  {
    "title": "Hidden Dawn",
    "director": "Greta Gerwig",
    "year": 2012,
    "rating": 7.4,
    "genre": "Romance",
    "duration": 78,
    "isOscarWinner": false
  },
  {
    "title": "Ancient Empire (1974)",
    "director": "David Fincher",
    "year": 2019,
    "rating": 6.9,
    "genre": "Drama",
    "duration": 191,
    "isOscarWinner": false
  },
  {
    "title": "Electric Journey",
    "director": "Damien Chazelle",
    "year": 1977,
    "rating": 6.4,
    "genre": "Romance",
    "duration": 196,
    "isOscarWinner": false
  },
  {
    "title": "Secret Memory: Returns",
    "director": "Joel Coen",
    "year": 2023,
    "rating": 8.0,
    "genre": "Adventure",
    "duration": 136,
    "isOscarWinner": false
  },
  {
    "title": "Frozen Knight (1972)",
    "director": "Taika Waititi",
    "year": 2009,
    "rating": 9.2,
    "genre": "Animation",
    "duration": 171,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Storm: Part II",
    "director": "Guy Ritchie",
    "year": 2011,
    "rating": 5.9,
    "genre": "Action",
    "duration": 173,
    "isOscarWinner": false
  },
  {
    "title": "Lost Requiem: Reborn",
    "director": "Denis Villeneuve",
    "year": 1985,
    "rating": 9.2,
    "genre": "Thriller",
    "duration": 89,
    "isOscarWinner": true
  },
  {
    "title": "Great Chronicles",
    "director": "Peter Jackson",
    "year": 1988,
    "rating": 7.7,
    "genre": "Fantasy",
    "duration": 97,
    "isOscarWinner": false
  },
  {
    "title": "Savage Eclipse",
    "director": "Spike Lee",
    "year": 1989,
    "rating": 8.9,
    "genre": "Romance",
    "duration": 94,
    "isOscarWinner": true
  },
  {
    "title": "Secret Vengeance",
    "director": "Wes Anderson",
    "year": 1998,
    "rating": 8.8,
    "genre": "Adventure",
    "duration": 112,
    "isOscarWinner": false
  },
  {
    "title": "Crimson Vengeance (1997)",
    "director": "Taika Waititi",
    "year": 1997,
    "rating": 5.0,
    "genre": "Crime",
    "duration": 121,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Odyssey",
    "director": "Paul Thomas Anderson",
    "year": 1979,
    "rating": 9.1,
    "genre": "Crime",
    "duration": 158,
    "isOscarWinner": true
  },
  {
    "title": "Mystic Eclipse: Rising",
    "director": "Hayao Miyazaki",
    "year": 1979,
    "rating": 9.3,
    "genre": "Fantasy",
    "duration": 193,
    "isOscarWinner": true
  },
  {
    "title": "Cosmic Haven (2006)",
    "director": "Steven Spielberg",
    "year": 2005,
    "rating": 4.9,
    "genre": "Action",
    "duration": 143,
    "isOscarWinner": false
  },
  {
    "title": "Secret Dawn",
    "director": "Martin Scorsese",
    "year": 1999,
    "rating": 7.7,
    "genre": "Romance",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Dream (1971)",
    "director": "Martin Scorsese",
    "year": 2017,
    "rating": 7.7,
    "genre": "Comedy",
    "duration": 178,
    "isOscarWinner": false
  },
  {
    "title": "Atomic City: Reborn",
    "director": "Bong Joon Ho",
    "year": 2007,
    "rating": 8.0,
    "genre": "Fantasy",
    "duration": 135,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Matrix",
    "director": "Tim Burton",
    "year": 2021,
    "rating": 5.4,
    "genre": "Comedy",
    "duration": 88,
    "isOscarWinner": false
  },
  {
    "title": "Midnight Galaxy",
    "director": "Christopher Nolan",
    "year": 1970,
    "rating": 6.4,
    "genre": "Action",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Cyber Voyage (2012)",
    "director": "Rian Johnson",
    "year": 2008,
    "rating": 8.1,
    "genre": "Horror",
    "duration": 157,
    "isOscarWinner": false
  },
  {
    "title": "Broken Paradox (1975)",
    "director": "James Cameron",
    "year": 1978,
    "rating": 4.6,
    "genre": "Drama",
    "duration": 182,
    "isOscarWinner": false
  },
  {
    "title": "Eternal Protocol (1983)",
    "director": "Wes Anderson",
    "year": 2011,
    "rating": 5.2,
    "genre": "Sci-Fi",
    "duration": 133,
    "isOscarWinner": false
  },
  {
    "title": "Celestial Protocol: Rising",
    "director": "James Cameron",
    "year": 2000,
    "rating": 6.6,
    "genre": "Drama",
    "duration": 99,
    "isOscarWinner": false
  },
  {
    "title": "Wild Prophecy (2000)",
    "director": "Christopher Nolan",
    "year": 1998,
    "rating": 7.4,
    "genre": "Sci-Fi",
    "duration": 115,
    "isOscarWinner": false
  },
  {
    "title": "Reckless Paradox: Part II",
    "director": "Martin Scorsese",
    "year": 2010,
    "rating": 8.7,
    "genre": "Thriller",
    "duration": 131,
    "isOscarWinner": false
  },
  {
    "title": "Rising Kingdom: The Final Chapter",
    "director": "Wes Anderson",
    "year": 2002,
    "rating": 7.4,
    "genre": "Romance",
    "duration": 197,
    "isOscarWinner": false
  },
  {
    "title": "Savage Odyssey",
    "director": "Alfonso Cuaron",
    "year": 1971,
    "rating": 6.6,
    "genre": "Animation",
    "duration": 148,
    "isOscarWinner": false
  },
  {
    "title": "Lost Warrior",
    "director": "George Miller",
    "year": 2000,
    "rating": 5.1,
    "genre": "Romance",
    "duration": 198,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Prophecy",
    "director": "Christopher Nolan",
    "year": 1980,
    "rating": 5.9,
    "genre": "Sci-Fi",
    "duration": 138,
    "isOscarWinner": false
  },
  {
    "title": "Phantom Prophecy: Legacy",
    "director": "Greta Gerwig",
    "year": 2013,
    "rating": 6.2,
    "genre": "Romance",
    "duration": 187,
    "isOscarWinner": false
  },
  {
    "title": "Mystic Storm",
    "director": "Rian Johnson",
    "year": 2015,
    "rating": 6.4,
    "genre": "Thriller",
    "duration": 184,
    "isOscarWinner": false
  },
  {
    "title": "Broken Rebellion",
    "director": "Tim Burton",
    "year": 1980,
    "rating": 7.5,
    "genre": "Horror",
    "duration": 166,
    "isOscarWinner": false
  }
];

async function seedDatabase() {
  try {
    console.log('🔄 מתחבר למסד הנתונים MongoDB...');
    console.log(`📍 כתובת חיבור: ${MONGO_URI}`);
    await mongoose.connect(MONGO_URI);
    console.log('✅ החיבור למסד הנתונים הצליח!');

    console.log('🗑️  מוחק נתוני סרטים קודמים...');
    const deleteResult = await Movie.deleteMany({});
    console.log(`🧹 נמחקו ${deleteResult.deletedCount} רשומות קודמות.`);

    console.log('📦 טוען 1,000 סרטים חדשים למסד הנתונים...');
    const insertResult = await Movie.insertMany(moviesData);
    console.log(`🎉 הצלחה! ${insertResult.length} סרטים נטענו בהצלחה לקולקציית movies!`);

    // הדפסת דוגמה מתוך הנתונים שנטענו
    const sample = await Movie.findOne({ isOscarWinner: true, rating: { $gte: 9.0 } });
    if (sample) {
      console.log('\n📽️  דוגמה לסרט שנטען (דירוג 9.0+ וזוכה אוסקר):');
      console.log(`   כותרת: "${sample.title}" | במאי: ${sample.director} | שנה: ${sample.year} | דירוג: ${sample.rating} | ז\'אנר: ${sample.genre} | משך: ${sample.duration} דקות`);
    }

    console.log('\n🚀 כעת תוכלו להפעיל את השרת ולבדוק את כל שאילתות ה-GET שלכם ב-Postman!');
  } catch (error) {
    console.error('❌ שגיאה במהלך אכלוס הנתונים:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 החיבור למסד הנתונים נסגר בהצלחה.');
  }
}

seedDatabase();
