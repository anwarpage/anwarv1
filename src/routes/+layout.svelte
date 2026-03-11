<!-- eslint-disable svelte/no-navigation-without-resolve -->

<script lang="ts">
	import '../app.css';
	import { navItems, profile } from '$lib/data/site';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Menu, X, FileText, Sparkles } from '@lucide/svelte';

	let mobileOpen = false;
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<title>anwarz.dev</title>
	<meta
		name="description"
		content="Personal website of M. Kaspul Anwar — AI Engineer & Developer."
	/>
</svelte:head>

<div class="min-h-screen bg-white text-[#0f1720]">
	<header class="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-md">
		<div class="mx-auto max-w-370 px-5 md:px-8 xl:px-10">
			<div class="flex h-19 items-center justify-between gap-6">
				<a href={resolve('/')} class="flex min-w-0 items-center gap-3">
					<div class="flex h-10 w-10 items-center justify-center rounded-full border border-black/10">
						<Sparkles size={18} strokeWidth={2} />
					</div>

					<div class="min-w-0">
						<div class="nav-font truncate text-[1.55rem] font-extrabold tracking-[-0.05em]">
							Anwar
						</div>
					</div>
				</a>

				<nav class="hidden items-center gap-6 lg:flex">
					{#each navItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`nav-font border-b py-1 text-[15px] font-medium transition ${
								page.url.pathname === item.href
									? 'border-black text-black'
									: 'border-transparent text-black/55 hover:border-black/20 hover:text-black'
							}`}
						>
							{item.label}
						</a>
					{/each}

					<!-- eslint-disable svelte/no-navigation-without-resolve -->
					<a
						href={profile.resume}
						target="_blank"
						rel="noreferrer"
						class="nav-font inline-flex h-11 items-center gap-2 rounded-full border border-black/12 px-4 text-sm font-semibold text-black/82 transition hover:border-black/20 hover:bg-black/2"
					>
						<FileText size={16} strokeWidth={2} />
						Resume
					</a>
				</nav>

				<button
					type="button"
					class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 lg:hidden"
					aria-label="Open menu"
					on:click={() => (mobileOpen = true)}
				>
					<Menu size={18} strokeWidth={2} />
				</button>
			</div>
		</div>
	</header>

	{#if mobileOpen}
		<div class="fixed inset-0 z-60 lg:hidden">
			<button
				type="button"
				class="absolute inset-0 bg-black/20"
				aria-label="Close menu overlay"
				on:click={() => (mobileOpen = false)}
			></button>

			<aside class="absolute right-0 top-0 h-full w-[86%] max-w-90 border-l border-black/10 bg-white px-6 py-6 shadow-2xl">
				<div class="flex items-start justify-between gap-4">
					<div class="flex items-center gap-3">
						<div class="flex h-10 w-10 items-center justify-center rounded-full border border-black/10">
							<Sparkles size={18} strokeWidth={2} />
						</div>

						<div>
							<div class="nav-font text-[1.45rem] font-extrabold tracking-[-0.05em]">
								anwarz.dev
							</div>
							<div class="mt-1 text-sm text-black/52">AI Engineer & Developer</div>
						</div>
					</div>

					<button
						type="button"
						class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10"
						aria-label="Close menu"
						on:click={() => (mobileOpen = false)}
					>
						<X size={18} strokeWidth={2} />
					</button>
				</div>

				<nav class="mt-10 flex flex-col">
					{#each navItems as item (item.href)}
						<a
							href={resolve(item.href)}
							class={`nav-font border-b border-black/8 py-4 text-[1.04rem] font-medium ${
								page.url.pathname === item.href ? 'text-black' : 'text-black/58'
							}`}
							on:click={() => (mobileOpen = false)}
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<!-- eslint-disable svelte/no-navigation-without-resolve -->
				<a
					href={profile.resume}
					target="_blank"
					rel="noreferrer"
					class="nav-font mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/12 px-4 text-sm font-semibold"
				>
					<FileText size={16} strokeWidth={2} />
					Resume
				</a>
			</aside>
		</div>
	{/if}

	<main>
		<slot />
	</main>
</div>