/* Runs before first paint (a classic script, so it blocks): applies a saved theme, marks JS on. */
(function () {
  var html = document.documentElement;
  html.classList.remove('no-js');
  html.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') html.dataset.theme = saved;
  } catch (e) { /* storage unavailable: follow the system */ }
})();
