// הדירוג ומספר הביקורות העדכניים מגוגל (Places API). המפתח נשמר רק ב-Cloudflare.
// בלי הגדרה, בתקלה או מעל המכסה מחזירים 204, והאתר ממשיך להציג את המספר מ-reviews.json.
// התשובה לא נשמרת במטמון בכוונה: תנאי השימוש של גוגל מגבילים שמירה של נתוני Places.
const none = () => new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });

export const onRequestGet = async ({ env }) => {
  const { GOOGLE_PLACES_KEY: key, GOOGLE_PLACE_ID: place } = env;
  if (!key || !place) return none();
  try {
    const r = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(place), {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount' },
      signal: AbortSignal.timeout(3000),
    });
    if (!r.ok) {
      console.error('google-reviews: status', r.status);
      return none();
    }
    const { rating, userRatingCount: count } = await r.json();
    if (!(rating >= 1 && rating <= 5) || !(Number.isInteger(count) && count > 0)) return none();
    return new Response(JSON.stringify({ rating: rating.toFixed(1), count }), {
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  } catch (e) {
    console.error('google-reviews:', e.name);
    return none();
  }
};
