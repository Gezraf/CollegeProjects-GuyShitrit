# מטלה 4 - מיון ועימוד סרטים (Express + MongoDB)

פרויקט שרת Express עם Mongoose לשליפת סרטים עם מיון (Sort) ועימוד/דפדוף (Skip & Limit).

## איך מריצים

1. מתקינים את החבילות:
   npm install

2. מוודאים ש-MongoDB פועל במחשב (ברירת מחדל: mongodb://localhost:27017/moviesDB, אפשר גם ליצור .env לפי .env.example).

3. טוענים את 1,000 הסרטים למסד הנתונים:
   node seedMovies.js

4. מפעילים את השרת:
   npm start

השרת רץ על http://localhost:5000

## 6 השאילתות

1.
נתיב: GET /api/movies/top-rated
מה זה עושה: מחזיר את 10 הסרטים עם הדירוג הכי גבוה.

2.
נתיב: GET /api/movies/latest
מה זה עושה: מחזיר את 10 הסרטים הכי חדשים (ואם יש אותה שנה - לפי דירוג יורד).

3.
נתיב: GET /api/movies/longest
מה זה עושה: מחזיר את 5 הסרטים הכי ארוכים.

4.
נתיב: GET /api/movies/by-title-az
מה זה עושה: מחזיר 20 סרטים מסודרים לפי שם מ-A עד Z.

5.
נתיב: GET /api/movies/paged
מה זה עושה: דפדוף לפי עמוד וכמות תוצאות (page, limit).

6.
נתיב: GET /api/movies/browse
מה זה עושה: סינון לפי ז'אנר + מיון דינמי + דפדוף.

## פרמטרים לדפדוף וחיפוש

- page: מספר עמוד (ברירת מחדל: 1, חייב להיות מספר שלם חיובי).
- limit: כמה סרטים בעמוד (ברירת מחדל: 10, חייב להיות מספר שלם חיובי).
- genre: ז'אנר לסינון ב-/browse (אופציונלי, למשל Action).
- sortBy: שדה למיון ב-/browse (ברירת מחדל: year, למשל rating, duration, title).
- order: כיוון המיון ב-/browse - asc לעולה או desc ליורד (ברירת מחדל: desc).

## דוגמאות בדיקה ב-Postman

- GET http://localhost:5000/api/movies/paged?page=1&limit=5
- GET http://localhost:5000/api/movies/paged?page=2&limit=5
- GET http://localhost:5000/api/movies/top-rated
- GET http://localhost:5000/api/movies/by-title-az
- GET http://localhost:5000/api/movies/browse?genre=Action&sortBy=rating&order=desc&page=1&limit=10
- GET http://localhost:5000/api/movies/paged?page=0&limit=-5 (בדיקת שגיאה - מחזיר 400)
