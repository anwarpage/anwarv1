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
		MessageCircle,
		ArrowUpRight,
		Heart
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';
	type AosPoint = 'top' | 'center' | 'bottom';
	type UniversalSearchResult = {
		title: string;
		href: string;
		type: string;
		snippet: string;
	};
	const themeStorageKey = 'anwar.dev-theme';
	const universalSearchHighlightParam = 'hl';

	let mobileOpen = false;
	let theme: ThemeMode = 'light';
	let searchOpen = false;
	let searchQuery = '';
	let searchResults: UniversalSearchResult[] = [];
	let searchLoading = false;
	let searchError = '';
	let searchInputEl: HTMLInputElement | null = null;
	let navbarShellEl: HTMLDivElement | null = null;
	let searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;
	let searchAbortController: AbortController | null = null;
	let universalSearchHighlightFrame: number | null = null;
	let universalSearchSelectionActive = false;
	let aosFrame: number | null = null;
	const searchResultCache = new Map<string, UniversalSearchResult[]>();

	const iconActionButtonClass =
		'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-black/70 transition hover:border-black/22 hover:bg-black/[0.04] hover:text-black';
	const navbarAccentActionButtonClass =
		'navbar-action-button inline-flex h-10 w-10 items-center justify-center rounded-xl border transition';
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

	const getAosPointPosition = (rect: DOMRect, point: AosPoint) => {
		if (point === 'center') return rect.top + rect.height / 2;
		if (point === 'bottom') return rect.bottom;
		return rect.top;
	};
	const getViewportPointPosition = (point: AosPoint) => {
		if (point === 'center') return window.innerHeight / 2;
		if (point === 'top') return 0;
		return window.innerHeight;
	};
	const parseAosPlacement = (placement: string | null | undefined): [AosPoint, AosPoint] => {
		const [anchorPoint, viewportPoint] = (placement ?? 'top-bottom').split('-');
		const normalizePoint = (point: string | undefined): AosPoint => {
			if (point === 'center' || point === 'bottom') return point;
			return 'top';
		};
		return [normalizePoint(anchorPoint), normalizePoint(viewportPoint)];
	};
	const updateAosElements = () => {
		aosFrame = null;
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-aos]'));

		for (const element of elements) {
			element.classList.add('aos-init');
			element.style.setProperty('--aos-duration', `${element.dataset.aosDuration ?? '700'}ms`);
			element.style.setProperty('--aos-delay', `${element.dataset.aosDelay ?? '0'}ms`);

			if (prefersReducedMotion) {
				element.classList.add('aos-animate');
				continue;
			}

			const anchor =
				element.dataset.aosAnchor && document.querySelector<HTMLElement>(element.dataset.aosAnchor)
					? document.querySelector<HTMLElement>(element.dataset.aosAnchor)
					: element;
			const [anchorPoint, viewportPoint] = parseAosPlacement(element.dataset.aosAnchorPlacement);
			const anchorPosition = getAosPointPosition((anchor ?? element).getBoundingClientRect(), anchorPoint);
			const viewportPosition = getViewportPointPosition(viewportPoint);

			if (anchorPosition <= viewportPosition) {
				element.classList.add('aos-animate');
			} else if (element.dataset.aosOnce === 'false') {
				element.classList.remove('aos-animate');
			}
		}
	};
	const queueAosUpdate = () => {
		if (aosFrame !== null) return;
		aosFrame = window.requestAnimationFrame(updateAosElements);
	};
	const cancelQueuedAosUpdate = () => {
		if (aosFrame === null) return;
		window.cancelAnimationFrame(aosFrame);
		aosFrame = null;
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
			if (mobileOpen && navbarShellEl && !navbarShellEl.contains(target)) {
				mobileOpen = false;
			}
			if (universalSearchSelectionActive) {
				clearUniversalSearchHighlightState();
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);
		window.addEventListener('pointerdown', handlePointerDown);
		window.addEventListener('scroll', queueAosUpdate, { passive: true });
		window.addEventListener('resize', queueAosUpdate);
		queueUniversalSearchHighlight(
			new URL(window.location.href).searchParams.get(universalSearchHighlightParam) ?? ''
		);
		const unsubscribePage = page.subscribe(() => {
			setTimeout(queueAosUpdate, 0);
		});
		queueAosUpdate();
		return () => {
			clearSearchDebounce();
			abortSearchRequest();
			cancelQueuedUniversalSearchHighlight();
			clearUniversalSearchSelection();
			cancelQueuedAosUpdate();
			unsubscribePage();
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
			window.removeEventListener('pointerdown', handlePointerDown);
			window.removeEventListener('scroll', queueAosUpdate);
			window.removeEventListener('resize', queueAosUpdate);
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
	<header class="site-header sticky z-50">
		<div
			bind:this={navbarShellEl}
			class="navbar-shell mx-auto max-w-6xl px-6 sm:px-7 md:px-8 lg:px-9"
		>
			<div
				class="navbar-inner flex items-center justify-between gap-4 sm:gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
			>
				<a href={resolve('/')} class="flex min-w-0 items-center lg:justify-self-start">
					<img src="/logos/logo.png" alt="Anwar" class="h-10 w-auto object-contain sm:h-11" />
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
						aria-label="Search"
						title="Search (Ctrl/Cmd+K)"
						class={navbarAccentActionButtonClass}
						on:click={openSearchPanel}
					>
						<Search size={17} strokeWidth={2} />
					</button>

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
						aria-label="Search"
						class={navbarAccentActionButtonClass}
						on:click={openSearchPanel}
					>
						<Search size={17} strokeWidth={2} />
					</button>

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
						class={iconActionButtonClass}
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
					<img
						src={withBase('/logos/btc.png')}
						alt="Bitcoin"
						class="h-4 w-4"
					/>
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
		background-color: rgb(var(--accent-rgb) / 0.08);
		color: rgb(var(--accent-rgb));
	}

	.navbar-action-button:hover {
		border-color: rgb(var(--accent-rgb) / 0.48);
		background-color: rgb(var(--accent-rgb) / 0.15);
		color: rgb(var(--accent-rgb));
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

	.mobile-navbar-panel-inner::before {
		content: '';
		position: absolute;
		top: 0;
		right: 1.5rem;
		left: 1.5rem;
		height: 1px;
		background-color: rgb(var(--text-rgb) / 0.09);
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
