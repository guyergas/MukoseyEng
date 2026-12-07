// אלמנטים דינמיים – מוקוסאי הנדסה. כל התנועה מושבתת כשהמשתמש ביקש להפחית תנועה.
(function () {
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

// 5. סליידר לקוחות: 4 בכל פעם (2 בטלפון), דפדוף בחיצים ואוטומטי
(function () {
  var first = document.querySelector('img[src*="clients/"]');
  if (!first) return;
  var grid = first.parentElement.parentElement;
  var tiles = [].slice.call(grid.children);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wrap = document.createElement('div'); wrap.className = 'mk-slider';
  var view = document.createElement('div'); view.className = 'mk-view';
  var track = document.createElement('div'); track.className = 'mk-track';
  tiles.concat(tiles.map(function (t) { var c = t.cloneNode(true); c.setAttribute('aria-hidden', 'true'); return c; }))
    .forEach(function (t) { var s = document.createElement('div'); s.className = 'mk-slide'; s.appendChild(t); track.appendChild(s); });
  view.appendChild(track);
  var prev = document.createElement('button'), next = document.createElement('button');
  prev.className = next.className = 'mk-arrow'; prev.setAttribute('aria-label', 'הקודם'); next.setAttribute('aria-label', 'הבא');
  prev.innerHTML = '&#8250;'; next.innerHTML = '&#8249;';
  wrap.appendChild(prev); wrap.appendChild(view); wrap.appendChild(next);
  grid.replaceWith(wrap);
  var n = tiles.length, i = 0;
  var per = function () { return window.innerWidth < 700 ? 2 : 4; };
  var go = function (d, instant) {
    i += d;
    if (i < 0) { i = n; go(0, true); i = n - 1; }
    track.style.transition = instant || reduce ? 'none' : 'transform .6s ease';
    track.style.transform = 'translateX(' + (-i * 100 / per()) + '%)';
    if (i >= n) setTimeout(function () { i = 0; go(0, true); }, 620);
  };
  next.onclick = function () { go(1); }; prev.onclick = function () { go(-1); };
  window.addEventListener('resize', function () { go(0, true); });
  var timer = null, start = function () { if (!reduce) timer = setInterval(function () { go(1); }, 3000); };
  wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
  wrap.addEventListener('mouseleave', start);
  start(); go(0, true);
})();

// 6. פרויקטים: עמודים של 3 (1 בטלפון), גלילה למעלה ולמטה
(function () {
  var grid = document.querySelector('.mk-projects');
  if (!grid) return;
  var items = [].slice.call(grid.children);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wrap = document.createElement('div'); wrap.className = 'mk-pwrap';
  var view = document.createElement('div'); view.className = 'mk-pview';
  var track = document.createElement('div'); track.className = 'mk-ptrack';
  var nav = document.createElement('div'); nav.className = 'mk-pnav';
  var up = document.createElement('button'), down = document.createElement('button'), dots = document.createElement('div');
  up.className = down.className = 'mk-arrow'; up.innerHTML = '&#8963;'; down.innerHTML = '&#8964;';
  up.setAttribute('aria-label', 'פרויקטים קודמים'); down.setAttribute('aria-label', 'פרויקטים הבאים'); dots.className = 'mk-dots';
  nav.appendChild(up); nav.appendChild(dots); nav.appendChild(down);
  view.appendChild(track); wrap.appendChild(view); wrap.appendChild(nav);
  grid.replaceWith(wrap);
  var pages = [], i = 0, per = 0;
  var build = function () {
    var p = window.innerWidth < 700 ? 1 : 3;
    if (p === per) return layout(); per = p;
    track.innerHTML = ''; dots.innerHTML = ''; pages = [];
    for (var k = 0; k < items.length; k += per) {
      var pg = document.createElement('div'); pg.className = 'mk-page';
      items.slice(k, k + per).forEach(function (it) { pg.appendChild(it); });
      track.appendChild(pg); pages.push(pg); dots.appendChild(document.createElement('i'));
    }
    i = 0; layout();
  };
  var layout = function () {
    var h = Math.max.apply(null, pages.map(function (p) { return p.offsetHeight; }));
    pages.forEach(function (p) { p.style.height = h + 'px'; });
    view.style.height = h + 'px';
    track.style.transform = 'translateY(' + (-i * h) + 'px)';
    [].forEach.call(dots.children, function (d, k) { d.className = k === i ? 'on' : ''; });
  };
  var go = function (d) { i = (i + d + pages.length) % pages.length; layout(); };
  up.onclick = function () { go(-1); }; down.onclick = function () { go(1); };
  window.addEventListener('resize', build);
  window.addEventListener('load', function () { per = 0; build(); });
  build();
  var timer = null, start = function () { if (!reduce) timer = setInterval(function () { go(1); }, 5000); };
  wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
  wrap.addEventListener('mouseleave', start);
  start();
})();
