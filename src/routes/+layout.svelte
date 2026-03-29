<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { navItems, profile } from '$lib/config/site';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/stores';
	import { base, resolve } from '$app/paths';
	import {
		Menu,
		X,
		Flame,
		Github,
		Linkedin,
		Mail,
		Instagram,
		Search,
		Moon,
		Sun,
		ChevronDown,
		MessageCircle,
		ArrowUpRight
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';
	type UniversalSearchResult = {
		title: string;
		href: string;
		type: string;
		snippet: string;
	};

	const themeStorageKey = 'anwar.dev-theme';

	let mobileOpen = false;
	let desktopMoreOpen = false;
	let theme: ThemeMode = 'light';
	let searchOpen = false;
	let searchQuery = '';
	let searchResults: UniversalSearchResult[] = [];
	let searchLoading = false;
	let searchError = '';
	let searchInputEl: HTMLInputElement | null = null;
	let searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;
	let searchAbortController: AbortController | null = null;
	const searchResultCache = new Map<string, UniversalSearchResult[]>();

	const iconActionButtonClass =
		'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-black/70 transition hover:border-black/22 hover:bg-black/[0.04] hover:text-black';
	const normalizePath = (path: string) => {
		const pathOnly = path.split(/[?#]/)[0] || '/';
		if (pathOnly === '/') return '/';
		return pathOnly.replace(/\/+$/, '');
	};
	const withBase = (href: string) => {
		if (!href.startsWith('/')) return href;
		return `${base}${href}`;
	};
	const matchesActivePath = (currentPath: string, href: string) => {
		const targetPath = normalizePath(withBase(href));
		if (targetPath === '/') return currentPath === '/';
		return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
	};
	let currentPath = '/';
	let homeMenuActive = false;
	let activeHrefSet = new Set<string>();
	const primaryNavOrder = [
		'/resume',
		'/projects',
		'/blog',
		'/assistant',
		'/contact'
	] as const;
	const navItemByHref = new Map(navItems.map((item) => [item.href, item]));
	const primaryNavbarItems = primaryNavOrder
		.map((href) => navItemByHref.get(href))
		.filter((item): item is (typeof navItems)[number] => Boolean(item));
	const mobilePrimaryNavbarItems = primaryNavbarItems.filter((item) => item.href !== profile.assistant);
	const primaryNavbarHrefSet = new Set(primaryNavbarItems.map((item) => item.href));
	const moreNavbarItems = navItems.filter((item) => !primaryNavbarHrefSet.has(item.href));
	$: currentPath = normalizePath($page.url.pathname);
	$: homeMenuActive = matchesActivePath(currentPath, '/');
	$: {
		activeHrefSet = new Set(
			navItems
				.filter((item) => matchesActivePath(currentPath, item.href))
				.map((item) => item.href)
		);
	}
	$: moreMenuActive = moreNavbarItems.some((item) => activeHrefSet.has(item.href));

	const focusSearchInput = () => {
		requestAnimationFrame(() => {
			searchInputEl?.focus();
		});
	};

	const clearSearchDebounce = () => {
		if (searchDebounceTimer) {
			clearTimeout(searchDebounceTimer);
			searchDebounceTimer = null;
		}
	};

	const abortSearchRequest = () => {
		searchAbortController?.abort();
		searchAbortController = null;
	};

	const fetchUniversalSearch = async (
		query: string,
		options: { showLoading?: boolean } = {}
	) => {
		const { showLoading = true } = options;
		const normalizedQuery = query.trim();

		abortSearchRequest();

		const cachedResults = searchResultCache.get(normalizedQuery);
		if (cachedResults) {
			searchError = '';
			searchLoading = false;
			searchResults = cachedResults;
			return;
		}

		const controller = new AbortController();
		searchAbortController = controller;
		if (showLoading) {
			searchLoading = true;
		}
		searchError = '';

		try {
			const response = await fetch(`/api/search?limit=12&q=${encodeURIComponent(normalizedQuery)}`, {
				signal: controller.signal
			});
			if (!response.ok) {
				throw new Error('Search request failed');
			}

			const payload = (await response.json()) as { results?: UniversalSearchResult[] };
			if (controller.signal.aborted) {
				return;
			}

			searchResults = Array.isArray(payload.results) ? payload.results : [];
			searchResultCache.set(normalizedQuery, searchResults);
		} catch (error) {
			if (controller.signal.aborted) {
				return;
			}
			console.error('Universal search error:', error);
			searchError = 'Unable to load search results.';
			searchResults = [];
		} finally {
			if (!controller.signal.aborted && showLoading) {
				searchLoading = false;
			}
		}
	};

	const scheduleSearch = () => {
		clearSearchDebounce();
		searchDebounceTimer = setTimeout(() => {
			void fetchUniversalSearch(searchQuery);
		}, 160);
	};

	const openSearchPanel = () => {
		mobileOpen = false;
		desktopMoreOpen = false;
		searchQuery = $page.url.searchParams.get('q') ?? '';
		searchOpen = true;
		searchError = '';

		const cachedResults = searchResultCache.get(searchQuery.trim());
		if (cachedResults) {
			searchLoading = false;
			searchResults = cachedResults;
		} else {
			void fetchUniversalSearch(searchQuery);
		}

		focusSearchInput();
	};

	const closeSearchPanel = () => {
		searchOpen = false;
		clearSearchDebounce();
		abortSearchRequest();
	};

	const handleResultClick = async (href: string) => {
		closeSearchPanel();
		await goto(href);
	};

	const handleSearchInput = () => {
		scheduleSearch();
	};

	const handleSearchSubmit = async (event: SubmitEvent) => {
		event.preventDefault();
		const firstResult = searchResults[0];
		if (firstResult) {
			await handleResultClick(firstResult.href);
		}
	};

	const handleWindowKeydown = (event: KeyboardEvent) => {
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			if (searchOpen) {
				closeSearchPanel();
			} else {
				openSearchPanel();
			}
			return;
		}

		if (event.key === 'Escape') {
			if (searchOpen) {
				closeSearchPanel();
				return;
			}
			if (desktopMoreOpen) {
				desktopMoreOpen = false;
				return;
			}
			if (mobileOpen) {
				mobileOpen = false;
			}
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
		const initialTheme = readStoredTheme() ?? (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
		applyTheme(initialTheme);
		const prefetchDefaultSearch = () => {
			void fetchUniversalSearch('', { showLoading: false });
		};

		if ('requestIdleCallback' in window) {
			window.requestIdleCallback(prefetchDefaultSearch, { timeout: 1200 });
		} else {
			setTimeout(prefetchDefaultSearch, 250);
		}

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemThemeChange = (event: MediaQueryListEvent) => {
			if (readStoredTheme()) {
				return;
			}
			applyTheme(event.matches ? 'dark' : 'light');
		};

		const handlePointerDown = (event: MouseEvent) => {
			const target = event.target as HTMLElement | null;
			if (!target) return;
			if (desktopMoreOpen && !target.closest('[data-more-menu]')) {
				desktopMoreOpen = false;
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);
		window.addEventListener('mousedown', handlePointerDown);
		return () => {
			clearSearchDebounce();
			abortSearchRequest();
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
			window.removeEventListener('mousedown', handlePointerDown);
		};
	});
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<title>anwar.dev</title>
	<meta
		name="description"
		content="Personal website of M. Kaspul Anwar, focused on AI engineering and data science."
	/>
</svelte:head>

<svelte:window on:keydown={handleWindowKeydown} />

<div class="min-h-screen bg-white text-black">
	<header class="sticky top-0 z-50 border-b border-black/10 bg-white/88 backdrop-blur-md">
		<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
			<div class="flex h-18 items-center justify-between gap-4 sm:h-20 sm:gap-6">
				<a href={resolve('/')} class="flex min-w-0 items-center gap-3">
					<div
						class="brand-mark flex h-10 w-10 items-center justify-center rounded-full border border-black/10 sm:h-11 sm:w-11"
					>
						<Flame size={18} strokeWidth={2} />
					</div>

					<div class="min-w-0">
						<div
							class="type-brand truncate"
						>
							Anwar
						</div>
					</div>
				</a>

				<div class="hidden items-center gap-4 lg:flex">
					<nav class="flex items-center gap-6 xl:gap-8">
						{#each primaryNavbarItems as item (item.href)}
							<a
								href={resolve(item.href)}
								class={`nav-font border-b py-1 text-[15px] font-medium transition ${
									activeHrefSet.has(item.href)
										? 'border-black text-black nav-link-active'
										: 'border-transparent text-black/55 hover:border-black/20 hover:text-black'
								}`}
							>
								{item.label}
							</a>
						{/each}

						{#if moreNavbarItems.length > 0}
							<div class="relative" data-more-menu>
								<button
									type="button"
									class={`nav-font inline-flex items-center gap-1.5 border-b py-1 text-[15px] font-medium transition ${
										moreMenuActive || desktopMoreOpen
											? 'border-black text-black nav-link-active'
											: 'border-transparent text-black/55 hover:border-black/20 hover:text-black'
									}`}
									aria-haspopup="menu"
									aria-expanded={desktopMoreOpen}
									on:click={() => (desktopMoreOpen = !desktopMoreOpen)}
								>
									More
									<ChevronDown
										size={14}
										strokeWidth={2}
										class={`transition ${desktopMoreOpen ? 'rotate-180' : ''}`}
									/>
								</button>

								{#if desktopMoreOpen}
									<div
										class="absolute top-[calc(100%+10px)] right-0 min-w-[190px] rounded-xl border border-black/12 bg-white p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.12)]"
										role="menu"
									>
										{#each moreNavbarItems as item (item.href)}
											<a
												href={resolve(item.href)}
												role="menuitem"
												class={`block rounded-lg px-3 py-2 text-[14px] font-medium transition ${
													activeHrefSet.has(item.href)
														? 'bg-black/[0.04] text-black'
														: 'text-black/72 hover:bg-black/[0.03] hover:text-black'
												}`}
												on:click={() => (desktopMoreOpen = false)}
											>
												{item.label}
											</a>
										{/each}
									</div>
								{/if}
							</div>
						{/if}
					</nav>

					<div class="flex items-center gap-2">
						<button
							type="button"
							aria-label="Search"
							title="Search (Ctrl/Cmd+K)"
							class={iconActionButtonClass}
							on:click={openSearchPanel}
						>
							<Search size={17} strokeWidth={2} />
						</button>

						<button
							type="button"
							aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
							aria-pressed={theme === 'dark'}
							title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
							class={iconActionButtonClass}
							on:click={toggleTheme}
						>
							{#if theme === 'dark'}
								<Sun size={17} strokeWidth={2} />
							{:else}
								<Moon size={17} strokeWidth={2} />
							{/if}
						</button>
					</div>
				</div>

				<div class="flex items-center gap-2 lg:hidden">
					<button type="button" aria-label="Search" class={iconActionButtonClass} on:click={openSearchPanel}>
						<Search size={17} strokeWidth={2} />
					</button>

					<button
						type="button"
						aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						aria-pressed={theme === 'dark'}
						title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
						class={iconActionButtonClass}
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
						class={iconActionButtonClass}
						aria-label="Open menu"
						on:click={() => {
							desktopMoreOpen = false;
							mobileOpen = true;
						}}
					>
						<Menu size={18} strokeWidth={2} />
					</button>
				</div>
			</div>
		</div>
	</header>

	{#if mobileOpen}
		<div class="fixed inset-0 z-[60] lg:hidden">
			<button
				type="button"
				class="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
				aria-label="Close menu overlay"
				on:click={() => (mobileOpen = false)}
			></button>

			<aside
				class="absolute top-3 right-3 bottom-3 flex w-[72%] max-w-[360px] min-w-[260px] flex-col rounded-[2rem] border border-black/8 bg-white px-6 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
			>
				<div class="flex items-center justify-between">
					<h2 class="text-[1.38rem] font-semibold tracking-[-0.03em] text-black/92">Menu</h2>

					<button
						type="button"
						class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition hover:border-black/20 hover:bg-black/[0.03]"
						aria-label="Close menu"
						on:click={() => (mobileOpen = false)}
					>
						<X size={20} strokeWidth={2} />
					</button>
				</div>

				<div class="mt-5 border-t border-black/8"></div>

				<nav class="mt-5 flex flex-col gap-1">
					<a
						href={resolve('/')}
						class={`py-3 text-[1.38rem] font-semibold tracking-[-0.03em] transition ${
							homeMenuActive ? 'text-black' : 'text-black/78'
						}`}
						on:click={() => (mobileOpen = false)}
					>
						Home
					</a>

					{#each mobilePrimaryNavbarItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`py-3 text-[1.38rem] font-semibold tracking-[-0.03em] transition ${
								activeHrefSet.has(item.href) ? 'text-black' : 'text-black/78'
							}`}
							on:click={() => (mobileOpen = false)}
						>
							{item.label}
						</a>
					{/each}

					{#if moreNavbarItems.length > 0}
						<div class="mt-3 rounded-2xl border border-black/10 bg-black/[0.015] p-3.5">
							<div class="flex items-center justify-between">
								<p class="text-[11px] font-semibold tracking-[0.12em] text-black/45 uppercase">More</p>
								<span class="text-[10px] font-semibold tracking-[0.12em] text-black/40 uppercase">
									Extra
								</span>
							</div>
							<div class="mt-2 flex flex-col gap-1">
								{#each moreNavbarItems as item (item.href)}
									<a
										href={resolve(item.href)}
										class={`rounded-xl px-2.5 py-2.5 text-[1.02rem] font-semibold tracking-[-0.02em] transition ${
											activeHrefSet.has(item.href)
												? 'bg-black/[0.05] text-black'
												: 'text-black/72 hover:bg-black/[0.03] hover:text-black'
										}`}
										on:click={() => (mobileOpen = false)}
									>
										{item.label}
									</a>
								{/each}
							</div>
						</div>
					{/if}
				</nav>

				<div class="mt-auto pt-6">
					<a
						href={resolve(profile.assistant)}
						class="primary-cta flex items-center justify-between rounded-[1.25rem] border border-black/10 bg-black/[0.02] px-4 py-3.5 text-[1rem] font-semibold tracking-[-0.02em] text-black transition hover:border-black/20 hover:bg-black/[0.035]"
						on:click={() => (mobileOpen = false)}
					>
						<span class="flex items-center gap-3">
							<MessageCircle size={18} strokeWidth={2} />
							Ask My Assistant
						</span>
						<ArrowUpRight size={16} strokeWidth={2} />
					</a>
				</div>
			</aside>
		</div>
	{/if}

	{#if searchOpen}
		<div class="fixed inset-0 z-[70] px-4 pt-16 sm:px-6 sm:pt-24" role="dialog" aria-modal="true">
			<button
				type="button"
				class="absolute inset-0 bg-black/22 backdrop-blur-[3px]"
				aria-label="Close search"
				on:click={closeSearchPanel}
			></button>

			<div
				class="relative mx-auto flex h-[58dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.5rem] border border-black/12 bg-white p-3 shadow-[0_26px_80px_rgba(0,0,0,0.18)] sm:h-[64vh] sm:p-4 lg:h-[60vh]"
			>
				<form on:submit={handleSearchSubmit}>
					<div class="flex h-12 items-center gap-3 rounded-[0.9rem] border border-black/12 bg-black/[0.015] px-3.5">
						<Search size={16} strokeWidth={2} class="text-black/50" />
						<input
							bind:this={searchInputEl}
							bind:value={searchQuery}
							type="text"
							placeholder="Search resume, projects, blog, publications"
							class="h-full min-w-0 flex-1 border-0 bg-transparent text-[15px] text-black outline-none placeholder:text-black/38"
							on:input={handleSearchInput}
						/>
						<kbd
							class="hidden rounded-md border border-black/12 px-2 py-1 text-[11px] font-semibold tracking-[0.06em] text-black/45 uppercase sm:inline-flex"
						>
							Enter
						</kbd>
					</div>
				</form>

				<div class="mt-3 flex items-center justify-between border-t border-black/10 pt-3">
					<p class="text-[12px] text-black/50">Universal search</p>
					<kbd
						class="inline-flex rounded-md border border-black/12 px-2 py-1 text-[11px] font-semibold tracking-[0.06em] text-black/45 uppercase"
					>
						Esc
					</kbd>
				</div>

				<div class="mt-2 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[0.95rem] border border-black/10">
					{#if searchLoading}
						<p class="px-4 py-3 text-[13px] text-black/55">Searching...</p>
					{:else if searchError}
						<p class="px-4 py-3 text-[13px] text-black/55">{searchError}</p>
					{:else if searchResults.length === 0}
						<p class="px-4 py-3 text-[13px] text-black/55">No matches found.</p>
					{:else}
						{#each searchResults as result}
							<a
								href={result.href}
								class="group block border-b border-black/8 px-4 py-3 last:border-b-0 transition hover:bg-black/[0.02]"
								on:click|preventDefault={() => handleResultClick(result.href)}
							>
								<div class="flex items-start justify-between gap-3">
									<div class="min-w-0">
										<p class="truncate text-[14px] font-semibold text-black/88">{result.title}</p>
										<p class="mt-1 text-[12px] leading-5 text-black/56">{result.snippet}</p>
									</div>
									<span
										class="shrink-0 rounded-md border border-black/12 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-black/48 uppercase"
									>
										{result.type}
									</span>
								</div>
							</a>
						{/each}
					{/if}
				</div>
			</div>
		</div>
	{/if}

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
				<p>Built, designed, and refined over a cup of coffee.</p>
			</div>
		</div>
	</footer>
</div>

