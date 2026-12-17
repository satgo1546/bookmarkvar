// ==UserScript==
// @name        禁止类SPA网站劫持跨页链接单击事件
// @description Kill superfluous SPAs, e.g., GitHub
// @version     20261217.2
// @author      satgo1546
// @homepageURL https://satgo1546.github.io/bookmarkvar/
// @namespace   https://satgo1546.github.io/
// @icon        data:image/webp;base64,UklGRsoAAABXRUJQVlA4TL0AAAAvP8APEEdAIECRJ/4fcYMlbhAIUOSRe5a44xkyAYtFUV8TMXximP8AAOF+SJbJWvU4YXAVyVZcxcK1EAtYwMK1EAtYwDfZ3nL/ZyL6PwHb6bi9vfrvBnCYzNOwmkEz0XkzrGQAO81kv5zqoJKdRLU71bOwlnmze9itB65WgHrWq8Nquk+gO6gDwjMvu3FZBWg3TJqgYRMUwipAE18EraMZDjRPdaDNShJfhDpAkyZo2ASFcLv5/8BL8JKH/woA
// @match       https://github.com/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

addEventListener('click', event => {
	if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
	const a = event.composedPath().find(el => el instanceof HTMLAnchorElement)
	if (!a) return
	const s = (a.getAttribute('href') || '').trim()
	if (/^($|#|javascript:|blob:)/i.test(s)) return
	if (!/^[a-z]+:/i.test(s) || /^(https?):/i.test(s)) {
		let url = new URL(a.href)
		if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) return
	}
	event.stopImmediatePropagation()
}, { capture: true })
