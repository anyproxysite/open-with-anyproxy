// ==UserScript==
// @name         Open with AnyProxy
// @namespace    https://anyproxy.site
// @version      1.0.0
// @description  Open the current page through AnyProxy, a free web proxy, from your userscript menu or with Alt+Shift+P.
// @author       AnyProxy
// @homepageURL  https://github.com/anyproxysite/open-with-anyproxy
// @supportURL   https://github.com/anyproxysite/open-with-anyproxy/issues
// @license      MIT
// @match        *://*/*
// @exclude      *://anyproxy.site/*
// @exclude      *://*.anyproxy.site/*
// @grant        GM_registerMenuCommand
// @grant        GM_openInTab
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  // The page address goes to anyproxy.site only when you trigger the command.
  function proxyUrl(href) {
    return 'https://anyproxy.site/?u=' + encodeURIComponent(href) + '&src=bm';
  }

  function openCurrentPage() {
    GM_openInTab(proxyUrl(location.href), { active: true });
  }

  GM_registerMenuCommand('Open this page with AnyProxy', openCurrentPage);

  document.addEventListener('keydown', function (e) {
    if (e.altKey && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
      e.preventDefault();
      openCurrentPage();
    }
  });
})();
