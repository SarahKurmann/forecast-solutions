// Forecast Solutions — shared behaviour

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
      });
    });
  }

  // Highlight active nav link based on current page
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main-nav a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });

  // Generic form handling for the three data-forms (tester, interview, kontakt)
  document.querySelectorAll('form.data-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var status = form.querySelector('.form-status');
      if (!status) return;

      // If the form still points at the Formspree placeholder, don't actually
      // submit — show a friendly reminder instead of a silent failure.
      var action = form.getAttribute('action') || '';
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        status.textContent = 'Formular ist noch nicht verbunden. Siehe README für die Einrichtung von Formspree.';
        status.classList.remove('success');
        status.classList.add('error', 'show');
        return;
      }

      // Otherwise let it submit normally (Formspree handles it via AJAX-friendly
      // redirect, or falls through to its default POST/redirect behaviour).
      status.textContent = 'Wird gesendet…';
      status.classList.remove('error');
      status.classList.add('show');
    });
  });
});
