/* Therapist Resources — theme toggle */
(function () {
  var html   = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var burger = document.getElementById('nav-burger');
  var links  = document.getElementById('nav-links');

  function getTheme() {
    return html.getAttribute('data-theme') || 'light';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('tr-theme', theme);
    if (toggle) {
      toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  /* Theme toggle */
  if (toggle) {
    toggle.addEventListener('click', function () {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* Sync with OS preference changes (no page reload) */
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', function (e) {
    if (!localStorage.getItem('tr-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  /* Mobile burger menu */
  if (burger && links) {
    burger.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    /* Close menu when a link is clicked */
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });

    /* Close on outside click */
    document.addEventListener('click', function (e) {
      if (!burger.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Initialise aria-pressed on load */
  applyTheme(getTheme());
})();
