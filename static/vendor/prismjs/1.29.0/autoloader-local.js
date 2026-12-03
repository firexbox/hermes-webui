/* Prism autoloader → local components.
 * Prism's autoloader defaults to fetching grammar files from
 * https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/ at runtime, so any
 * language not built into prism-core (everything except markup/css/clike/
 * javascript) stalled on a third-party CDN. Point it at the vendored copy.
 * Must load AFTER prism-autoloader.min.js (both are defer, so order holds). */
(function () {
  if (window.Prism && Prism.plugins && Prism.plugins.autoloader) {
    Prism.plugins.autoloader.languages_path = 'static/vendor/prismjs/1.29.0/components/';
  }
})();
