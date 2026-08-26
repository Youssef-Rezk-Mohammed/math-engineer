<script lang="ts">
	import '../app.css';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	import { Search, Moon, Sun, Menu, X, UserPlus, LogIn, ChevronLeft } from 'lucide-svelte';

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

	const socials = [
		{ network: 'facebook' as const, href: 'https://facebook.com', label: 'فيسبوك' },
		{ network: 'youtube' as const, href: 'https://youtube.com', label: 'يوتيوب' },
		{ network: 'whatsapp' as const, href: 'https://wa.me/201000000000', label: 'واتساب' }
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
		<a class="topbar__phone" href="tel:+201000000000">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
			<span>0100 000 0000</span>
		</a>
		<span class="topbar__social">
			{#each socials as s}
				<a href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer">
					<SocialIcon network={s.network} />
				</a>
			{/each}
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
				<a href={l.href} class:active={$page.url.pathname === l.href} onclick={() => (navOpen = false)}>{l.label}</a>
			{/each}
		</nav>

		<div class="header__actions">
			<button class="icon-btn" onclick={() => (searchOpen = !searchOpen)} aria-label="بحث">
				<Search size={20} />
			</button>
			<button class="icon-btn" onclick={toggleTheme} aria-label="تبديل الوضع">
				{#if theme === 'dark'}<Sun size={20} />{:else}<Moon size={20} />{/if}
			</button>
			{#if user}
				<a class="btn btn--ghost" href="/dashboard">حسابي</a>
			{:else}
				<a class="btn btn--ghost header__login" href="/login">
					<LogIn size={18} /> دخول
				</a>
				<a class="btn btn--primary" href="/register">
					<UserPlus size={18} /> حساب جديد
				</a>
			{/if}
			<button class="icon-btn nav-toggle" onclick={() => (navOpen = !navOpen)} aria-label="القائمة">
				{#if navOpen}<X size={20} />{:else}<Menu size={20} />{/if}
			</button>
		</div>
	</div>

	{#if searchOpen}
		<div class="search-bar">
			<div class="container">
				<div class="search-bar__field">
					<Search size={20} />
					<input
						type="search"
						bind:value={query}
						onkeydown={(e) => e.key === 'Enter' && submitSearch()}
						placeholder="ابحث في الكورسات (مثال: تفاضل، جبر، ثالثة)…"
					/>
				</div>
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
		<div class="footer__social">
			{#each socials as s}
				<a href={s.href} aria-label={s.label} title={s.label} target="_blank" rel="noopener noreferrer">
					<SocialIcon network={s.network} />
				</a>
			{/each}
		</div>
	</div>
	<div class="footer__bottom"><div class="container">© {new Date().getFullYear()} المهندس في الرياضيات — جميع الحقوق محفوظة.</div></div>
</footer>

<style>
	.topbar { background: var(--color-navy); color: #cdd8f3; font-size: 13px; }
	.topbar__inner { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; padding-bottom: 8px; gap: 12px; }
	.topbar__phone { display: inline-flex; align-items: center; gap: 6px; color: var(--color-gold-soft); font-weight: 600; text-decoration: none; }
	.topbar__phone svg { flex: none; }
	.topbar__social { display: inline-flex; align-items: center; gap: 6px; }
	.topbar__social a { display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 8px; color: var(--color-gold-soft); background: rgba(255,255,255,0.06); transition: background 0.2s ease, color 0.2s ease; }
	.topbar__social a:hover { background: var(--color-gold); color: var(--color-navy); }

	.header { position: sticky; top: 0; z-index: 50; background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(10px); border-bottom: 1px solid var(--color-border); }
	[data-theme='dark'] .header { background: rgba(17, 28, 58, 0.92); }
	.header__inner { display: flex; align-items: center; gap: 16px; padding-top: 12px; padding-bottom: 12px; }
	.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
	.brand__mark { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(135deg, var(--color-navy), var(--color-navy-2)); color: var(--color-gold); font-size: 26px; font-weight: 800; }
	.brand__text { display: flex; flex-direction: column; line-height: 1.15; }
	.brand__text strong { font-size: 17px; color: var(--color-ink); }
	.brand__text small { color: var(--color-muted); font-size: 13px; }

	.nav { display: flex; gap: 4px; margin-inline-start: auto; }
	.nav a {
		padding: 8px 14px; border-radius: 10px; font-weight: 600; color: var(--color-ink);
		text-decoration: none; transition: background 0.2s ease, color 0.2s ease;
	}
	.nav a:hover { background: var(--color-surface-2); color: var(--color-navy); }
	[data-theme='dark'] .nav a:hover { color: var(--color-gold); }
	.nav a.active { background: var(--color-navy); color: #fff; }
	[data-theme='dark'] .nav a.active { background: var(--color-gold); color: var(--color-navy); }

	.header__actions { display: flex; align-items: center; gap: 8px; }
	.icon-btn { background: var(--color-surface-2); border: 1px solid var(--color-border); color: var(--color-ink); width: 42px; height: 42px; border-radius: 12px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
	.icon-btn:hover { background: var(--color-navy); color: #fff; border-color: var(--color-navy); }
	.nav-toggle { display: none; }
	.header__login { gap: 6px; }

	.search-bar { border-top: 1px solid var(--color-border); padding: 12px 0; background: var(--color-surface); }
	.search-bar__field { display: flex; align-items: center; gap: 10px; padding: 0 16px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--color-surface-2); color: var(--color-muted); }
	.search-bar__field input { flex: 1; width: 100%; padding: 12px 0; border: 0; background: transparent; color: var(--color-ink); font-family: inherit; outline: none; }

	.footer { background: var(--color-navy); color: #cdd8f3; padding-top: 44px; margin-top: 40px; }
	.footer__inner { display: flex; justify-content: space-between; gap: 24px; flex-wrap: wrap; align-items: center; padding-bottom: 30px; }
	.footer__brand { display: flex; align-items: center; gap: 12px; text-decoration: none; }
	.footer__brand strong { color: #fff; display: block; }
	.footer__brand small { color: #9fb0d4; }
	.footer__nav { display: flex; gap: 16px; flex-wrap: wrap; }
	.footer__nav a { color: #cdd8f3; text-decoration: none; font-weight: 600; }
	.footer__nav a:hover { color: var(--color-gold); }
	.footer__social { display: inline-flex; gap: 8px; }
	.footer__social a { display: inline-grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; color: var(--color-gold-soft); background: rgba(255,255,255,0.06); transition: background 0.2s ease, color 0.2s ease; }
	.footer__social a:hover { background: var(--color-gold); color: var(--color-navy); }
	.footer__bottom { border-top: 1px solid rgba(255, 255, 255, 0.1); padding: 16px 0; font-size: 13px; color: #9fb0d4; text-align: center; }

	@media (max-width: 900px) {
		.nav { position: fixed; inset: 64px 0 auto 0; flex-direction: column; background: var(--color-surface); padding: 16px; gap: 4px; border-bottom: 1px solid var(--color-border); transform: translateY(-120%); transition: transform 0.25s ease; box-shadow: 0 10px 30px rgba(13, 27, 62, 0.08); }
		.nav.open { transform: translateY(0); }
		.nav-toggle { display: inline-flex; }
		.header__login, .header__actions a.btn--primary { display: none; }
	}
</style>
