// ==UserScript==
// @name        禁止类SPA网站劫持跨页链接单击事件
// @description Kill superfluous SPAs, e.g., GitHub
// @version     20261217.0
// @author      satgo1546
// @homepageURL https://satgo1546.github.io/bookmarkvar/
// @namespace   https://satgo1546.github.io/
// @icon        data:image/webp;base64,UklGRsoAAABXRUJQVlA4TL0AAAAvP8APEEdAIECRJ/4fcYMlbhAIUOSRe5a44xkyAYtFUV8TMXximP8AAOF+SJbJWvU4YXAVyVZcYeFaiAUsYOFaiAUs4DvrW+7/TET/J6Cdztvt1X83gd1knYbVTLqJrpthJRPY6Cbb5VInlWwkqsOlnoW1rJvD3WE9cHUEqOd4tVvN8AkMJ3VAeOblMC6rAB2GSRc07IJCWAVo4ougdXTDieapTrRbSeKLUAdo0gUNu6AQtpv/D7xMvGwP/xUA
// @match       https://github.com/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

{
	addEventListener('click', event => {
		if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
		let a
		for (const node of event.composedPath()) if (node instanceof HTMLAnchorElement) {
			a = node
			break
		}
		if (!a) return
		const s = (a.getAttribute('href') || '').trim()
		if (/^($|#|javascript:|blob:)/i.test(s)) return
		if (!/^[a-z]+:/i.test(s) || /^(https?):/i.test(s)) {
			let url = new URL(a.href)
			if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) return
		}
		event.stopImmediatePropagation()
	}, { capture: true })
}
