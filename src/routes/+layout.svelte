<script lang="ts">
	import '../app.css';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';

	let { children } = $props();
	let user = $derived($page.data.user);
	let searchOpen = $state(false);
	let query = $state('');
	let navOpen = $state(false);
	let theme = $state('light');

	const navLinks = [
		{ href: '/', label: 'الرئيسية' },
		{ href: '/courses', label: 'الكورسات' },
		{ href: '/grades', label: 'السنوات' },
		{ href: '/honor', label: 'لوحة الشرف' },
		{ href: '/contact', label: 'تواصل معنا' }
	];

	onMount(() => {
		const saved = localStorage.getItem('me-theme') ?? 'light';
		theme = saved;
		applyTheme(saved);
	});

	function applyTheme(t: string) {
		document.documentElement.setAttribute('data-theme', t);
		theme = t;
		localStorage.setItem('me-theme', t);
	}
	function toggleTheme() {
		applyTheme(theme === 'dark' ? 'light' : 'dark');
	}
	function submitSearch() {
		if (query.trim()) location.href = `/courses?q=${encodeURIComponent(query.trim())}`;
	}
</script>

<div class="topbar">
	<div class="container topbar__inner">
		<span class="topbar__phone">📞 <a href="tel:+201000000000">0100 000 0000</a></span>
		<span class="topbar__social">
			<a href="#">FB</a><a href="#">YT</a><a href="#">WA</a>
		</span>
	</div>
</div>

<header class="header">
	<div class="container header__inner">
		<a class="brand" href="/">
			<span class="brand__mark">∑</span>
			<span class="brand__text">
				<strong>المهندس في الرياضيات</strong>
				<small>أ. رزق العسكري</small>
			</span>
		</a>

		<nav class="nav" class:open={navOpen}>
			{#each navLinks as l}
				<a href={l.href} onclick={() => (navOpen = false)}>{l.label}</a>
			{/each}
		</nav>

		<div class="header__actions">
			<button class="icon-btn" onclick={() => (searchOpen = !searchOpen)} aria-label="بحث">🔍</button>
			<button class="icon-btn" onclick={toggleTheme} aria-label="تبديل الوضع">{theme === 'dark' ? '☀️' : '🌙'}</button>
			{#if user}
				<a class="btn btn--ghost" href="/dashboard">حسابي</a>
			{:else}
				<a class="btn btn--ghost" href="/login">دخول</a>
				<a class="btn btn--primary" href="/register">حساب جديد</a>
			{/if}
			<button class="icon-btn nav-toggle" onclick={() => (navOpen = !navOpen)} aria-label="القائمة">☰</button>
		</div>
	</div>

	{#if searchOpen}
		<div class="search-bar">
			<div class="container">
				<input
					type="search"
					bind:value={query}
					onkeydown={(e) => e.key === 'Enter' && submitSearch()}
					placeholder="ابحث في الكورسات (مثال: تفاضل، جبر، ثالثة)…"
				/>
			</div>
		</div>
	{/if}
</header>

<main>
	{@render children()}
</main>

<footer class="footer">
	<div class="container footer__inner">
		<div class="footer__brand">
			<span class="brand__mark">∑</span>
			<div>
				<strong>المهندس في الرياضيات</strong>
				<small>أ. رزق العسكري — رياضيات ثانوي</small>
			</div>
		</div>
		<nav class="footer__nav">
			{#each navLinks as l}<a href={l.href}>{l.label}</a>{/each}
		</nav>
		<div class="footer__social"><a href="#">FB</a><a href="#">YT</a><a href="#">WA</a></div>
	</div>
	<div class="footer__bottom"><div class="container">© {new Date().getFullYear()} المهندس في الرياضيات — جميع الحقوق محفوظة.</div></div>
</footer>

<style>
	.topbar { background: var(--color-navy); color: #cdd8f3; font-size: 13px; }
	.topbar__inner { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; padding-bottom: 8px; }
	.topbar a { color: var(--color-gold-soft); }
	.topbar__social a { margin-inline-start: 12px; }

	.header { position: sticky; top: 0; z-index: 50; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border-bottom: 1px solid var(--color-border); }
	[data-theme='dark'] .header { background: rgba(17, 28, 58, 0.9); }
	.header__inner { display: flex; align-items: center; gap: 16px; padding-top: 12px; padding-bottom: 12px; }
	.brand { display: flex; align-items: center; gap: 10px; }
	.brand__mark { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg, var(--color-navy), var(--color-navy-2)); color: var(--color-gold); font-size: 26px; font-weight: 800; }
	.brand__text { display: flex; flex-direction: column; line-height: 1.15; }
	.brand__text strong { font-size: 17px; }
	.brand__text small { color: var(--color-muted); font-size: 13px; }
	.nav { display: flex; gap: 6px; margin-inline-start: auto; }
	.nav a { padding: 8px 12px; border-radius: 10px; font-weight: 600; }
	.nav a:hover { background: var(--color-surface-2); color: var(--color-navy); }
	.header__actions { display: flex; align-items: center; gap: 8px; }
	.icon-btn { background: var(--color-surface-2); border: 1px solid var(--color-border); color: var(--color-ink); width: 42px; height: 42px; border-radius: 12px; cursor: pointer; font-size: 18px; display: inline-flex; align-items: center; justify-content: center; }
	.nav-toggle { display: none; }
	.search-bar { border-top: 1px solid var(--color-border); padding: 10px 0; background: var(--color-surface); }
	.search-bar input { width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--bg); color: var(--color-ink); font-family: inherit; }

	.footer { background: var(--color-navy); color: #cdd8f3; padding-top: 44px; margin-top: 40px; }
	.footer__inner { display: flex; justify-content: space-between; gap: 24px; flex-wrap: wrap; align-items: center; padding-bottom: 30px; }
	.footer__brand { display: flex; align-items: center; gap: 12px; }
	.footer__brand strong { color: #fff; display: block; }
	.footer__brand small { color: #9fb0d4; }
	.footer__nav { display: flex; gap: 16px; flex-wrap: wrap; }
	.footer__nav a:hover { color: var(--color-gold); }
	.footer__social a { margin-inline-start: 8px; }
	.footer__social a:hover { color: var(--color-gold); }
	.footer__bottom { border-top: 1px solid rgba(255, 255, 255, 0.1); padding: 16px 0; font-size: 13px; color: #9fb0d4; text-align: center; }

	@media (max-width: 900px) {
		.nav { position: fixed; inset: 64px 0 auto 0; flex-direction: column; background: var(--color-surface); padding: 16px; gap: 4px; border-bottom: 1px solid var(--color-border); transform: translateY(-120%); transition: transform 0.25s ease; box-shadow: var(--color-surface) 0 10px 30px rgba(13, 27, 62, 0.08); }
		.nav.open { transform: translateY(0); }
		.nav-toggle { display: inline-flex; }
		.header__actions a.btn--ghost, .header__actions a.btn--primary { display: none; }
	}
</style>
