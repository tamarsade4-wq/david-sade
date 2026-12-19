# דף ההעלאה של דוד (davidsade.co.il/admin)

הדף `src/pages/admin.astro` שולח קבצים לפונקציות בתיקייה הזו. הפונקציות רצות ב-Cloudflare Pages.

## מה צריך להגדיר פעם אחת ב-Cloudflare (Pages, פרויקט האתר, Settings)

1. **Variables and Secrets** (Production):
   - `ADMIN_PASSWORD`: הסיסמה של דוד. לשינוי סיסמה: משנים כאן ומפעילים Deploy מחדש.
   - `GITHUB_TOKEN`: טוקן GitHub מסוג fine-grained, לריפו david-sade בלבד, הרשאה Contents: Read and write.
2. **Bindings**: R2 bucket, Variable name `VIDEOS`, ובוחרים דלי (למשל `david-sade-videos`).
3. Deployments: Retry deployment (כדי שההגדרות ייכנסו).

## איך זה עובד
- תמונה: נשמרת ב-`src/assets/portfolio` וברשימה `src/content/settings/portfolio.json` בקומיט אחד, והאתר נבנה מחדש לבד.
- סרטון: נשמר ב-R2 ומוגש דרך `/media/<שם>`. תמונת הפתיחה שלו נשמרת בריפו.
- קטגוריה: slug של עמוד קעקוע או פירסינג. העבודה מופיעה בעמוד הקטגוריה ובתיק העבודות.

## מספר הביקורות מגוגל (`/api/google-reviews`)

בלי ההגדרות האלה האתר עובד רגיל ומציג את המספר מ-`src/content/settings/reviews.json`.

1. ב-Google Cloud: פרויקט עם חשבון חיוב, ומפעילים **Places API (New)**.
2. יוצרים API key ומגבילים אותו (API restrictions) ל-Places API (New) בלבד.
3. במכסות (Quotas) של Places API (New) מגבילים את `GetPlaceRequest` ליום, למשל 30. מעל המכסה האתר חוזר למספר השמור. לבדוק במחירון של גוגל כמה קריאות Place Details Enterprise חינם בחודש.
4. מוצאים את ה-Place ID של "David Sade Tattoo artist" בכלי Place ID Finder של גוגל.
5. ב-Cloudflare, Variables and Secrets (Production): `GOOGLE_PLACES_KEY` (Secret) ו-`GOOGLE_PLACE_ID`. אחר כך Retry deployment.

המפתח נשמר רק ב-Cloudflare. לא בקוד ולא בצ'אט.
