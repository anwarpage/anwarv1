<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';

	const status = page.status;
	const errorMessage = page.error?.message ?? 'The page you are looking for could not be found.';
</script>

<svelte:head>
	<title>404 — Page Not Found</title>
	<meta
		name="description"
		content="The page you are trying to access could not be found."
	/>
</svelte:head>

<div class="mx-auto flex min-h-[calc(100svh-73px)] max-w-7xl items-center px-4 sm:min-h-[calc(100svh-81px)] sm:px-6 md:px-8 xl:px-12">
	<section class="w-full py-12 sm:py-16">
		<div class="mx-auto max-w-3xl text-center">
			<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
				Error {status}
			</p>

			<h1
				class="mt-4 text-[3rem] font-extrabold leading-[0.9] tracking-[-0.08em] text-black sm:text-[4.3rem] md:text-[5.2rem]"
			>
				Page not found
			</h1>

			<p class="mx-auto mt-5 max-w-xl text-[15px] leading-8 text-black/58 sm:text-[16px]">
				{errorMessage}
			</p>

			<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
				<a
					href={resolve('/')}
					class="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
				>
					<ArrowLeft size={16} strokeWidth={2} />
					Back to Home
				</a>

				<a
					href={resolve('/projects')}
					class="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
				>
					View Projects
					<ArrowUpRight size={16} strokeWidth={2} />
				</a>

				<a
					href={resolve('/resume')}
					class="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
				>
					Resume
					<ArrowUpRight size={16} strokeWidth={2} />
				</a>
			</div>
		</div>
	</section>
</div>