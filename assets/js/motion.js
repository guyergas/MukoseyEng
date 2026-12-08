// אלמנטים דינמיים – מוקוסאי הנדסה. כל התנועה מושבתת כשהמשתמש ביקש להפחית תנועה.
(function () {
  var RTL = document.documentElement.dir !== 'ltr', SG = RTL ? 1 : -1, EN = !RTL;
  window.MK = { RTL: RTL, SG: SG, EN: EN };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. כותרת עליונה דביקה שמתכווצת ומקבלת צל בגלילה
  var header = document.querySelector('header');
  if (header) {
    header.classList.add('mk-header');
    var onScroll = function () { header.classList.toggle('mk-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // 2. זרימת תנועה בפתיחה: נתיבים וכלי רכב שנעים על קווי הכביש
  var hero = document.querySelector('section[style*="height: 640px"], section[style*="height: 700px"]');
  if (hero && !hero.querySelector('.mk-hero-img')) {
    var dark = /height: 700px/.test(hero.getAttribute('style'));
    var lane = dark ? 'rgba(255,255,255,.35)' : 'rgba(45,68,112,.35)';
    var k = window.innerWidth < 900 ? 2.4 : 1;
    var car = '#F2B33D', car2 = dark ? '#FFFFFF' : '#2D4470';
    var paths = [
      'M-100 520 C 300 460, 520 300, 1600 120',
      'M-100 560 C 320 500, 560 340, 1600 170',
      'M-100 600 C 340 540, 600 380, 1600 220',
      'M-100 300 C 400 330, 900 420, 1600 640'
    ];
    var svg = '<svg class="mk-flow" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    paths.forEach(function (d, i) {
      svg += '<path id="mkp' + i + '" d="' + d + '" fill="none" stroke="' + lane + '" stroke-width="' + (i === 1 ? 2.5 : 1.2) * k + '"' + (i === 1 ? ' stroke-dasharray="24 18" class="mk-dash"' : '') + '/>';
    });
    if (!reduce) {
      var cars = [[0, 9, 0, car], [0, 9, 3.5, car2], [2, 11, 1, car2], [2, 11, 6, car], [3, 13, 2, car], [3, 13, 8, car2], [1, 10, 5, car]];
      cars.forEach(function (c) {
        svg += '<circle r="' + 5 * k + '" fill="' + c[3] + '"><animateMotion dur="' + c[1] + 's" begin="' + c[2] + 's" repeatCount="indefinite"><mpath href="#mkp' + c[0] + '"/></animateMotion></circle>';
      });
    }
    svg += '</svg>';
    hero.style.position = 'relative'; hero.style.overflow = 'hidden';
    hero.insertAdjacentHTML('afterbegin', svg);
  }

  if (reduce) return;

  // 3. מספרים שעולים כשהם נכנסים למסך (השנה נשארת כמו שהיא)
  var nums = [].filter.call(document.querySelectorAll('div, span'), function (el) {
    return el.children.length === 0 && /^\d{1,3}\+?$/.test(el.textContent.trim());
  });
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      countObs.unobserve(e.target);
      var el = e.target, txt = el.textContent.trim(), plus = txt.slice(-1) === '+', end = parseInt(txt, 10), t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + (plus ? '+' : '');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  nums.forEach(function (n) { countObs.observe(n); });

  // 4. כניסה עדינה של קטעים בגלילה
  var secs = [].slice.call(document.querySelectorAll('main > section, body > div > section')).slice(1);
  if (!secs.length) secs = [].slice.call(document.querySelectorAll('section')).slice(1);
  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('mk-in'); revObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  secs.forEach(function (s) { s.classList.add('mk-reveal'); revObs.observe(s); });
})();

// 5. סרט לקוחות: נע ברציפות, גלילת העמוד "מושכת" אותו הצידה, חיצים מזיזים לוגו אחד
(function () {
  var first = [].filter.call(document.querySelectorAll('img[src*="clients/"]'), function (im) { return !im.closest('.mk-badge'); })[0];
  if (!first) return;
  var grid = first.parentElement.parentElement;
  var tiles = [].slice.call(grid.children);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wrap = document.createElement('div'); wrap.className = 'mk-slider';
  var view = document.createElement('div'); view.className = 'mk-view';
  var track = document.createElement('div'); track.className = 'mk-track';
  for (var c = 0; c < 4; c++) tiles.forEach(function (t) {
    var s = document.createElement('div'); s.className = 'mk-slide';
    var n = c ? t.cloneNode(true) : t; if (c) n.setAttribute('aria-hidden', 'true');
    s.appendChild(n); track.appendChild(s);
  });
  view.appendChild(track);
  var prev = document.createElement('button'), next = document.createElement('button');
  prev.className = next.className = 'mk-arrow'; prev.setAttribute('aria-label', MK.EN ? 'Previous' : 'הקודם'); next.setAttribute('aria-label', MK.EN ? 'Next' : 'הבא');
  prev.innerHTML = MK.RTL ? '&#8250;' : '&#8249;'; next.innerHTML = MK.RTL ? '&#8249;' : '&#8250;';
  wrap.appendChild(prev); wrap.appendChild(view); wrap.appendChild(next);
  grid.replaceWith(wrap);
  var n = tiles.length, x = 0, pull = 0, nudge = 0, hover = false, lastY = window.scrollY;
  var slideW = function () { return track.children[0].offsetWidth; };
  next.onclick = function () { nudge += slideW(); }; prev.onclick = function () { nudge -= slideW(); };
  wrap.addEventListener('mouseenter', function () { hover = true; });
  wrap.addEventListener('mouseleave', function () { hover = false; });
  window.addEventListener('scroll', function () {
    var y = window.scrollY; if (!reduce) pull += (y - lastY) * 0.05; lastY = y;
  }, { passive: true });
  var tick = function () {
    var base = reduce || hover ? 0 : 0.6;
    var step = nudge * 0.12; nudge -= step;
    x += base + pull + step; pull *= 0.9;
    var set = slideW() * n;
    if (set) { x = ((x % set) + set) % set; }
    track.style.transform = 'translateX(' + (MK.SG * x) + 'px)';
    requestAnimationFrame(tick);
  };
  var tx = null;
  view.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; hover = true; }, { passive: true });
  view.addEventListener('touchmove', function (e) { if (tx === null) return; var nx = e.touches[0].clientX; x += MK.SG * (nx - tx); tx = nx; }, { passive: true });
  view.addEventListener('touchend', function () { tx = null; hover = false; });
  if (reduce) { next.onclick = function () { x += slideW(); track.style.transform = 'translateX(' + (MK.SG * x) + 'px)'; }; }
  requestAnimationFrame(tick);
})();

// 6. פרויקטים: עמודים של 3 (1 בטלפון), דפדוף אופקי
(function () {
  var grid = document.querySelector('.mk-projects');
  if (!grid) return;
  var items = [].slice.call(grid.children);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var outer = document.createElement('div'); outer.className = 'mk-pouter';
  var wrap = document.createElement('div'); wrap.className = 'mk-slider mk-pslider';
  var view = document.createElement('div'); view.className = 'mk-view';
  var track = document.createElement('div'); track.className = 'mk-track';
  var prev = document.createElement('button'), next = document.createElement('button'), dots = document.createElement('div');
  prev.className = next.className = 'mk-arrow'; prev.innerHTML = MK.RTL ? '&#8250;' : '&#8249;'; next.innerHTML = MK.RTL ? '&#8249;' : '&#8250;';
  prev.setAttribute('aria-label', MK.EN ? 'Previous projects' : 'פרויקטים קודמים'); next.setAttribute('aria-label', MK.EN ? 'Next projects' : 'פרויקטים הבאים'); dots.className = 'mk-dots';
  view.appendChild(track); wrap.appendChild(prev); wrap.appendChild(view); wrap.appendChild(next);
  outer.appendChild(wrap); outer.appendChild(dots);
  grid.replaceWith(outer);
  var pages = [], i = 0, per = 0;
  var build = function () {
    var p = window.innerWidth < 700 ? 1 : 3;
    if (p === per) return layout(); per = p;
    track.innerHTML = ''; dots.innerHTML = ''; pages = [];
    for (var k = 0; k < items.length; k += per) {
      var pg = document.createElement('div'); pg.className = 'mk-page';
      items.slice(k, k + per).forEach(function (it) { pg.appendChild(it); });
      track.appendChild(pg); pages.push(pg);
      var d = document.createElement('i'); (function (n) { d.onclick = function () { i = n; layout(); }; })(pages.length - 1); dots.appendChild(d);
    }
    i = 0; layout();
  };
  var layout = function () {
    track.style.transition = reduce ? 'none' : 'transform .7s cubic-bezier(.6,0,.2,1)';
    track.style.transform = 'translateX(' + (MK.SG * i * 100) + '%)';
    [].forEach.call(dots.children, function (d, k) { d.className = k === i ? 'on' : ''; });
  };
  var go = function (d) { i = (i + d + pages.length) % pages.length; layout(); };
  prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
  window.addEventListener('resize', build);
  var sx = null;
  view.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  view.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) go(MK.SG * dx > 0 ? 1 : -1); });

  build();
  var timer = null, start = function () { if (!reduce) timer = setInterval(function () { go(1); }, 5000); };
  outer.addEventListener('mouseenter', function () { clearInterval(timer); });
  outer.addEventListener('mouseleave', start);
  start();
})();
