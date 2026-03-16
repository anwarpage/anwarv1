<script lang="ts">
	import { Sparkles, SendHorizontal } from '@lucide/svelte';

	let message = '';

	const quickPrompts = [
		'Tell me about Anwar’s latest projects',
		'What skills does Anwar have?',
		'Show me Anwar’s publications'
	];

	const messages = [
		{
			role: 'assistant',
			content:
				'Hi, I’m Anwar’s assistant. Ask me about my projects, skills, writing, publications, or background.'
		}
	];

	function usePrompt(text: string) {
		message = text;
	}
</script>

<svelte:head>
	<title>Ask My Assistant — M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Ask Anwar’s assistant about projects, writing, publications, and technical background."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="border-b border-black/10 py-10 sm:py-12">
		<div class="max-w-4xl">
			<div class="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5">
				<Sparkles size={14} strokeWidth={2} />
				<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.22em] text-black/45">
					Interactive Assistant
				</p>
			</div>

			<h1
				class="mt-4 text-[2.8rem] font-extrabold leading-[0.94] tracking-[-0.07em] text-black sm:text-[4rem] md:text-[5rem]"
			>
				Ask My Assistant
			</h1>

			<p class="mt-5 max-w-2xl text-[15px] leading-8 text-black/60 sm:text-[16px]">
				Ask about my projects, background, writing, publications, and technical interests.
			</p>
		</div>
	</section>

	<section class="py-8 sm:py-10">
		<div class="overflow-hidden rounded-[1.9rem] border border-black/10 bg-white">
			<div class="border-b border-black/10 px-5 py-4 sm:px-6">
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="text-[15px] font-semibold text-black">Assistant</p>
						<p class="mt-1 text-[13px] text-black/48">
							A conversational way to explore my work and profile.
						</p>
					</div>

					<div
						class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10"
					>
						<Sparkles size={16} strokeWidth={2} />
					</div>
				</div>
			</div>

			<div class="min-h-[360px] space-y-5 bg-black/[0.015] px-4 py-5 sm:min-h-[420px] sm:px-6 sm:py-6">
				{#each messages as item}
					<div class="flex">
						<div
							class="max-w-[88%] rounded-[1.4rem] rounded-bl-md border border-black/10 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5"
						>
							<p class="text-[15px] leading-7 text-black/75">
								{item.content}
							</p>
						</div>
					</div>
				{/each}
			</div>

			<div class="border-t border-black/10 px-4 py-4 sm:px-6">
				<div class="mb-4 flex flex-wrap gap-2">
					{#each quickPrompts as prompt}
						<button
							type="button"
							on:click={() => usePrompt(prompt)}
							class="rounded-full border border-black/10 px-3.5 py-2 text-[12px] font-medium text-black/68 transition hover:border-black/20 hover:bg-black/[0.03] hover:text-black"
						>
							{prompt}
						</button>
					{/each}
				</div>

				<form class="space-y-3" on:submit|preventDefault>
					<div class="rounded-[1.45rem] border border-black/10 bg-white px-4 py-3">
						<textarea
							bind:value={message}
							rows="3"
							placeholder="Ask about projects, skills, writing, or publications..."
							class="w-full resize-none bg-transparent text-[15px] leading-7 text-black outline-none placeholder:text-black/35"
						></textarea>
					</div>

					<div class="flex items-center justify-between gap-3">
						<p class="max-w-xl text-[12px] leading-5 text-black/42">
							This assistant interface can later be connected to your preferred AI API.
						</p>

						<button
							type="submit"
							class="inline-flex shrink-0 items-center gap-2 rounded-full border border-black/10 px-4 py-2.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
						>
							Send
							<SendHorizontal size={15} strokeWidth={2} />
						</button>
					</div>
				</form>
			</div>
		</div>
	</section>
</div>