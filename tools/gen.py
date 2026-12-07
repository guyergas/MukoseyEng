import sys, pathlib
OUT = pathlib.Path(sys.argv[1])

NAV = [("index.html","בית"),("about.html","אודות וצוות"),("services.html","שירותים"),
       ("projects.html","פרויקטים"),("clients.html","לקוחות")]

ICONS = {
 "road":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M16 44 22 4M32 44 26 4"/><path d="M24 40v-4M24 30v-4M24 20v-4M24 10V8"/></svg>',
 "rail":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 44 20 4M34 44 28 4"/><path d="M12 38h24M14 30h20M16 22h16M17 14h14"/></svg>',
 "report":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 34v-6M24 34V22M30 34v-9"/></svg>',
 "cone":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 8h8l8 32H12z"/><path d="M17 22h14M14 32h20M8 40h32"/></svg>',
 "plan":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="8" width="36" height="32"/><path d="M6 18h36M16 8v32"/><path d="M22 26h14M22 32h10"/></svg>',
 "drain":'<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M24 6c6 9 10 15 10 21a10 10 0 0 1-20 0c0-6 4-12 10-21z"/><path d="M4 42h40"/></svg>',
}

def mono(cls="", animate=True):
    a = " draw" if animate else ""
    return f'''<svg class="mono {cls}" viewBox="0 0 1440 820" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
<path class="hair{a}" d="M40 840 L300 -20"/>
<polygon class="wedge" points="297,-20 305,-20 492,840 440,840"/>
<path class="lane" d="M352 -20 L540 840"/>
<path class="hair{a} d2" d="M400 840 L580 -20"/>
<path class="hair{a} d3" d="M620 -20 L620 840"/>
</svg>'''


def head(title, desc):
    return f'''<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<link rel="icon" href="assets/img/favicon.png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bellefair&family=Heebo:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">דילוג לתוכן</a>
<div class="proto-bar">אב-טיפוס. תוכן עם תווית "טיוטה" ממתין למילוי ולאישור.</div>
'''

def header(active):
    cur = lambda h: ' aria-current="page"' if h == active else ''
    links = "".join(f'<a href="{h}"{cur(h)}>{t}</a>' for h, t in NAV[1:])
    return f'''<header class="site-header">
<div class="wrap">
<a class="brand" href="index.html" aria-label="מוקוסאי הנדסה, לדף הבית">
<img class="mark" src="assets/img/mark.png" alt="" width="512" height="281">
<img class="word" src="assets/img/wordmark.png" alt="מוקוסאי הנדסה" width="897" height="100">
</a>
<button class="menu-toggle" aria-expanded="false" aria-controls="nav">תפריט</button>
<nav class="nav" id="nav" aria-label="ניווט ראשי">{links}<a class="pill" href="contact.html"{cur("contact.html")}>צרו קשר</a></nav>
</div>
</header>
<main id="main">
'''

FOOT = '''</main>
<footer class="site-footer">
<div class="wrap">
<div>
<img class="logo-f" src="assets/img/logo-white.png" alt="מוקוסאי הנדסה" width="897" height="514">
<p>תכנון תנועה, דרכים ומסילות.</p>
</div>
<div>
<h3>באתר</h3>
<ul><li><a href="about.html">אודות וצוות</a></li><li><a href="services.html">שירותים</a></li><li><a href="projects.html">פרויקטים</a></li><li><a href="clients.html">לקוחות</a></li><li><a href="contact.html">צרו קשר</a></li></ul>
</div>
<div>
<h3>יצירת קשר</h3>
<ul><li>מחוז חיפה <span class="draft">טיוטה</span></li><li>טלפון יעודכן <span class="draft">טיוטה</span></li><li>מייל יעודכן <span class="draft">טיוטה</span></li></ul>
</div>
</div>
<div class="footer-bottom"><div class="wrap">
<span>© מוקוסאי הנדסה בע"מ</span>
<span><a href="accessibility.html">הצהרת נגישות</a> | <a href="privacy.html">מדיניות פרטיות</a></span>
</div></div>
</footer>
<script>
const t=document.querySelector('.menu-toggle'),n=document.getElementById('nav');
t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
</script>
</body>
</html>
'''

def cta():
    return f'''<section class="cta">{mono(animate=False)}<div class="wrap">
<h2>יש לכם פרויקט בתכנון? נשמח לשמוע עליו.</h2>
<a class="btn btn-amber" href="contact.html">צרו קשר</a>
</div></section>
'''

def page_top(h1, p):
    return f'<section class="page-top">{mono(animate=False)}<div class="wrap"><h1>{h1}</h1><p class="lead">{p}</p></div></section>\n'

SERVICES = [
 ("report","דוחות ונספחי תנועה","דוחות תנועה לתוכניות, לפי שלבי התכנון ודרישות המזמין, בבקרת איכות אחידה."),
 ("road","תכנון כבישים וצמתים","תכנון גיאומטרי של דרכים, צמתים ומחלפים, עירוניים ובין-עירוניים."),
 ("rail","מסילות ורכבת קלה","תכנון מסילות ותשתיות רכבת, מתוך ניסיון בפרויקטים מסילתיים לאומיים."),
 ("cone","הסדרי תנועה זמניים","הסדרי תנועה לשלבי ביצוע, שמאפשרים לעבוד ולשמור על תנועה בטוחה."),
 ("plan","ניהול תכנון","ליווי וניהול צוותי תכנון מול המזמין והרשויות, מהשלב הראשוני ועד הביצוע."),
 ("drain","ניקוז","תכנון ניקוז לדרכים ולתשתיות, כחלק מהתכנון ההנדסי."),
]

def svc_list():
    return '<ul class="svc">' + "".join(f'<li>{ICONS[i]}<div><h3>{t}</h3><p>{d}</p></div></li>' for i, t, d in SERVICES) + '</ul>'

def projects(k):
    out = ""
    for i in range(1, k + 1):
        out += f'''<article class="proj"><div class="img ph-box">תמונת פרויקט</div><div>
<h3>פרויקט {i}<span class="draft">טיוטה</span></h3>
<p class="meta">מזמין | מיקום | שלב תכנון | שנה</p>
<p>מה עשינו ונתון בולט אחד, לפי השאלון.</p></div></article>'''
    return out

CAREER = '''<ul class="career">
<li><span class="when">2022 עד היום</span><span>מנהל כללי, מוקוסאי הנדסה</span></li>
<li><span class="when">2017–2021</span><span>סגן מנהל אגף הנדסה, ואז מנהל אגף תכנון הנדסי בחטיבת תשתיות רכבת, נתיבי ישראל</span></li>
<li><span class="when">2011–2017</span><span>מתכנן מוביל, גרונר ד.א.ל מהנדסים</span></li>
<li><span class="when">2007–2012</span><span>תואר שני בהנדסה אזרחית, האוניברסיטה הטכנית בקושיצה</span></li>
</ul>'''

def danny(full=False):
    body = ('<p>מהנדס אזרחי עם 15 שנות ניסיון בתכנון דרכים, מסילות ותחבורה, בניהול תכנון ובניהול פרויקטים.</p>' + CAREER) if full else \
           ('<p>מהנדס אזרחי עם תואר שני מהאוניברסיטה הטכנית בקושיצה. לפני שהקים את מוקוסאי הנדסה ניהל את מחלקת התכנון ההנדסי באגף תשתיות מסילתיות בנתיבי ישראל, ולפני כן הוביל צוות תכנון בגרונר ד.א.ל מהנדסים.</p>'
            '<p><a href="about.html">עוד עלינו</a></p>')
    return f'''<section class="band"><div class="wrap person">
<img class="portrait" src="assets/img/danny.jpg" alt="דני מוקוסאי" width="960" height="960">
<div><span class="strokes"></span><h2>דני מוקוסאי</h2><div class="role">מנהל כללי</div>{body}</div>
</div></section>
'''

pages = {}

pages["index.html"] = ("מוקוסאי הנדסה | תכנון תנועה, דרכים ומסילות", "מוקוסאי הנדסה: תכנון תנועה, דרכים ומסילות ודוחות תנועה, עם ניסיון מהצד של המזמין.",
f'''<section class="hero">{mono()}<div class="wrap"><div class="hero-text">
<h1>תכנון תחבורה שמבין את המזמין</h1>
<p class="lead">מוקוסאי הנדסה מתכננת דרכים, צמתים ומסילות ומכינה דוחות תנועה לכל שלבי התכנון.</p>
<div class="actions"><a class="btn btn-blue" href="contact.html">צרו קשר</a><a class="textlink" href="services.html">מה אנחנו עושים</a></div>
</div></div></section>

<section class="statement"><div class="wrap">
<span class="strokes"></span>
<p>15 שנה של תכנון דרכים ומסילות, מהן כחמש שנים בצד של המזמין, בניהול תכנון הנדסי בנתיבי ישראל. אנחנו יודעים מה צריך כדי שתוכנית תאושר.</p>
<div class="sig">דני מוקוסאי, מנהל כללי</div>
</div></section>

<section class="services"><div class="wrap split">
<div class="side"><h2>מה אנחנו עושים<span class="draft">טיוטה</span></h2><p>מהבדיקה הראשונית ועד התכנון המפורט, עם דוח אחד ברור בכל שלב.</p></div>
{svc_list()}
</div></section>

{danny()}

<section class="projects"><div class="wrap">
<div class="head"><h2>פרויקטים נבחרים<span class="draft">טיוטה</span></h2><a class="textlink" href="projects.html">לכל הפרויקטים</a></div>
{projects(2)}
</div></section>
{cta()}''')

pages["about.html"] = ("אודות וצוות | מוקוסאי הנדסה", "מוקוסאי הנדסה: מי אנחנו, הצוות והניסיון המקצועי.",
page_top("אודות וצוות", "משרד תכנון תחבורה בניהול מהנדס שעבד גם בצד המזמין.") +
f'''<section class="content"><div class="wrap prose">
<span class="strokes"></span>
<p class="lead" style="color:var(--ink)">מוקוסאי הנדסה בע"מ הוקמה ב-2022 על ידי דני מוקוסאי. המשרד מתכנן דרכים, צמתים ומסילות ומכין דוחות תנועה לתוכניות, ופועל ממחוז חיפה.</p>
<p class="note">כאן יבואו סיפור ההקמה, מספר העובדים ותחומי העבודה, לפי השאלון.</p>
</div></section>
{danny(full=True)}
<section class="content" style="padding-top:100px"><div class="wrap">
<h2>הצוות<span class="draft">טיוטה</span></h2>
<div class="team">{"".join('<div><div class="ph-box"></div><h3>שם</h3><p>תפקיד</p></div>' for _ in range(4))}</div>
</div></section>
{cta()}''')

pages["services.html"] = ("שירותים | מוקוסאי הנדסה", "שירותי תכנון תנועה, דרכים, מסילות ודוחות תנועה.",
page_top("שירותים", "מהבדיקה הראשונית ועד התכנון המפורט.") +
f'''<section class="services"><div class="wrap split">
<div class="side"><h2>תחומי העבודה<span class="draft">טיוטה</span></h2><p>הרשימה הסופית תיקבע לפי שאלון התוכן.</p></div>
{svc_list()}
</div></section>
<section class="band"><div class="wrap prose">
<span class="strokes"></span><h2>דוח תנועה אחיד, בכל שלב</h2>
<p>כל דוח תנועה נבנה לפי שלב התכנון ודרישות המזמין, ועובר בקרת איכות הנדסית לפני שהוא יוצא. כך המזמין מקבל מסמך עקבי, שקל לבדוק ולאשר.</p>
</div></section>
{cta()}''')

pages["projects.html"] = ("פרויקטים | מוקוסאי הנדסה", "פרויקטים נבחרים של מוקוסאי הנדסה.",
page_top("פרויקטים", "מבחר עבודות, ולכל אחת המזמין, שלב התכנון ונתון מרכזי.") +
f'''<section class="projects" style="padding-top:40px"><div class="wrap">{projects(4)}</div></section>
{cta()}''')

pages["clients.html"] = ("לקוחות | מוקוסאי הנדסה", "מזמינים שעובדים עם מוקוסאי הנדסה.",
page_top("לקוחות", "גופים ציבוריים, רשויות ויזמים שעבדנו איתם.") +
f'''<section class="content"><div class="wrap">
<p>לוגואים יוצגו רק לאחר אישור המזמין.<span class="draft">טיוטה</span></p>
<div class="logos">{"".join('<div>לוגו מזמין</div>' for _ in range(8))}</div>
</div></section>
<section class="band"><div class="wrap">
<span class="strokes"></span>
<p class="quote" style="color:#fff">ציטוט המלצה מלקוח, אם קיים.<span class="draft">טיוטה</span></p>
<p style="margin-top:20px">שם, תפקיד, ארגון</p>
</div></section>
{cta()}''')

pages["contact.html"] = ("צרו קשר | מוקוסאי הנדסה", "יצירת קשר עם מוקוסאי הנדסה.",
page_top("צרו קשר", "ספרו לנו על הפרויקט, ונחזור אליכם.") +
'''<section class="content"><div class="wrap contact-grid">
<form class="form" action="#" method="post" onsubmit="event.preventDefault();document.getElementById('form-note').hidden=false;">
<div><label for="name">שם מלא</label><input id="name" name="name" autocomplete="name" required></div>
<div><label for="org">ארגון</label><input id="org" name="org" autocomplete="organization"></div>
<div><label for="email">מייל</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div><label for="phone">טלפון</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
<div><label for="msg">על מה תרצו לדבר?</label><textarea id="msg" name="message" required></textarea></div>
<label class="consent"><input type="checkbox" required> <span>קראתי את <a href="privacy.html">מדיניות הפרטיות</a> ואני מסכים/ה לשמירת הפרטים לצורך מענה.</span></label>
<div><button class="btn btn-blue" type="submit">שליחת הפנייה</button></div>
<p id="form-note" class="note" hidden role="status">באב-הטיפוס הטופס עוד לא שולח. בגרסה הסופית הפנייה תגיע במייל לדני.</p>
</form>
<ul class="facts">
<li><span>טלפון</span>יעודכן<span class="draft">טיוטה</span></li>
<li><span>מייל</span>יעודכן<span class="draft">טיוטה</span></li>
<li><span>אזור</span>מחוז חיפה<span class="draft">טיוטה</span></li>
<li><span>לינקדאין</span><a href="https://www.linkedin.com/in/danny-mukosey-88a9105b">דני מוקוסאי</a></li>
</ul>
</div></section>
''')

pages["accessibility.html"] = ("הצהרת נגישות | מוקוסאי הנדסה", "הצהרת הנגישות של אתר מוקוסאי הנדסה.",
page_top("הצהרת נגישות", "טיוטה. תושלם לפני העלייה לאוויר.") +
'''<section class="content"><div class="wrap prose">
<p>מוקוסאי הנדסה פועלת להנגיש את האתר לכלל המשתמשים, לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013, ותקן ישראלי 5568 ברמה AA.<span class="draft">טיוטה</span></p>
<h2>מה נעשה באתר</h2>
<ul><li>האתר בנוי בעברית מימין לשמאל, עם מבנה כותרות תקין.</li><li>ניווט מלא במקלדת וקישור "דילוג לתוכן".</li><li>ניגודיות צבעים לפי רמה AA.</li><li>טקסט חלופי לתמונות.</li><li>התאמה לטלפון ולמסכים קטנים.</li><li>האנימציה בפתיחה מושבתת למי שביקש להפחית תנועה במכשיר.</li></ul>
<h2>נתקלתם בבעיה?</h2>
<p>אפשר לפנות לרכז הנגישות. שם, טלפון ומייל יעודכנו.<span class="draft">טיוטה</span></p>
</div></section>
''')

pages["privacy.html"] = ("מדיניות פרטיות | מוקוסאי הנדסה", "מדיניות הפרטיות של אתר מוקוסאי הנדסה.",
page_top("מדיניות פרטיות", "טיוטה. תושלם לפני העלייה לאוויר.") +
'''<section class="content"><div class="wrap prose">
<h2>איזה מידע נאסף</h2>
<p>האתר אוסף רק את הפרטים שממלאים בטופס צור קשר: שם, ארגון, מייל, טלפון ותוכן הפנייה.</p>
<h2>למה</h2>
<p>הפרטים משמשים רק למענה לפנייה. הם נשלחים במייל למוקוסאי הנדסה ואינם מועברים לצד שלישי, מלבד שירות שליחת הטפסים.</p>
<h2>עוגיות</h2>
<p>האתר אינו משתמש בעוגיות מעקב. הגופנים נטענים משירות Google Fonts.</p>
<h2>פנייה</h2>
<p>לבקשת עיון או מחיקה של פרטים: מייל יעודכן.<span class="draft">טיוטה</span></p>
</div></section>
''')

for fn, (title, desc, body) in pages.items():
    if fn in ("index.html", "about.html", "projects.html"): continue  # הדף הראשי נבנה ב-build2/unify.py
    (OUT / fn).write_text(head(title, desc) + header(fn) + body + FOOT, encoding="utf-8")
print("ok", len(pages))
