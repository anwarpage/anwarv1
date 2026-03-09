<script lang="ts">
	import '../app.css';
	import { navItems } from '$lib/data/site';
	import { page } from '$app/state';

	let mobileOpen = false;
</script>

<svelte:head>
	<title>anwarz.dev</title>
	<meta
		name="description"
		content="Personal website of M. Kaspul Anwar — AI Engineer & Developer."
	/>
</svelte:head>

<div class="min-h-screen bg-white text-[#141413]">
	<header class="sticky top-0 z-40 border-b border-black/8 bg-white/95 backdrop-blur-sm lg:hidden">
		<div class="flex items-center justify-between px-5 py-4">
			<a href="/" class="block">
				<div class="text-[1.7rem] font-semibold tracking-[-0.04em]">anwarz.dev</div>
			</a>

			<button
				type="button"
				class="inline-flex items-center justify-center border border-black/10 px-3 py-2 text-sm"
				on:click={() => (mobileOpen = true)}
			>
				Menu
			</button>
		</div>
	</header>

	{#if mobileOpen}
		<div class="fixed inset-0 z-50 lg:hidden">
			<button
				type="button"
				class="absolute inset-0 bg-black/20"
				aria-label="Close menu"
				on:click={() => (mobileOpen = false)}
			></button>

			<aside class="absolute left-0 top-0 h-full w-[84%] max-w-[320px] border-r border-black/10 bg-white px-6 py-6">
				<div class="flex items-start justify-between">
					<div>
						<div class="text-[1.9rem] font-semibold tracking-[-0.04em]">anwarz.dev</div>
						<div class="mt-1 text-sm text-black/50">AI Engineer & Developer</div>
					</div>

					<button
						type="button"
						class="text-sm text-black/55"
						on:click={() => (mobileOpen = false)}
					>
						Close
					</button>
				</div>

				<nav class="mt-10 flex flex-col gap-5">
					{#each navItems as item}
						<a
							href={item.href}
							class={`text-[1.05rem] transition ${
								page.url.pathname === item.href
									? 'text-black'
									: 'text-black/55 hover:text-black'
							}`}
							on:click={() => (mobileOpen = false)}
						>
							{item.label}
						</a>
					{/each}
				</nav>
			</aside>
		</div>
	{/if}

	<div class="mx-auto max-w-[1500px] lg:grid lg:min-h-screen lg:grid-cols-[240px_minmax(0,1fr)]">
		<aside class="hidden border-r border-black/8 lg:block">
			<div class="sticky top-0 flex h-screen flex-col px-8 py-10">
				<a href="/" class="block">
					<div class="text-[2.25rem] font-semibold tracking-[-0.05em]">anwarz.dev</div>
					<div class="mt-2 text-sm text-black/50">AI Engineer & Developer</div>
				</a>

				<nav class="mt-14 flex flex-col gap-5 text-[15px]">
					{#each navItems as item}
						<a
							href={item.href}
							class={`transition ${
								page.url.pathname === item.href
									? 'text-black'
									: 'text-black/48 hover:text-black'
							}`}
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<div class="mt-auto border-t border-black/8 pt-8 text-sm leading-8 text-black/45">
					A personal platform for AI, software, writing, and publications.
				</div>
			</div>
		</aside>

		<main>
			<slot />
		</main>
	</div>
</div>