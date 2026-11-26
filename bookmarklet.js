// Readable source of the bookmarklet. The one-line version is in README.md.
// It opens the current page through AnyProxy (https://anyproxy.site) in a new tab.
javascript:(function () {
  window.open('https://anyproxy.site/?u=' + encodeURIComponent(location.href) + '&src=bm', '_blank', 'noopener');
})();
