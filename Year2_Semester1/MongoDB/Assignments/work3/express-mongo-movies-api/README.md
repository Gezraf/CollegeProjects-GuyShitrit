# מטלה 3 - Movies API (Express + MongoDB)

פרויקט שרת Express עם MongoDB ו-Mongoose לסינון ושליפת סרטים (בקשות GET בלבד).

## איך מריצים

1. מתקינים את החבילות:
   npm install

2. מוודאים ש-MongoDB פועל במחשב (ברירת מחדל: mongodb://localhost:27017/moviesDB, אפשר גם ליצור .env לפי .env.example).

3. טוענים את 1,000 הסרטים למסד הנתונים:
   node seedMovies.js

4. מפעילים את השרת:
   npm start

השרת רץ על http://localhost:5000

## 7 השאילתות

1.
נתיב: GET /api/movies
מה זה עושה: מחזיר את כל הסרטים.

2.
נתיב: GET /api/movies/rating-above/:minRating
מה זה עושה: סרטים עם דירוג גדול או שווה לערך שנשלח.
אופרטור: $gte

3.
נתיב: GET /api/movies/released-before/:year
מה זה עושה: סרטים שיצאו לפני השנה שנשלחה.
אופרטור: $lt

4.
נתיב: GET /api/movies/genre-not/:genre
מה זה עושה: כל הסרטים חוץ מהז'אנר שנשלח.
אופרטור: $ne

5.
נתיב: GET /api/movies/genres-in?list=Action,Sci-Fi,Drama
מה זה עושה: סרטים שהז'אנר שלהם נמצא ברשימה.
אופרטור: $in

6.
נתיב: GET /api/movies/filter-and
מה זה עושה: סרטים אחרי שנת 2000, דירוג 8.0 ומעלה, וזוכי אוסקר.
אופרטור: $and

7.
נתיב: GET /api/movies/complex-query
מה זה עושה: לא סרט אימה, וגם קצר מ-95 דקות או זוכה אוסקר.
אופרטורים: $ne, $or

## דוגמאות בדיקה ב-Postman

- GET http://localhost:5000/api/movies
- GET http://localhost:5000/api/movies/rating-above/8.5
- GET http://localhost:5000/api/movies/released-before/2000
- GET http://localhost:5000/api/movies/genre-not/Horror
- GET http://localhost:5000/api/movies/genres-in?list=Action,Sci-Fi,Drama
- GET http://localhost:5000/api/movies/filter-and
- GET http://localhost:5000/api/movies/complex-query
