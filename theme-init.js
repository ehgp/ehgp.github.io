// Light or dark, decided in one place and before the first paint: the saved choice (cookie `theme`),
// else the device setting. Any other cookie value counts as not set. See DESIGN.md, "Dark mode".
(function () {
  var root = document.documentElement;
  var device = window.matchMedia('(prefers-color-scheme: dark)');

  function set(theme) {
    root.setAttribute('data-theme', theme);
    // Browser bar follows the page.
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = theme === 'dark' ? '#000000' : '#faf7fa';
  }

  function apply() {
    var saved = /(?:^|;\s*)theme=(light|dark)(?:;|$)/.exec(document.cookie);
    set(saved ? saved[1] : device.matches ? 'dark' : 'light');
  }

  window.toggleTheme = function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = 'theme=' + next + '; Path=/; Max-Age=31536000; SameSite=Lax' + secure;
    set(next);
  };

  apply();
  device.addEventListener('change', apply);
  // Paper stays light.
  window.addEventListener('beforeprint', function () {
    set('light');
  });
  window.addEventListener('afterprint', apply);
})();
