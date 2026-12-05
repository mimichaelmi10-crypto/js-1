// ג - שלב 1
const secret = Math.floor(Math.random() * 20) + 1;
// console.log(secret);                       // לזמן הבדיקה בלבד, ולמחוק בסוף

let attempts = 0;
let guess;

while (guess !== secret) {
  guess = Number(prompt("נחשי מספר בין 1 ל-20:"));
  attempts++;

  if (guess > secret) {
    alert("גבוה מדי");
  } else if (guess < secret) {
    alert("נמוך מדי");
  }
}

let message;
if (attempts <= 3) {
  message = "מדהים!";
} else if (attempts <= 6) {
  message = "יפה מאוד";
} else {
  message = "אפשר לשפר";
}

alert(`${message} ניחשת אחרי ${attempts} ניסיונות`);
console.log(`${message} ניחשת אחרי ${attempts} ניסיונות`);

// תשובה - מה נדרש בשלב 1: מספר אקראי 1-20 (Math.floor(Math.random() * 20) + 1),
// לולאת while עם prompt והמרה למספר, alert "גבוה מדי" או "נמוך מדי" אחרי כל ניחוש שגוי,
// ספירת ניחושים, והודעת סיום ב-alert וב-console.log לפי הטבלה (עד 3 מדהים, 4 עד 6 יפה מאוד, 7 ומעלה אפשר לשפר).