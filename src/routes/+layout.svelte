<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { navItems, profile, socialLinks } from '$lib/config/site';
	import { siteSeo, toAbsoluteUrl } from '$lib/config/seo';
	import plexSansRegularFont from '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2?url';
	import plexSansBoldFont from '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2?url';
	import spaceGroteskMediumFont from '@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2?url';
	import spaceGroteskBoldFont from '@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2?url';
	import plexMonoRegularFont from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2?url';
	import { page } from '$app/stores';
	import { base, resolve } from '$app/paths';
	import {
		Menu,
		X,
		Github,
		Linkedin,
		Mail,
		MessageCircle,
		Instagram,
		Moon,
		Sun,
		ArrowUpRight,
		Heart
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';
	const themeStorageKey = 'anwar.dev-theme';

	let mobileOpen = false;
	let theme: ThemeMode = 'light';
	let navbarShellEl: HTMLDivElement | null = null;

	const navbarAccentActionButtonClass =
		'navbar-action-button inline-flex h-10 w-10 items-center justify-center rounded-xl border';
	const navbarMenuButtonClass =
		'navbar-menu-button inline-flex h-10 w-10 items-center justify-center rounded-xl border transition';
	const normalizePath = (path: string) => {
		const pathOnly = path.split(/[?#]/)[0] || '/';
		if (pathOnly === '/') return '/';
		return pathOnly.replace(/\/+$/, '');
	};
	const withBase = (href: string) => {
		if (!href.startsWith('/')) return href;
		return `${base}${href}`;
	};
	const normalizeHash = (value: string) => value.toLowerCase();
	const getTargetHash = (href: string) => {
		const hashIndex = href.indexOf('#');
		if (hashIndex === -1) return '';
		return normalizeHash(href.slice(hashIndex));
	};
	const matchesActivePath = (currentPath: string, currentHash: string, href: string) => {
		const targetPath = normalizePath(withBase(href));
		const targetHash = getTargetHash(href);
		const pathMatches =
			targetPath === '/'
				? currentPath === '/'
				: currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
		if (!pathMatches) return false;
		if (!targetHash) return true;
		return normalizeHash(currentHash) === targetHash;
	};
	let currentPath = '/';
	let currentHash = '';
	let canonicalUrl: string = siteSeo.siteUrl;
	let activeHrefSet = new Set<string>();
	const primaryNavOrder = ['/resume', '/projects', '/blog', '/contact'] as const;
	const navItemByHref = new Map(navItems.map((item) => [item.href, item]));
	const primaryNavbarItems = primaryNavOrder
		.map((href) => navItemByHref.get(href))
		.filter((item): item is (typeof navItems)[number] => Boolean(item));
	const mobilePrimaryNavbarItems = primaryNavbarItems.filter(
		(item) => item.href !== profile.contact
	);
	const isNavItemActive = (href: string | undefined, path: string, hash: string) =>
		typeof href === 'string' && matchesActivePath(path, hash, href);
	const socialIconMap = {
		github: Github,
		linkedin: Linkedin,
		instagram: Instagram,
		mail: Mail
	} as const;
	$: currentPath = normalizePath($page.url.pathname);
	$: currentHash = $page.url.hash;
	$: canonicalUrl = toAbsoluteUrl($page.url.pathname);
	$: {
		activeHrefSet = new Set(
			navItems
				.filter((item) => isNavItemActive(item.href, currentPath, currentHash))
				.map((item) => item.href)
		);
	}
	const handleWindowKeydown = (event: KeyboardEvent) => {
		if (event.key === 'Escape' && mobileOpen) {
			mobileOpen = false;
		}
	};

	const applyTheme = (nextTheme: ThemeMode) => {
		theme = nextTheme;
		const root = document.documentElement;
		const isDark = nextTheme === 'dark';
		root.classList.toggle('dark', isDark);
		root.dataset.theme = nextTheme;
		root.style.colorScheme = nextTheme;
	};

	const readStoredTheme = (): ThemeMode | null => {
		try {
			const storedTheme = localStorage.getItem(themeStorageKey);
			if (storedTheme === 'dark' || storedTheme === 'light') {
				return storedTheme;
			}
		} catch {
			// Ignore storage access errors and use fallback theme.
		}
		return null;
	};

	const toggleTheme = () => {
		const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';
		try {
			localStorage.setItem(themeStorageKey, nextTheme);
		} catch {
			// Ignore storage write errors to keep toggle functional.
		}
		applyTheme(nextTheme);
	};

	onMount(() => {
		const initialTheme =
			readStoredTheme() ?? (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
		applyTheme(initialTheme);

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemThemeChange = (event: MediaQueryListEvent) => {
			if (readStoredTheme()) {
				return;
			}
			applyTheme(event.matches ? 'dark' : 'light');
		};

		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target as HTMLElement | null;
			if (!target) return;
			if (mobileOpen && navbarShellEl && !navbarShellEl.contains(target)) {
				mobileOpen = false;
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);
		window.addEventListener('pointerdown', handlePointerDown);
		return () => {
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
			window.removeEventListener('pointerdown', handlePointerDown);
		};
	});

	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${siteSeo.siteUrl}/#person`,
				name: profile.name,
				givenName: 'Kaspul',
				familyName: 'Anwar',
				alternateName: siteSeo.aliases,
				url: siteSeo.siteUrl,
				image: toAbsoluteUrl(siteSeo.image),
				jobTitle: profile.role,
				email: `mailto:${profile.email}`,
				sameAs: siteSeo.sameAs,
				knowsAbout: [
					'Machine Learning',
					'Data Analytics',
					'Artificial Intelligence',
					'Data Science',
					'Python',
					'TensorFlow'
				]
			},
			{
				'@type': 'WebSite',
				'@id': `${siteSeo.siteUrl}/#website`,
				url: siteSeo.siteUrl,
				name: profile.name,
				alternateName: 'anwar.page',
				inLanguage: 'en',
				publisher: {
					'@id': `${siteSeo.siteUrl}/#person`
				}
			}
		]
	}).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="96x96" href="/favicon/favicon-96x96.png" />
	<link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
	<link rel="shortcut icon" href="/favicon/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
	<meta name="apple-mobile-web-app-title" content="Anwar" />
	<meta name="theme-color" content="#3e86ff" />
	<link rel="manifest" href="/favicon/site.webmanifest" />
	<link rel="canonical" href={canonicalUrl} />
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={siteSeo.locale} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={toAbsoluteUrl(siteSeo.image)} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content={siteSeo.imageWidth.toString()} />
	<meta property="og:image:height" content={siteSeo.imageHeight.toString()} />
	<meta property="og:image:alt" content={`Portrait of ${profile.name}`} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={toAbsoluteUrl(siteSeo.image)} />
	<meta name="twitter:image:alt" content={`Portrait of ${profile.name}`} />
	{@html `<script type="application/ld+json">${structuredData}<${'/'}script>`}
	<link
		rel="preload"
		href={plexSansRegularFont}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link rel="preload" href={plexSansBoldFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link
		rel="preload"
		href={spaceGroteskMediumFont}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href={spaceGroteskBoldFont}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href={plexMonoRegularFont}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>

<svelte:window on:keydown={handleWindowKeydown} />

<div class="min-h-screen bg-white text-black">
	<header class="site-header sticky z-50">
		<div
			bind:this={navbarShellEl}
			class="navbar-shell mx-auto max-w-6xl px-6 sm:px-7 md:px-8 lg:px-9"
		>
			<div
				class="navbar-inner flex items-center justify-between gap-4 sm:gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
			>
				<a href={resolve('/')} class="flex min-w-0 items-center lg:justify-self-start">
					<img
						src="/logos/logo_white.webp"
						alt="Anwar"
						class="h-10 w-auto object-contain sm:h-11"
					/>
				</a>

				<nav class="hidden h-full items-center justify-center gap-6 lg:flex xl:gap-8">
					{#each primaryNavbarItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`nav-font border-b py-1 text-[15px] font-medium transition ${
								activeHrefSet.has(item.href)
									? 'navbar-nav-link-active border-white text-white'
									: 'navbar-nav-link border-transparent text-white/80'
							}`}
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<div class="hidden items-center justify-end gap-2 lg:flex">
					<button
						type="button"
						aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						aria-pressed={theme === 'dark'}
						title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						class={navbarAccentActionButtonClass}
						on:click={toggleTheme}
					>
						<span class="navbar-theme-icon" aria-hidden="true">
							<span class="navbar-theme-icon-sun">
								<Sun size={17} strokeWidth={2} />
							</span>
							<span class="navbar-theme-icon-moon">
								<Moon size={17} strokeWidth={2} />
							</span>
						</span>
					</button>
				</div>

				<div class="flex items-center gap-2 lg:hidden">
					<button
						type="button"
						aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						aria-pressed={theme === 'dark'}
						title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						class={navbarAccentActionButtonClass}
						on:click={toggleTheme}
					>
						<span class="navbar-theme-icon" aria-hidden="true">
							<span class="navbar-theme-icon-sun">
								<Sun size={17} strokeWidth={2} />
							</span>
							<span class="navbar-theme-icon-moon">
								<Moon size={17} strokeWidth={2} />
							</span>
						</span>
					</button>

					<button
						type="button"
						class={navbarMenuButtonClass}
						aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
						aria-expanded={mobileOpen}
						aria-controls="mobile-navbar-menu"
						on:click={() => {
							mobileOpen = !mobileOpen;
						}}
					>
						{#if mobileOpen}
							<X size={18} strokeWidth={2} />
						{:else}
							<Menu size={18} strokeWidth={2} />
						{/if}
					</button>
				</div>
			</div>

			<div
				id="mobile-navbar-menu"
				class:mobile-navbar-panel-open={mobileOpen}
				class="mobile-navbar-panel lg:hidden"
				aria-hidden={!mobileOpen}
			>
				<div class="mobile-navbar-panel-inner">
					<nav class="mobile-menu-scroll max-h-[calc(100dvh-7.25rem)] overflow-y-auto py-2">
						<a
							href={resolve('/')}
							tabindex={mobileOpen ? 0 : -1}
							class="mobile-dropdown-link"
							on:click={() => {
								mobileOpen = false;
							}}
						>
							<span>Home</span>
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>

						{#each mobilePrimaryNavbarItems as item (item.href)}
							<a
								href={resolve(item.href)}
								tabindex={mobileOpen ? 0 : -1}
								class="mobile-dropdown-link"
								on:click={() => {
									mobileOpen = false;
								}}
							>
								<span>{item.label}</span>
								<ArrowUpRight size={15} strokeWidth={2} />
							</a>
						{/each}

						<a
							href={resolve(profile.contact)}
							tabindex={mobileOpen ? 0 : -1}
							class="mobile-dropdown-cta mt-1 flex items-center justify-center rounded-[1rem] px-3.5 py-3 text-[0.92rem] font-semibold tracking-[-0.01em] transition"
							on:click={() => {
								mobileOpen = false;
							}}
						>
							<span class="flex items-center gap-2.5">
								<MessageCircle size={17} strokeWidth={2} />
								Contact
							</span>
						</a>
					</nav>
				</div>
			</div>
		</div>
	</header>

	<main>
		<slot />
	</main>

	<footer>
		<div class="mx-auto max-w-6xl px-7 pt-6 pb-10 sm:px-7 sm:pt-8 sm:pb-12 md:px-9 lg:px-10">
			<div class="footer-shell">
				<div class="footer-card-body flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
					<div class="max-w-xl text-center md:text-left">
						<span class="footer-status-badge">Open For Opportunity</span>
						<p class="footer-description">
							Always excited to learn, collaborate, and create impactful AI and data-driven solutions. Let's build something together.
						</p>
					</div>

					<div class="flex shrink-0 flex-col items-center gap-2 md:items-start">
						<h3 class="footer-social-heading">Let's Connect</h3>
						<nav aria-label="Social links" class="flex flex-wrap items-start justify-center gap-2.5 md:justify-start">
							{#each socialLinks as link}
								{@const IconComponent = socialIconMap[link.icon]}
								<a
									href={link.url}
									target={link.icon === 'mail' ? undefined : '_blank'}
									rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
									class="footer-social-cta"
									aria-label={link.label}
								>
									<IconComponent size={18} strokeWidth={2} />
								</a>
							{/each}
						</nav>
					</div>
				</div>

				<div class="footer-brand-wrapper">
					<p class="footer-brand" aria-hidden="true">ANWAR</p>
				</div>
			</div>

			<div class="footer-bottom-meta">
				<p class="footer-copyright">
					&copy; 2026 {profile.name}. All rights reserved.
				</p>
				<p class="footer-made-with inline-flex flex-wrap items-center gap-1.5">
					<span>Made with</span>
					<Heart
						size={14}
						strokeWidth={2.4}
						fill="currentColor"
						class="text-red-400"
						aria-label="love"
					/>
					<span>using</span>
					<img
						src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg"
						alt=""
						loading="lazy"
						class="h-3.5 w-3.5"
					/>
					<a
						href="https://svelte.dev/"
						target="_blank"
						rel="noopener noreferrer"
						class="footer-made-with-link"
					>
						SvelteKit.
					</a>
				</p>
			</div>
		</div>
	</footer>
</div>

<style>
	.site-header {
		--navbar-radius: 20px;
		--navbar-content-height: 3.75rem;
		--navbar-bar-height: calc(var(--navbar-content-height) + 2px);
		top: 0.75rem;
		height: var(--navbar-bar-height, 3.875rem);
		border-bottom: 1px solid transparent;
		background-color: transparent;
		overflow: visible;
	}

	.navbar-inner {
		position: relative;
		z-index: 2;
		height: var(--navbar-content-height, 3.75rem);
	}

	.navbar-shell {
		--navbar-bg-rgb: 62 134 255;
		--navbar-bg-alpha: 0.82;
		--navbar-border-alpha: 0.58;
		--navbar-glass-saturation: 1.618;
		position: relative;
		isolation: isolate;
		width: calc(100% - 3.5rem);
		max-width: 58rem;
		border: 1px solid rgb(255 255 255 / var(--navbar-border-alpha));
		border-radius: var(--navbar-radius);
		background-color: rgb(var(--navbar-bg-rgb) / var(--navbar-bg-alpha));
		box-shadow:
			0 13px 34px -21px rgb(17 67 151 / 0.62),
			0 0 0 1px rgb(255 255 255 / 0.15) inset,
			0 1px 0 rgb(255 255 255 / 0.34) inset,
			0 -1px 0 rgb(15 72 171 / 0.2) inset;
		transform: translate3d(0, 0, 0);
		overflow: visible;
		backdrop-filter: blur(16px) saturate(var(--navbar-glass-saturation)) contrast(1.08);
		-webkit-backdrop-filter: blur(16px) saturate(var(--navbar-glass-saturation)) contrast(1.08);
	}

	.navbar-shell img {
		height: 1.25rem;
		width: auto;
	}

	.navbar-action-button {
		border-color: rgb(255 255 255 / 0.38);
		background-color: rgb(25 78 168 / 0.2);
		color: rgb(255 255 255 / 0.96);
		touch-action: manipulation;
		transition:
			border-color 160ms ease,
			background-color 160ms ease,
			color 160ms ease;
	}

	.navbar-theme-icon {
		position: relative;
		display: inline-block;
		width: 17px;
		height: 17px;
		flex: none;
	}

	.navbar-theme-icon-sun,
	.navbar-theme-icon-moon {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: opacity 100ms ease;
	}

	.navbar-theme-icon-sun {
		opacity: 0;
		transition-delay: 0ms;
	}

	.navbar-theme-icon-moon {
		opacity: 1;
		transition-delay: 110ms;
	}

	:root.dark .navbar-theme-icon-sun {
		opacity: 1;
		transition-delay: 110ms;
	}

	:root.dark .navbar-theme-icon-moon {
		opacity: 0;
		transition-delay: 0ms;
	}

	:root.dark .navbar-action-button {
		border-color: rgb(255 255 255 / 0.3);
		background-color: rgb(6 24 55 / 0.24);
		color: rgb(255 246 199 / 0.96);
	}

	@media (hover: hover) {
		.navbar-action-button:hover {
			border-color: rgb(114 165 255 / 0.82);
			background-color: #173f7a;
			color: white;
		}

		:root.dark .navbar-action-button:hover {
			border-color: rgb(255 233 143 / 0.9);
			background-color: #ffd866;
			color: #173f7a;
		}
	}

	.navbar-action-button:active {
		border-color: rgb(89 148 255 / 0.9);
		background-color: #102c59;
		color: white;
	}

	:root.dark .navbar-action-button:active {
		border-color: #ffe998;
		background-color: #f4c84f;
		color: #102c59;
	}

	.navbar-action-button:focus-visible {
		outline: 2px solid white;
		outline-offset: 2px;
	}

	.navbar-menu-button {
		border-color: white;
		background-color: white;
		color: #3e86ff;
	}

	.navbar-menu-button:hover {
		border-color: rgb(255 255 255 / 0.9);
		background-color: rgb(255 255 255 / 0.9);
		color: #286edc;
	}

	:root.dark .navbar-shell {
		--navbar-bg-alpha: 0.72;
		--navbar-border-alpha: 0.36;
		box-shadow:
			0 13px 34px -20px rgb(0 0 0 / 0.78),
			0 0 0 1px rgb(255 255 255 / 0.1) inset,
			0 1px 0 rgb(255 255 255 / 0.2) inset,
			0 -1px 0 rgb(0 0 0 / 0.28) inset;
		backdrop-filter: blur(16px) saturate(var(--navbar-glass-saturation)) contrast(1.1)
			brightness(0.9);
		-webkit-backdrop-filter: blur(16px) saturate(var(--navbar-glass-saturation)) contrast(1.1)
			brightness(0.9);
	}

	@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
		.navbar-shell {
			--navbar-bg-alpha: 0.96;
		}

		:root.dark .navbar-shell {
			--navbar-bg-alpha: 0.92;
		}
	}

	@media (prefers-reduced-transparency: reduce) {
		.navbar-shell {
			--navbar-bg-alpha: 0.96;
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}

		:root.dark .navbar-shell {
			--navbar-bg-alpha: 0.92;
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}
	}

	@media (min-width: 640px) {
		.site-header {
			--navbar-content-height: 4rem;
			height: var(--navbar-bar-height);
		}

		.navbar-shell {
			width: calc(100% - 3.5rem);
			padding-inline: 1.75rem;
		}

		.navbar-shell img {
			height: 1.39rem;
		}

		.navbar-inner {
			height: var(--navbar-content-height);
		}
	}

	@media (min-width: 1024px) {
		.navbar-shell {
			width: calc(100% - 5rem);
			max-width: 46rem;
		}
	}

	@media (min-width: 768px) and (max-width: 1023.98px) {
		.navbar-shell {
			width: calc(100% - 4.5rem);
		}
	}

	.navbar-nav-link,
	.navbar-nav-link-active {
		color: rgb(255 255 255 / 0.82);
	}

	.navbar-nav-link:hover,
	.navbar-nav-link-active {
		border-color: white;
		color: white;
	}

	.mobile-menu-scroll {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}

	.mobile-menu-scroll::-webkit-scrollbar {
		width: 0;
		height: 0;
		display: none;
	}

	.mobile-navbar-panel {
		max-height: 0;
		opacity: 0;
		pointer-events: none;
		overflow: hidden;
		transform: translateY(-0.12rem);
		transition:
			max-height 260ms cubic-bezier(0.22, 1, 0.36, 1),
			opacity 180ms ease,
			transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.mobile-navbar-panel-open {
		max-height: calc(100dvh - var(--navbar-bar-height) - 1.5rem);
		opacity: 1;
		pointer-events: auto;
		transform: translateY(0);
	}

	.mobile-navbar-panel-inner {
		position: relative;
		min-height: 0;
		overflow: hidden;
		padding-bottom: 0.45rem;
	}

	.mobile-dropdown-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: 3rem;
		border-radius: 0.95rem;
		padding: 0.76rem 0.9rem;
		color: rgb(255 255 255 / 0.84);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: 0;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	.mobile-dropdown-link:hover {
		background-color: rgb(255 255 255 / 0.13);
		color: white;
	}

	.mobile-dropdown-cta {
		border: 1px solid white;
		background-color: white;
		color: #3e86ff;
	}

	.mobile-dropdown-cta:hover {
		border-color: rgb(255 255 255 / 0.9);
		background-color: rgb(255 255 255 / 0.9);
	}

	@media (prefers-reduced-motion: reduce) {
		.navbar-action-button,
		.navbar-theme-icon-sun,
		.navbar-theme-icon-moon {
			transition: none;
		}

		.mobile-navbar-panel {
			transition: none;
		}
	}

	@media (min-width: 1024px) {
		.site-header {
			height: auto;
		}

		.mobile-navbar-panel {
			display: none;
		}
	}

	/* ───────────────────── Footer ───────────────────── */

	/*
	 * The glass background lives on ::before so the browser can composite it
	 * independently — this eliminates the blue flash that occurred when
	 * backdrop-filter and background-color shared the same element during
	 * fast-scroll viewport entry.
	 */
	.footer-shell {
		--footer-bg-rgb: 62 134 255;
		--footer-bg-alpha: 0.82;
		--footer-border-alpha: 0.58;
		--footer-glass-saturation: 1.618;
		--footer-brand-size: clamp(6rem, 18vw, 16rem);
		--footer-brand-visible-ratio: 0.425;
		position: relative;
		isolation: isolate;
		width: 100%;
		padding: 0;
		border-radius: 20px;
		color: rgb(255 255 255 / 0.92);
		transition: color 180ms ease;
		overflow: hidden;
	}

	.footer-shell::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		background-color: rgb(var(--footer-bg-rgb) / var(--footer-bg-alpha));
		border: 1px solid rgb(255 255 255 / var(--footer-border-alpha));
		box-shadow:
			0 13px 34px -21px rgb(17 67 151 / 0.62),
			0 0 0 1px rgb(255 255 255 / 0.15) inset,
			0 1px 0 rgb(255 255 255 / 0.34) inset,
			0 -1px 0 rgb(15 72 171 / 0.2) inset;
		backdrop-filter: blur(16px) saturate(var(--footer-glass-saturation)) contrast(1.08);
		-webkit-backdrop-filter: blur(16px) saturate(var(--footer-glass-saturation)) contrast(1.08);
		transition: background-color 180ms ease;
	}

	.footer-card-body {
		padding: 2rem 1.5rem;
	}

	.footer-status-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		padding: 0.35rem 0.875rem;
		border-radius: 9999px;
		border: 1px solid rgb(255 255 255 / 0.3);
		background-color: rgb(255 255 255 / 0.1);
		color: rgb(255 255 255 / 0.95);
		backdrop-filter: blur(4px);
	}

	.footer-description {
		margin-top: 0.75rem;
		font-size: 15px;
		line-height: 1.75;
		color: rgb(255 255 255 / 0.75);
		max-width: 32rem;
		overflow-wrap: break-word;
	}

	.footer-social-heading {
		font-family: var(--font-heading);
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.01em;
		color: rgb(255 255 255 / 0.62);
	}

	.footer-social-cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.55rem;
		border-radius: 0.75rem;
		border: 1px solid rgb(255 255 255 / 0.38);
		background-color: rgb(25 78 168 / 0.2);
		color: rgb(255 255 255 / 0.96);
		touch-action: manipulation;
		transition:
			border-color 160ms ease,
			background-color 160ms ease,
			color 160ms ease;
	}

	@media (hover: hover) {
		.footer-social-cta:hover {
			border-color: rgb(114 165 255 / 0.82);
			background-color: #173f7a;
			color: white;
		}
	}

	.footer-social-cta:active {
		border-color: rgb(89 148 255 / 0.9);
		background-color: #102c59;
		color: white;
	}

	.footer-social-cta:focus-visible {
		outline: 2px solid white;
		outline-offset: 2px;
	}

	.footer-brand-wrapper {
		height: calc(var(--footer-brand-size) * var(--footer-brand-visible-ratio));
		line-height: 0;
	}

	.footer-brand {
		display: block;
		width: 100%;
		font-family: var(--font-heading);
		font-size: var(--footer-brand-size);
		white-space: nowrap;
		font-weight: 800;
		letter-spacing: 0.01em;
		line-height: 0.85;
		color: white;
		user-select: none;
		text-align: center;
	}

	/* ── Below the card ── */

	.footer-bottom-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		padding-top: 1.25rem;
	}

	.footer-copyright,
	.footer-made-with {
		font-family: var(--font-mono);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgb(var(--text-rgb) / 0.45);
	}

	.footer-made-with-link {
		color: rgb(var(--text-rgb) / 0.6);
		transition: color 160ms ease;
		font-weight: 600;
	}

	.footer-made-with-link:hover {
		color: rgb(var(--accent-rgb));
	}

	/* ── Dark mode ── */

	:root.dark .footer-shell::before {
		--footer-bg-alpha: 0.72;
		--footer-border-alpha: 0.36;
		box-shadow:
			0 13px 34px -20px rgb(0 0 0 / 0.78),
			0 0 0 1px rgb(255 255 255 / 0.1) inset,
			0 1px 0 rgb(255 255 255 / 0.2) inset,
			0 -1px 0 rgb(0 0 0 / 0.28) inset;
		backdrop-filter: blur(16px) saturate(var(--footer-glass-saturation)) contrast(1.1)
			brightness(0.9);
		-webkit-backdrop-filter: blur(16px) saturate(var(--footer-glass-saturation)) contrast(1.1)
			brightness(0.9);
	}

	:root.dark .footer-social-cta {
		border-color: rgb(255 255 255 / 0.3);
		background-color: rgb(6 24 55 / 0.24);
		color: rgb(255 246 199 / 0.96);
	}

	:root.dark .footer-social-cta:hover {
		border-color: rgb(255 233 143 / 0.9);
		background-color: #ffd866;
		color: #173f7a;
	}

	:root.dark .footer-social-cta:active {
		border-color: #ffe998;
		background-color: #f4c84f;
		color: #102c59;
	}

	:root.dark .footer-status-badge {
		border-color: rgb(255 255 255 / 0.2);
		background-color: rgb(255 255 255 / 0.06);
		color: rgb(255 246 199 / 0.95);
	}

	:root.dark .footer-copyright,
	:root.dark .footer-made-with {
		color: rgb(var(--text-rgb) / 0.35);
	}

	:root.dark .footer-made-with-link {
		color: rgb(var(--text-rgb) / 0.5);
	}

	:root.dark .footer-made-with-link:hover {
		color: rgb(var(--accent-rgb) / 0.9);
	}

	/* ── Responsive ── */

	@media (min-width: 640px) {
		.footer-card-body {
			padding: 2.5rem 2rem;
		}

		.footer-social-cta {
			padding: 0.625rem;
		}
	}

	@media (min-width: 1024px) {
		.footer-card-body {
			padding: 3rem 2.5rem;
		}
	}

	/* ── Mobile ── */

	@media (max-width: 639px) {
		.footer-bottom-meta {
			justify-content: center;
			flex-direction: column;
			align-items: center;
			gap: 0.35rem;
		}

		.footer-copyright,
		.footer-made-with {
			text-align: center;
		}
	}

	/* ── Accessibility fallbacks ── */

	@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
		.footer-shell::before {
			--footer-bg-alpha: 0.96;
		}

		:root.dark .footer-shell::before {
			--footer-bg-alpha: 0.92;
		}
	}

	@media (prefers-reduced-transparency: reduce) {
		.footer-shell::before {
			--footer-bg-alpha: 0.96;
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}

		:root.dark .footer-shell::before {
			--footer-bg-alpha: 0.92;
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.footer-social-cta,
		.footer-made-with-link,
		.footer-shell,
		.footer-shell::before {
			transition: none;
		}
	}
</style>
