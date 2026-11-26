# Open with AnyProxy: bookmarklet and userscript

Open the page you're on through **[AnyProxy](https://anyproxy.site)**, a free web proxy, in one click. Useful when a page won't load on your network and you can't install an extension.

Two options, both tiny and dependency-free:

| | Bookmarklet | Userscript |
|---|---|---|
| Needs | Nothing, works in any desktop browser | A userscript manager (Tampermonkey, Violentmonkey) |
| How you use it | Click the bookmark | Userscript menu, or **Alt + Shift + P** |
| Source | [`bookmarklet.js`](bookmarklet.js) | [`open-with-anyproxy.user.js`](open-with-anyproxy.user.js) |

Prefer an extension? Use the official [AnyProxy extension for Chrome and Edge](https://chromewebstore.google.com/detail/gdeefgkephoadlankpbacofdfmdnncmi) ([source](https://github.com/anyproxysite/anyproxy-extension)).

## Bookmarklet

1. Show your bookmarks bar.
2. Create a new bookmark, name it **Open with AnyProxy**, and paste this as the URL:

```
javascript:(function(){window.open('https://anyproxy.site/?u='+encodeURIComponent(location.href)+'&src=bm','_blank','noopener');})();
```

3. On any page, click the bookmark. The page opens in a new tab through AnyProxy.

## Userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Install it from [Greasy Fork](https://greasyfork.org/en/scripts/607534-open-with-anyproxy), or open [`open-with-anyproxy.user.js`](https://raw.githubusercontent.com/anyproxysite/open-with-anyproxy/main/open-with-anyproxy.user.js) and confirm the install.
3. On any page, choose **Open this page with AnyProxy** from the userscript menu, or press **Alt + Shift + P**.

## What it sends

Only the address of the page you're on, and only when you click the bookmark or trigger the command. It goes to `anyproxy.site`, which opens that page through an AnyProxy server. Nothing runs in the background and nothing else is read from the page. `src=bm` just tells AnyProxy the request came from this tool so the page opens straight away.

## About AnyProxy

AnyProxy is a browser-based web proxy: the page opens in your tab, fetched through an AnyProxy server, so the site sees the proxy's IP address instead of yours. Free regions in Singapore, Frankfurt and Virginia; no account needed. It covers the tab you open through it, not your whole device, and is not a VPN. Monthly test results: [free web proxy test](https://anyproxy.site/free-web-proxy-test/). If a page won't open, check [status.anyproxy.site](https://status.anyproxy.site) for live region status, whether that site is currently working, and recent fixes, or report it there.

Not affiliated with other projects named "anyproxy".

## License

MIT
