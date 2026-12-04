/* Runs before first paint (a classic script, so it blocks): marks JS on. The site is always dark (data-theme on <html>). */
(function () {
  var html = document.documentElement;
  html.classList.remove('no-js');
  html.classList.add('js');
  try { localStorage.removeItem('theme'); } catch (e) { /* storage unavailable */ }
})();
