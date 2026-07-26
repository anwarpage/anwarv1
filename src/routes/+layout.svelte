<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { navItems, profile } from '$lib/config/site';
	import favicon from '$lib/assets/favicon.svg';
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
		Instagram,
		Moon,
		Sun,
		MessageCircle,
		ArrowUpRight,
		Heart
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';
	const themeStorageKey = 'anwar.dev-theme';

	let mobileOpen = false;
	let theme: ThemeMode = 'light';
	let navbarShellEl: HTMLDivElement | null = null;

	const navbarAccentActionButtonClass =
		'navbar-action-button inline-flex h-10 w-10 items-center justify-center rounded-xl border transition';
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
	let activeHrefSet = new Set<string>();
	const primaryNavOrder = ['/resume', '/projects', '/blog', '/assistant', '/contact'] as const;
	const navItemByHref = new Map(navItems.map((item) => [item.href, item]));
	const primaryNavbarItems = primaryNavOrder
		.map((href) => navItemByHref.get(href))
		.filter((item): item is (typeof navItems)[number] => Boolean(item));
	const mobilePrimaryNavbarItems = primaryNavbarItems.filter(
		(item) => item.href !== profile.assistant
	);
	const isNavItemActive = (href: string | undefined, path: string, hash: string) =>
		typeof href === 'string' && matchesActivePath(path, hash, href);
	$: currentPath = normalizePath($page.url.pathname);
	$: currentHash = $page.url.hash;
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
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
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
	<title>anwar.dev</title>
	<meta
		name="description"
		content="Personal website of M. Kaspul Anwar, focused on AI engineering and data science."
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
					<img src="/logos/logo.webp" alt="Anwar" class="h-10 w-auto object-contain sm:h-11" />
				</a>

				<nav class="hidden h-full items-center justify-center gap-6 lg:flex xl:gap-8">
					{#each primaryNavbarItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`nav-font border-b py-1 text-[15px] font-medium transition ${
								activeHrefSet.has(item.href)
									? 'nav-link-active border-black text-black'
									: 'nav-link-hover-accent border-transparent text-black'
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
						{#if theme === 'dark'}
							<Sun size={17} strokeWidth={2} />
						{:else}
							<Moon size={17} strokeWidth={2} />
						{/if}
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
						{#if theme === 'dark'}
							<Sun size={17} strokeWidth={2} />
						{:else}
							<Moon size={17} strokeWidth={2} />
						{/if}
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
							href={resolve(profile.assistant)}
							tabindex={mobileOpen ? 0 : -1}
							class="mobile-dropdown-cta mt-1 flex items-center justify-between rounded-[1rem] px-3.5 py-3 text-[0.92rem] font-semibold tracking-[-0.01em] transition"
							on:click={() => {
								mobileOpen = false;
							}}
						>
							<span class="flex items-center gap-2.5">
								<MessageCircle size={17} strokeWidth={2} />
								Ask My Assistant
							</span>
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</nav>
				</div>
			</div>
		</div>
	</header>

	<main>
		<slot />
	</main>

	<footer class="border-t border-black/10">
		<div class="mx-auto max-w-6xl px-7 py-10 sm:px-7 md:px-9 lg:px-10">
			<div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
				<div class="max-w-xl">
					<h2 class="text-2xl font-extrabold tracking-[-0.05em] md:text-3xl">
						Build things for mankind
					</h2>
					<p class="mt-3 text-[15px] leading-7 text-black/58">
						A small corner of the internet to see what I'm building and what I'm working on.
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-3">
					<a
						href="https://github.com/mkaspulanwar"
						target="_blank"
						rel="noreferrer"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-black/70 transition hover:border-black/20 hover:text-black"
						aria-label="GitHub"
					>
						<Github size={18} strokeWidth={2} />
					</a>

					<a
						href="https://linkedin.com/in/mkaspulanwar"
						target="_blank"
						rel="noreferrer"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-black/70 transition hover:border-black/20 hover:text-black"
						aria-label="LinkedIn"
					>
						<Linkedin size={18} strokeWidth={2} />
					</a>

					<a
						href="https://instagram.com/mkaspulanwar"
						target="_blank"
						rel="noreferrer"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-black/70 transition hover:border-black/20 hover:text-black"
						aria-label="Instagram"
					>
						<Instagram size={18} strokeWidth={2} />
					</a>

					<a
						href={`mailto:${profile.email}`}
						class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-black/70 transition hover:border-black/20 hover:text-black"
						aria-label="Email"
					>
						<Mail size={18} strokeWidth={2} />
					</a>
				</div>
			</div>

			<div
				class="mt-8 flex flex-col gap-3 border-t border-black/10 pt-6 text-sm text-black/45 md:flex-row md:items-center md:justify-between"
			>
				<p>(c) 2026 {profile.name}. All rights reserved.</p>
				<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
					<p class="inline-flex flex-wrap items-center gap-1.5">
						<span>Made with</span>
						<Heart
							size={14}
							strokeWidth={2.4}
							fill="currentColor"
							class="text-red-500"
							aria-label="love"
						/>
						<span>using</span>
						<img
							src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg"
							alt=""
							class="h-3.5 w-3.5"
						/>
						<a
							href="https://svelte.dev/"
							target="_blank"
							rel="noreferrer"
							class="font-medium text-black/60 transition hover:text-black"
						>
							SvelteKit.
						</a>
					</p>
				</div>
			</div>
		</div>
	</footer>
</div>

<style>
	.site-header {
		--navbar-radius: 24px;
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
		--navbar-bg: rgb(var(--surface-rgb) / 0.88);
		position: relative;
		isolation: isolate;
		width: calc(100% - 2rem);
		max-width: 58rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: var(--navbar-radius);
		background-color: var(--navbar-bg);
		transform: translate3d(0, 0, 0);
		overflow: visible;
		backdrop-filter: blur(8px) saturate(1.04);
		-webkit-backdrop-filter: blur(8px) saturate(1.04);
	}

	.navbar-shell::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: inherit;
		box-shadow:
			0 12px 34px -24px rgb(var(--text-rgb) / 0.32),
			0 0 0 1px rgb(var(--surface-rgb) / 0.42) inset;
		opacity: 1;
	}

	.navbar-shell img {
		height: 2.25rem;
	}

	.navbar-action-button {
		border-color: rgb(var(--accent-rgb) / 0.26);
		background-color: transparent;
		color: rgb(var(--accent-rgb));
	}

	.navbar-action-button:hover {
		border-color: rgb(var(--accent-rgb) / 0.48);
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
	}

	.navbar-menu-button {
		border-color: rgb(var(--accent-rgb));
		background-color: rgb(var(--accent-rgb));
		color: rgb(var(--surface-rgb));
	}

	.navbar-menu-button:hover {
		border-color: rgb(var(--accent-rgb) / 0.88);
		background-color: rgb(var(--accent-rgb) / 0.88);
		color: rgb(var(--surface-rgb));
	}

	:root.dark .navbar-shell {
		--navbar-bg: rgb(var(--surface-rgb) / 0.8);
	}

	:root.dark .navbar-shell::before {
		box-shadow:
			0 12px 34px -24px rgba(0, 0, 0, 0.7),
			0 0 0 1px rgb(var(--surface-rgb) / 0.38) inset;
	}

	@media (min-width: 640px) {
		.site-header {
			--navbar-content-height: 4rem;
			height: var(--navbar-bar-height);
		}

		.navbar-shell {
			width: calc(100% - 2.5rem);
			padding-inline: 1.75rem;
		}

		.navbar-shell img {
			height: 2.5rem;
		}

		.navbar-inner {
			height: var(--navbar-content-height);
		}
	}

	@media (min-width: 1024px) {
		.navbar-action-button {
			border-color: rgb(var(--accent-rgb));
			background-color: rgb(var(--accent-rgb));
			color: rgb(var(--surface-rgb));
		}

		.navbar-action-button:hover {
			border-color: rgb(var(--accent-rgb) / 0.88);
			background-color: rgb(var(--accent-rgb) / 0.88);
			color: rgb(var(--surface-rgb));
		}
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
		color: rgb(var(--text-rgb) / 0.76);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: 0;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	.mobile-dropdown-link:hover {
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
	}

	.mobile-dropdown-cta {
		border: 1px solid rgb(var(--accent-rgb) / 0.28);
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
	}

	.mobile-dropdown-cta:hover {
		border-color: rgb(var(--accent-rgb) / 0.48);
		background-color: rgb(var(--accent-rgb) / 0.16);
	}

	@media (prefers-reduced-motion: reduce) {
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
</style>
