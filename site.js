/* Vietgroup Empowers — shared page script */
(function () {
  var root = document.documentElement;

  // ---- Quick Exit: hide the page at once, then replace it in history with a neutral page ----
  function quickExit() {
    try { sessionStorage.clear(); } catch (e) {}
    document.title = 'Weather';
    if (document.body) document.body.style.display = 'none';
    window.location.replace('https://www.google.com/search?q=weather');
  }
  window.quickExit = quickExit;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') quickExit();
  });
  document.querySelectorAll('[data-quick-exit]').forEach(function (b) {
    b.addEventListener('click', quickExit);
  });

  // ---- Language: Vietnamese / English ----
  // Remembered only for this browser tab (sessionStorage), so nothing lingers on a shared device.
  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    try { sessionStorage.setItem('vg-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(root.getAttribute('data-lang') === 'vi' ? 'en' : 'vi');
    });
  });

  // ---- Mobile menu ----
  var menu = document.getElementById('mainmenu');
  var toggle = document.querySelector('.menu-toggle');
  if (menu && toggle) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
