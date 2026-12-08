// טופס צור קשר: שולח ל-Google Apps Script (כתובת ב-data-endpoint)
(function () {
  var EN = document.documentElement.lang === 'en';
  var T = EN ? { need: 'Please fill in your name, a valid email and a message.', sending: 'Sending…', ok: 'Thanks! We received your message and will get back to you soon.', fail: 'Sending failed. Please try again.', off: 'The form is not connected yet.' }
             : { need: 'נא למלא שם, מייל תקין והודעה.', sending: 'שולח…', ok: 'תודה! הפנייה התקבלה ונחזור אליך בקרוב.', fail: 'השליחה נכשלה. נסו שוב.', off: 'הטופס עדיין לא מחובר.' };
  document.querySelectorAll('.mk-form').forEach(function (f) {
    var st = f.querySelector('.mk-status'), btn = f.querySelector('button');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = false;
      ['name', 'email', 'message'].forEach(function (n) {
        var el = f.elements[n], v = el.value.trim();
        var ok = v && (n !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok && !bad) { bad = true; el.focus(); }
      });
      if (bad) { st.textContent = T.need; return; }
      var url = f.dataset.endpoint;
      if (!url) { st.textContent = T.off; return; }
      var data = new URLSearchParams(new FormData(f)); data.append('lang', EN ? 'en' : 'he');
      btn.disabled = true; st.textContent = T.sending;
      fetch(url, { method: 'POST', mode: 'no-cors', body: data })
        .then(function () { f.reset(); st.textContent = T.ok; })
        .catch(function () { st.textContent = T.fail; })
        .then(function () { btn.disabled = false; });
    });
  });
})();
