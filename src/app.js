(function () {
  var d = document;
  var menuBtn = d.querySelector('.menu-btn');
  var nav = d.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
  }
  var tops = d.querySelectorAll('.nav-top');
  function closeAll(except) {
    tops.forEach(function (b) {
      if (b !== except) { b.setAttribute('aria-expanded', 'false'); b.parentNode.classList.remove('open'); }
    });
  }
  tops.forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentNode, open = !li.classList.contains('open');
      closeAll(b);
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
    });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAll();
      if (nav && nav.classList.contains('open')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
    }
  });
  d.addEventListener('click', function (e) { if (!e.target.closest('.has-sub')) closeAll(); });
  if (nav) nav.addEventListener('click', function (e) {
    if (e.target.closest('a') && nav.classList.contains('open')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  // Demo enquiry form: validate in the browser, never send anything.
  d.querySelectorAll('[data-demo-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Array.prototype.filter.call(f.elements, function (el) { return el.required && !el.value.trim(); });
      bad.forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
      var note = f.querySelector('.form-note');
      if (bad.length) { bad[0].focus(); note.textContent = 'Please fill in your name, phone and grade.'; return; }
      note.textContent = 'Thank you. This is a demo, so nothing was sent. In production this request reaches the admissions office, which calls back within one working day.';
      f.reset();
    });
  });

  // Campus film: load the video only when someone asks to watch it.
  d.querySelectorAll('[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = d.createElement('video');
      v.src = btn.getAttribute('data-video');
      v.controls = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute('aria-label', btn.getAttribute('aria-label'));
      btn.replaceWith(v);
      v.focus();
    });
  });
})();
