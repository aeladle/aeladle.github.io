// Evening mode toggle + active nav link
(function () {
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) document.documentElement.removeAttribute('data-theme');
        else document.documentElement.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
      });
    }
    // Build the email link only in the browser, so spam bots scraping the HTML don't see a usable address
    document.querySelectorAll('.protected-email').forEach(function (el) {
      var rev = function (s) { return s.split('').reverse().join(''); };
      var addr = rev(el.getAttribute('data-u')) + String.fromCharCode(64) + rev(el.getAttribute('data-d'));
      var a = document.createElement('a');
      a.textContent = 'Email';
      a.title = 'Email me';
      a.href = '#';
      a.addEventListener('click', function (e) { e.preventDefault(); window.location.href = 'mai' + 'lto:' + addr; });
      el.replaceWith(a);
    });

    var path = window.location.pathname.replace(/index\.html$/, '');
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (path === href || path === href.replace(/\/$/, '') || path.indexOf(href.replace(/\/$/, '')) === 0 && href !== '/') {
        a.classList.add('active');
      }
    });
  });
})();
