// טופס צור קשר – מוקוסאי הנדסה
// רץ בחשבון הגוגל של דני ושולח כל פנייה מהאתר למייל של בעל החשבון.
// הוראות התקנה: tools/CONTACT-FORM.md

const TO = Session.getEffectiveUser().getEmail();   // לשליחה לכתובת אחרת: const TO = 'danny@muk-eng.co.il';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return out_({ ok: true });                    // שדה נסתר: בוטים ממלאים, אנשים לא
  const name = clean_(p.name, 100), email = clean_(p.email, 200), org = clean_(p.org, 150),
        phone = clean_(p.phone, 40), msg = clean_(p.message, 5000), lang = p.lang === 'en' ? 'en' : 'he';
  if (!name || !EMAIL_RE.test(email) || !msg) return out_({ ok: false, error: 'missing' });

  const body = [
    'שם: ' + name,
    'ארגון: ' + (org || '-'),
    'מייל: ' + email,
    'טלפון: ' + (phone || '-'),
    '',
    'הודעה:',
    msg,
    '',
    '— נשלח מהטופס באתר מוקוסאי הנדסה (' + (lang === 'en' ? 'אנגלית' : 'עברית') + ')'
  ].join('\n');

  MailApp.sendEmail({ to: TO, replyTo: email, name: 'אתר מוקוסאי הנדסה', subject: 'פנייה מהאתר: ' + name, body: body });
  return out_({ ok: true });
}

function clean_(v, max) { return String(v || '').trim().slice(0, max); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// להרצה ידנית פעם אחת מתוך העורך, כדי לאשר הרשאות ולבדוק שמייל מגיע
function testSend() {
  doPost({ parameter: { name: 'בדיקה', email: TO, message: 'הודעת בדיקה מהסקריפט' } });
}
