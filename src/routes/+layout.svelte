<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { navItems, profile } from '$lib/config/site';
	import favicon from '$lib/assets/favicon.svg';
	import interRegularFont from '@fontsource/inter/files/inter-latin-400-normal.woff2?url';
	import interBoldFont from '@fontsource/inter/files/inter-latin-700-normal.woff2?url';
	import manropeMediumFont from '@fontsource/manrope/files/manrope-latin-500-normal.woff2?url';
	import manropeExtraBoldFont from '@fontsource/manrope/files/manrope-latin-800-normal.woff2?url';
	import { page } from '$app/stores';
	import { base, resolve } from '$app/paths';
	import {
		Menu,
		X,
		Github,
		Linkedin,
		Mail,
		Instagram,
		Search,
		Moon,
		Sun,
		ChevronDown,
		MessageCircle,
		ArrowUpRight,
		Heart
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';
	type UniversalSearchResult = {
		title: string;
		href: string;
		type: string;
		snippet: string;
	};
	type MenuNavItem = {
		label: string;
		href?: string;
	};

	const themeStorageKey = 'anwar.dev-theme';
	const universalSearchHighlightParam = 'hl';

	let mobileOpen = false;
	let mobileMoreOpen = false;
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
	let universalSearchHighlightFrame: number | null = null;
	let universalSearchSelectionActive = false;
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
	let homeMenuActive = false;
	let activeHrefSet = new Set<string>();
	const primaryNavOrder = ['/resume', '/projects', '/blog', '/assistant', '/contact'] as const;
	const navItemByHref = new Map(navItems.map((item) => [item.href, item]));
	const primaryNavbarItems = primaryNavOrder
		.map((href) => navItemByHref.get(href))
		.filter((item): item is (typeof navItems)[number] => Boolean(item));
	const mobilePrimaryNavbarItems = primaryNavbarItems.filter(
		(item) => item.href !== profile.assistant
	);
	const primaryNavbarHrefSet = new Set(primaryNavbarItems.map((item) => item.href));
	const moreNavbarItems: MenuNavItem[] = navItems
		.filter((item) => !primaryNavbarHrefSet.has(item.href))
		.map((item) => ({ label: item.label, href: item.href }));
	const extraMoreNavbarItems: MenuNavItem[] = [{ label: 'Certifications' }];
	const moreNavbarItemsWithExtras: MenuNavItem[] = [
		...moreNavbarItems,
		...extraMoreNavbarItems.filter(
			(extraItem) =>
				!moreNavbarItems.some((item) => item.label.toLowerCase() === extraItem.label.toLowerCase())
		)
	];
	const isNavItemActive = (href: string | undefined, path: string, hash: string) =>
		typeof href === 'string' && matchesActivePath(path, hash, href);
	$: currentPath = normalizePath($page.url.pathname);
	$: currentHash = $page.url.hash;
	$: homeMenuActive = isNavItemActive('/', currentPath, currentHash);
	$: {
		activeHrefSet = new Set(
			navItems
				.filter((item) => isNavItemActive(item.href, currentPath, currentHash))
				.map((item) => item.href)
		);
	}
	$: moreMenuActive = moreNavbarItemsWithExtras.some((item) =>
		isNavItemActive(item.href, currentPath, currentHash)
	);

	const focusSearchInput = () => {
		requestAnimationFrame(() => {
			searchInputEl?.focus();
		});
	};

	const normalizeSearchPhrase = (value: string) => value.replace(/\s+/g, ' ').trim();
	const clearUniversalSearchSelection = () => {
		if (typeof window === 'undefined') return;
		window.getSelection()?.removeAllRanges();
		universalSearchSelectionActive = false;
	};
	const clearUniversalSearchHighlightParamFromUrl = () => {
		if (typeof window === 'undefined') return;
		const nextUrl = new URL(window.location.href);
		if (!nextUrl.searchParams.has(universalSearchHighlightParam)) return;
		nextUrl.searchParams.delete(universalSearchHighlightParam);
		const nextSearch = nextUrl.searchParams.toString();
		const nextHref = `${nextUrl.pathname}${nextSearch ? `?${nextSearch}` : ''}${nextUrl.hash}`;
		window.history.replaceState(window.history.state, '', nextHref);
	};
	const clearUniversalSearchHighlightState = () => {
		clearUniversalSearchSelection();
		clearUniversalSearchHighlightParamFromUrl();
	};
	const buildHighlightTerms = (query: string) => {
		const normalizedQuery = normalizeSearchPhrase(query);
		if (!normalizedQuery) return [];
		const terms = new Set<string>([normalizedQuery]);
		for (const rawTerm of normalizedQuery.split(' ')) {
			const term = rawTerm.trim();
			if (term.length >= 2) {
				terms.add(term);
			}
		}
		return Array.from(terms).sort((a, b) => b.length - a.length);
	};
	const findFirstSelectionRange = (root: HTMLElement, terms: string[]) => {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
			acceptNode(textNode) {
				const parent = textNode.parentElement;
				if (!parent) return NodeFilter.FILTER_REJECT;
				if (!textNode.textContent?.trim()) return NodeFilter.FILTER_REJECT;
				if (
					parent.closest(
						'script, style, noscript, textarea, input, select, option, pre, code, kbd, samp'
					)
				) {
					return NodeFilter.FILTER_REJECT;
				}
				return NodeFilter.FILTER_ACCEPT;
			}
		});
		let nextNode = walker.nextNode();
		while (nextNode) {
			const textNode = nextNode as Text;
			const textValue = textNode.nodeValue ?? '';
			const normalizedText = textValue.toLocaleLowerCase();
			for (const term of terms) {
				const normalizedTerm = term.toLocaleLowerCase();
				const startIndex = normalizedText.indexOf(normalizedTerm);
				if (startIndex === -1) continue;
				const range = document.createRange();
				range.setStart(textNode, startIndex);
				range.setEnd(textNode, startIndex + term.length);
				return range;
			}
			nextNode = walker.nextNode();
		}
		return null;
	};
	const applyUniversalSearchHighlight = (query: string) => {
		clearUniversalSearchSelection();
		if (typeof window === 'undefined') return;
		const terms = buildHighlightTerms(query);
		if (terms.length === 0) return;
		const mainEl = document.querySelector('main');
		if (!mainEl) return;
		const matchRange = findFirstSelectionRange(mainEl, terms);
		if (!matchRange) return;
		const selection = window.getSelection();
		if (!selection) return;
		selection.removeAllRanges();
		selection.addRange(matchRange);
		universalSearchSelectionActive = true;
		const targetElement =
			matchRange.startContainer instanceof Text
				? matchRange.startContainer.parentElement
				: (matchRange.startContainer as HTMLElement | null);
		targetElement?.scrollIntoView({
			block: 'center',
			inline: 'nearest',
			behavior: 'smooth'
		});
	};
	const queueUniversalSearchHighlight = (query: string) => {
		if (typeof window === 'undefined') return;
		if (universalSearchHighlightFrame !== null) {
			window.cancelAnimationFrame(universalSearchHighlightFrame);
		}
		universalSearchHighlightFrame = window.requestAnimationFrame(() => {
			universalSearchHighlightFrame = null;
			applyUniversalSearchHighlight(query);
		});
	};
	const cancelQueuedUniversalSearchHighlight = () => {
		if (typeof window === 'undefined') return;
		if (universalSearchHighlightFrame === null) return;
		window.cancelAnimationFrame(universalSearchHighlightFrame);
		universalSearchHighlightFrame = null;
	};
	const createUniversalSearchNavigationTarget = (href: string, query: string) => {
		if (typeof window === 'undefined') return href;
		const targetUrl = new URL(href, window.location.origin);
		const normalizedQuery = normalizeSearchPhrase(query);
		if (normalizedQuery) {
			targetUrl.searchParams.set(universalSearchHighlightParam, normalizedQuery);
		} else {
			targetUrl.searchParams.delete(universalSearchHighlightParam);
		}
		return `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
	};

	const shouldAutoFocusSearchInput = () => {
		if (typeof window === 'undefined') return false;
		const isSmallViewport = window.matchMedia('(max-width: 767px)').matches;
		const isTouchPointer = window.matchMedia('(pointer: coarse)').matches;
		return !(isSmallViewport && isTouchPointer);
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

	const fetchUniversalSearch = async (query: string, options: { showLoading?: boolean } = {}) => {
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
			const response = await fetch(
				`/api/search?limit=12&q=${encodeURIComponent(normalizedQuery)}`,
				{
					signal: controller.signal
				}
			);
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

		if (shouldAutoFocusSearchInput()) {
			focusSearchInput();
		}
	};

	const closeSearchPanel = () => {
		searchOpen = false;
		clearSearchDebounce();
		abortSearchRequest();
	};

	const handleResultClick = async (href: string) => {
		closeSearchPanel();
		const destination = createUniversalSearchNavigationTarget(href, searchQuery);
		await goto(destination);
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
		const initialTheme =
			readStoredTheme() ?? (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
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

		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target as HTMLElement | null;
			if (!target) return;
			if (desktopMoreOpen && !target.closest('[data-more-menu]')) {
				desktopMoreOpen = false;
			}
			if (universalSearchSelectionActive) {
				clearUniversalSearchHighlightState();
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);
		window.addEventListener('pointerdown', handlePointerDown);
		queueUniversalSearchHighlight(
			new URL(window.location.href).searchParams.get(universalSearchHighlightParam) ?? ''
		);
		return () => {
			clearSearchDebounce();
			abortSearchRequest();
			cancelQueuedUniversalSearchHighlight();
			clearUniversalSearchSelection();
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
			window.removeEventListener('pointerdown', handlePointerDown);
		};
	});

	$: if (typeof window !== 'undefined') {
		queueUniversalSearchHighlight($page.url.searchParams.get(universalSearchHighlightParam) ?? '');
	}
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="preload" href={interRegularFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={interBoldFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link
		rel="preload"
		href={manropeMediumFont}
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
	<link
		rel="preload"
		href={manropeExtraBoldFont}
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
	<header class="sticky top-0 z-50 border-b border-black/10 bg-white/88 backdrop-blur-md">
		<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
			<div class="flex h-18 items-center justify-between gap-4 sm:h-20 sm:gap-6">
				<a href={resolve('/')} class="flex min-w-0 items-center">
					<img src="/logos/logo.png" alt="Anwar" class="h-10 w-auto object-contain sm:h-11" />
				</a>

				<div class="hidden h-full items-center gap-4 lg:flex">
					<nav class="flex h-full items-center gap-6 xl:gap-8">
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

						{#if moreNavbarItemsWithExtras.length > 0}
							<div
								class="relative flex h-full items-center"
								role="presentation"
								data-more-menu
								on:mouseenter={() => (desktopMoreOpen = true)}
								on:mouseleave={() => (desktopMoreOpen = false)}
							>
								<button
									type="button"
									class={`desktop-more-toggle nav-font inline-flex items-center gap-1.5 border-b py-1 text-[15px] font-medium transition ${
										moreMenuActive || desktopMoreOpen
											? 'nav-link-active border-black text-black'
											: 'nav-link-hover-accent border-transparent text-black'
									}`}
									aria-haspopup="menu"
									aria-expanded={desktopMoreOpen}
									on:click={() => (desktopMoreOpen = true)}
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
										class="absolute top-full right-0 z-30 w-[236px] rounded-t-none rounded-b-lg border border-black/12 bg-white p-2"
										role="menu"
									>
										<div class="flex flex-col gap-1">
											{#each moreNavbarItemsWithExtras as item (`${item.label}-${item.href ?? 'none'}`)}
												{#if item.href}
													<a
														href={withBase(item.href)}
														role="menuitem"
														class={`nav-font block px-2 py-2 text-[15px] font-medium transition ${
															isNavItemActive(item.href, currentPath, currentHash)
																? 'nav-link-active-text'
																: 'nav-link-hover-accent-text text-black'
														}`}
														on:click={() => (desktopMoreOpen = false)}
													>
														{item.label}
													</a>
												{:else}
													<span
														role="menuitem"
														aria-disabled="true"
														class="nav-font block cursor-default px-2 py-2 text-[15px] font-medium text-black"
													>
														{item.label}
													</span>
												{/if}
											{/each}
										</div>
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
					<button
						type="button"
						aria-label="Search"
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

					<button
						type="button"
						class={iconActionButtonClass}
						aria-label="Open menu"
						on:click={() => {
							desktopMoreOpen = false;
							mobileMoreOpen = false;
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
				on:click={() => {
					mobileMoreOpen = false;
					mobileOpen = false;
				}}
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
						on:click={() => {
							mobileMoreOpen = false;
							mobileOpen = false;
						}}
					>
						<X size={20} strokeWidth={2} />
					</button>
				</div>

				<div class="mt-5 border-t border-black/8"></div>

				<div class="mobile-menu-scroll mt-5 min-h-0 flex-1 overflow-y-auto pr-1">
					<nav class="flex flex-col gap-1">
						<a
							href={resolve('/')}
							class={`py-3 text-[1.38rem] font-semibold tracking-[-0.03em] transition ${
								homeMenuActive ? 'nav-link-active-text' : 'text-black'
							}`}
							on:click={() => {
								mobileMoreOpen = false;
								mobileOpen = false;
							}}
						>
							Home
						</a>

						{#each mobilePrimaryNavbarItems as item (item.href)}
							<a
								href={resolve(item.href)}
								class={`py-3 text-[1.38rem] font-semibold tracking-[-0.03em] transition ${
									activeHrefSet.has(item.href) ? 'nav-link-active-text' : 'text-black'
								}`}
								on:click={() => {
									mobileMoreOpen = false;
									mobileOpen = false;
								}}
							>
								{item.label}
							</a>
						{/each}

						{#if moreNavbarItemsWithExtras.length > 0}
							<div class="mt-1">
								<button
									type="button"
									class={`mobile-more-toggle flex w-full items-center justify-between py-3 text-left transition ${
										moreMenuActive ? 'nav-link-active-text' : 'text-black'
									}`}
									aria-expanded={mobileMoreOpen}
									on:click={() => (mobileMoreOpen = !mobileMoreOpen)}
								>
									<span class="mobile-top-menu-label">More</span>
									<ChevronDown
										size={16}
										strokeWidth={2}
										class={`transition ${mobileMoreOpen ? 'rotate-180' : ''}`}
									/>
								</button>

								{#if mobileMoreOpen}
									<div class="mt-0.5 flex flex-col border-l border-black/8 pl-3">
										{#each moreNavbarItemsWithExtras as item (`${item.label}-${item.href ?? 'none'}`)}
											{#if item.href}
												<a
													href={withBase(item.href)}
													class={`py-2.5 text-[1.12rem] font-medium tracking-[-0.02em] transition ${
														isNavItemActive(item.href, currentPath, currentHash)
															? 'nav-link-active-text'
															: 'text-black'
													}`}
													on:click={() => {
														mobileMoreOpen = false;
														mobileOpen = false;
													}}
												>
													{item.label}
												</a>
											{:else}
												<span
													aria-disabled="true"
													class="py-2.5 text-[1.12rem] font-medium tracking-[-0.02em] text-black"
												>
													{item.label}
												</span>
											{/if}
										{/each}
									</div>
								{/if}
							</div>
						{/if}
					</nav>
				</div>

				<div class="pt-6">
					<a
						href={resolve(profile.assistant)}
						class="primary-cta flex items-center justify-between rounded-[1.25rem] border border-black/10 bg-black/[0.02] px-4 py-3.5 text-[1rem] font-semibold tracking-[-0.02em] text-black transition hover:border-black/20 hover:bg-black/[0.035]"
						on:click={() => {
							mobileMoreOpen = false;
							mobileOpen = false;
						}}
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
				class="search-panel relative mx-auto flex h-[58dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.5rem] border border-black/12 bg-white p-3 shadow-[0_26px_80px_rgba(0,0,0,0.18)] sm:h-[64vh] sm:p-4 lg:h-[60vh]"
			>
				<form on:submit={handleSearchSubmit}>
					<div class="flex items-center gap-2.5">
						<div
							class="search-input-shell flex h-12 min-w-0 flex-1 items-center gap-3 rounded-[0.9rem] border border-black/12 bg-black/[0.015] px-3.5"
						>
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
								class="search-hotkey-kbd hidden rounded-md border border-black/12 px-2 py-1 text-[11px] font-semibold tracking-[0.06em] text-black/45 uppercase sm:inline-flex"
							>
								Enter
							</kbd>
						</div>
						<button
							type="button"
							class="search-close-btn inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[0.9rem] border border-black/12 bg-black/[0.015] text-black/58 transition hover:border-black/20 hover:bg-black/[0.04] hover:text-black"
							aria-label="Close search"
							on:click={closeSearchPanel}
						>
							<X size={16} strokeWidth={2.2} />
						</button>
					</div>
				</form>

				<div class="mt-3 flex items-center justify-between border-t border-black/10 pt-3">
					<p class="text-[12px] text-black/50">Universal search</p>
					<kbd
						class="search-hotkey-kbd inline-flex rounded-md border border-black/12 px-2 py-1 text-[11px] font-semibold tracking-[0.06em] text-black/45 uppercase"
					>
						Esc
					</kbd>
				</div>

				<div
					class="search-results-shell mt-2 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[0.95rem] border border-black/10"
				>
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
								class="search-result-item group block border-b border-black/8 px-4 py-3 transition last:border-b-0 hover:bg-black/[0.02]"
								on:click|preventDefault={() => handleResultClick(result.href)}
							>
								<div class="flex items-start justify-between gap-3">
									<div class="min-w-0">
										<p class="truncate text-[14px] font-semibold text-black/88">{result.title}</p>
										<p class="mt-1 text-[12px] leading-5 text-black/56">{result.snippet}</p>
									</div>
									<span
										class="search-result-type shrink-0 rounded-md border border-black/12 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-black/48 uppercase"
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
					<span class="font-medium text-black/60">SvelteKit.</span>
				</p>
			</div>
		</div>
	</footer>
</div>

<style>
	.desktop-more-toggle {
		font: inherit;
	}

	.mobile-more-toggle {
		font-family: inherit;
	}

	.mobile-top-menu-label {
		font-size: 1.38rem;
		font-weight: 600;
		letter-spacing: -0.03em;
		line-height: 1.2;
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

	.search-panel {
		border-color: rgb(var(--accent-rgb) / 0.24) !important;
		box-shadow:
			0 26px 80px rgba(0, 0, 0, 0.18),
			0 0 0 1px rgb(var(--accent-rgb) / 0.1);
	}

	.search-input-shell {
		border-color: rgb(var(--accent-rgb) / 0.24) !important;
		transition:
			border-color 160ms ease,
			box-shadow 160ms ease;
	}

	.search-input-shell:focus-within {
		border-color: rgb(var(--accent-rgb) / 0.55) !important;
	}

	.search-close-btn {
		border-color: rgb(var(--accent-rgb) / 0.32) !important;
		color: rgb(var(--accent-rgb) / 0.88) !important;
		background-color: rgb(var(--accent-rgb) / 0.1) !important;
	}

	.search-close-btn:hover {
		border-color: rgb(var(--accent-rgb) / 0.52) !important;
		color: rgb(var(--accent-rgb)) !important;
		background-color: rgb(var(--accent-rgb) / 0.18) !important;
	}

	.search-hotkey-kbd {
		border-color: rgb(var(--accent-rgb) / 0.25) !important;
		color: rgb(var(--accent-rgb) / 0.78) !important;
		background-color: rgb(var(--accent-rgb) / 0.06);
	}

	.search-results-shell {
		border-color: rgb(var(--accent-rgb) / 0.24) !important;
	}

	.search-result-item {
		transition:
			background-color 160ms ease,
			border-color 160ms ease;
	}

	.search-result-item:hover {
		background-color: rgb(var(--accent-rgb) / 0.08) !important;
		border-color: rgb(var(--accent-rgb) / 0.22) !important;
	}

	.search-result-type {
		border-color: rgb(var(--accent-rgb) / 0.34) !important;
		color: rgb(var(--accent-rgb) / 0.86) !important;
		background-color: rgb(var(--accent-rgb) / 0.08);
	}
</style>
