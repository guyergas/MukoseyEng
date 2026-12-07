# אתר מוקוסאי הנדסה

אתר סטטי (HTML ו-CSS, ללא שלב בנייה), בעברית ומימין לשמאל.

- אפיון: פרק 19 במסמך האפיון של מוקוסאי הנדסה.
- עיצוב: לפי ה-Brand book בתיקיית "תוצרי ביניים" של האתר ב-Drive.
- פריסה: כל push ל-`main` מפרסם את האתר אוטומטית ב-GitHub Pages (`.github/workflows/deploy.yml`).
- מצב: אב-טיפוס. תוכן המסומן "טיוטה" ממתין לשאלוני התוכן. האתר חסום לאינדוקס (`noindex`) עד העלייה לאוויר.

## מבנה

| קובץ | תוכן |
|---|---|
| `index.html` | דף הבית |
| `about.html` | אודות וצוות |
| `services.html` | שירותים |
| `projects.html` | פרויקטים |
| `clients.html` | לקוחות |
| `contact.html` | צור קשר |
| `accessibility.html`, `privacy.html` | הצהרת נגישות ומדיניות פרטיות |
| `assets/css/style.css` | עיצוב |
| `assets/img/` | לוגו, סמל, תמונות |

## עדכון דפים

הדפים נוצרים מ-`tools/gen.py`: עורכים שם ומריצים `python3 tools/gen.py .` משורש הריפו.
