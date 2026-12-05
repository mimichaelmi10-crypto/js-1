// ד
const secret = Math.floor(Math.random() * 20) + 1;
// console.log(secret);                       // לזמן הבדיקה בלבד, ולמחוק בסוף

let html = "<h1>נחשי מספר בין 1 ל-20</h1>";

for (let i = 1; i <= 20; i++) {
  let action;

  if (i < secret) {
    action = `alert('${i} קטן מהמספר הסודי. נסי מספר גדול יותר')`;
  } else if (i > secret) {
    action = `alert('${i} גדול מהמספר הסודי. נסי מספר קטן יותר')`;
  } else {
    action = `document.body.innerHTML = '<h1>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${secret}</h1>'; document.body.style.color = 'green'`;
  }

  html += `<button onclick="${action}">${i}</button>`;
}

document.body.innerHTML = html;

// תשובה - : מספר סודי נשמר במשתנה secret, לולאת for מ-1 עד 20 בונה מחרוזת html עם כפתור לכל מספר,
// ו-document.body.innerHTML מקבל את המחרוזת פעם אחת, אחרי הלולאה.
// תשובה - בתוך הלולאה if / else if / else קובע את הפעולה לפני הוספת הכפתור, והיא נשמרת במשתנה ומוצגת בתכונה onclick.
// תשובה - מספר קטן מהסודי: alert עם משפט מלא. מספר גדול מהסודי: alert עם משפט מלא.
// תשובה - המספר הסודי: ההודעה מחליפה את תוכן הדף והטקסט מוצג בצבע ירוק.
// תשובה - ב-onclick מרכאות כפולות סביב הפעולה וגרשיים בודדים בתוך ההודעה, בלי גרשיים בתוך ההודעה עצמה.