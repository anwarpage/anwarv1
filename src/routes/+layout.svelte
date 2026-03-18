<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { navItems, profile } from '$lib/data/site';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import {
		Menu,
		X,
		Sparkles,
		Github,
		Linkedin,
		Mail,
		Instagram,
		Search,
		Moon,
		Sun,
		MessageCircle,
		ArrowUpRight
	} from '@lucide/svelte';

	type ThemeMode = 'light' | 'dark';

	const themeStorageKey = 'anwar.dev-theme';

	let mobileOpen = false;
	let theme: ThemeMode = 'light';

	const iconActionButtonClass =
		'inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-black/70 transition hover:border-black/20 hover:bg-black/[0.03] hover:text-black';
	const isActive = (href: string) => page.url.pathname === href;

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

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemThemeChange = (event: MediaQueryListEvent) => {
			if (readStoredTheme()) {
				return;
			}
			applyTheme(event.matches ? 'dark' : 'light');
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);
		return () => {
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
		};
	});
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<title>anwar.dev</title>
	<meta
		name="description"
		content="Personal website of M. Kaspul Anwar, focused on AI engineering and data science."
	/>
</svelte:head>

<div class="min-h-screen bg-white text-black">
	<header class="sticky top-0 z-50 border-b border-black/10 bg-white/88 backdrop-blur-md">
		<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
			<div class="flex h-18 items-center justify-between gap-4 sm:h-20 sm:gap-6">
				<a href={resolve('/')} class="flex min-w-0 items-center gap-3">
					<div
						class="brand-mark flex h-10 w-10 items-center justify-center rounded-full border border-black/10 sm:h-11 sm:w-11"
					>
						<Sparkles size={18} strokeWidth={2} />
					</div>

					<div class="min-w-0">
						<div
							class="nav-font truncate text-[1.55rem] font-extrabold tracking-[-0.06em] sm:text-[1.8rem]"
						>
							Anwar
						</div>
					</div>
				</a>

				<div class="hidden items-center gap-4 lg:flex">
					<nav class="flex items-center gap-6 xl:gap-8">
						{#each navItems as item (item.href)}
							<a
								href={resolve(item.href)}
								class={`nav-font border-b py-1 text-[15px] font-medium transition ${
									isActive(item.href)
										? 'border-black text-black nav-link-active'
										: 'border-transparent text-black/55 hover:border-black/20 hover:text-black'
								}`}
							>
								{item.label}
							</a>
						{/each}
					</nav>

					<div class="ml-2 flex items-center gap-2 border-l border-black/10 pl-4">
						<button type="button" aria-label="Search" class={iconActionButtonClass}>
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
					<button type="button" aria-label="Search" class={iconActionButtonClass}>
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
						class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:border-black/20 hover:bg-black/[0.03]"
						aria-label="Open menu"
						on:click={() => (mobileOpen = true)}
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
							page.url.pathname === '/' ? 'text-black' : 'text-black/78'
						}`}
						on:click={() => (mobileOpen = false)}
					>
						Home
					</a>

					{#each navItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`py-3 text-[1.38rem] font-semibold tracking-[-0.03em] transition ${
								isActive(item.href) ? 'text-black' : 'text-black/78'
							}`}
							on:click={() => (mobileOpen = false)}
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<div class="mt-auto pt-6">
					<a
						href={resolve('/assistant')}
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

	<main>
		<slot />
	</main>

	<footer class="border-t border-black/10">
		<div class="mx-auto max-w-6xl px-7 py-10 sm:px-7 md:px-9 lg:px-10">
			<div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
				<div class="max-w-xl">
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Footer
					</p>
					<h2 class="mt-3 text-2xl font-extrabold tracking-[-0.05em] md:text-3xl">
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
				<p>Built with SvelteKit and TypeScript</p>
			</div>
		</div>
	</footer>
</div>
