<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { SendHorizontal, Sparkles } from '@lucide/svelte';

	type ChatMessage = {
		role: 'user' | 'assistant';
		content: string;
	};

	const MAX_CONTEXT_MESSAGES = 12;
	const MAX_INPUT_LENGTH = 2_000;

	let message = '';
	let loading = false;
	let threadEl: HTMLDivElement | null = null;

	const quickPrompt = "What are Anwar's key AI projects?";

	let messages: ChatMessage[] = [
		{
			role: 'assistant',
			content:
				"Hi, I'm Anwar's assistant. Ask me about projects, skills, writing, publications, or background."
		}
	];

	async function scrollThreadToBottom() {
		await tick();
		if (!threadEl) return;
		threadEl.scrollTop = threadEl.scrollHeight;
	}

	async function usePrompt(text: string) {
		if (loading) return;
		message = text;
		await tick();
		await sendMessage();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			void sendMessage();
		}
	}

	async function sendMessage() {
		const trimmed = message.trim();
		if (!trimmed || loading) return;
		if (trimmed.length > MAX_INPUT_LENGTH) {
			messages = [
				...messages,
				{
					role: 'assistant',
					content: `Please keep your message under ${MAX_INPUT_LENGTH} characters.`
				}
			];
			void scrollThreadToBottom();
			return;
		}

		const userMessage: ChatMessage = {
			role: 'user',
			content: trimmed
		};

		const nextMessages = [...messages, userMessage];
		const payloadMessages = nextMessages.slice(-MAX_CONTEXT_MESSAGES);
		messages = nextMessages;
		message = '';
		loading = true;
		void scrollThreadToBottom();

		try {
			const response = await fetch('/api/assistant', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					messages: payloadMessages
				})
			});

			const data = await response.json();

			if (!response.ok) {
				if (response.status === 429) {
					throw new Error('Too many requests. Please wait about a minute and try again.');
				}
				throw new Error(data?.error || 'Failed to get assistant response.');
			}

			messages = [
				...nextMessages,
				{
					role: 'assistant',
					content: data.reply ?? 'Sorry, I could not generate a response.'
				}
			];
			void scrollThreadToBottom();
		} catch (error) {
			messages = [
				...nextMessages,
				{
					role: 'assistant',
					content:
						error instanceof Error
							? `Sorry, something went wrong: ${error.message}`
							: 'Sorry, something went wrong.'
				}
			];
			void scrollThreadToBottom();
		} finally {
			loading = false;
			void scrollThreadToBottom();
		}
	}

	onMount(() => {
		void scrollThreadToBottom();
	});
</script>

<svelte:head>
	<title>Ask My Assistant - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Ask Anwar's assistant about projects, writing, publications, and technical background."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="border-b border-black/10 py-7 sm:py-8">
		<div class="max-w-2xl">
			<h1 class="nav-font text-[1.55rem] font-extrabold tracking-[-0.06em] text-black sm:text-[1.8rem]">
				Ask My Assistant
			</h1>

			<p class="mt-2 max-w-xl text-[14px] leading-7 text-black/56 sm:text-[15px]">
				Ask about my projects, background, writing, publications, and technical interests.
			</p>
		</div>
	</section>

	<section class="py-7 sm:py-8">
		<div class="assistant-shell overflow-hidden rounded-[1.15rem] border border-black/10 bg-white">
			<div class="border-b border-black/10 px-5 py-3.5 sm:px-6">
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="nav-font text-[1.02rem] font-bold tracking-[-0.03em] text-black/92">
							Anwar's Assistant
						</p>
						<p class="assistant-online-status mt-1 inline-flex items-center gap-1.5">
							<span class="assistant-online-dot"></span>
							Online
						</p>
					</div>

					<span class="assistant-icon-shell">
						<Sparkles size={15} strokeWidth={2.1} />
					</span>
				</div>
			</div>

			<div
				bind:this={threadEl}
				class="assistant-thread flex h-[46vh] min-h-[280px] max-h-[560px] flex-col gap-4 overflow-y-scroll bg-black/[0.015] px-4 py-5 sm:h-[50vh] sm:px-6 sm:py-6"
			>
				{#each messages as item, index (index)}
					<div class={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
						<div
							class={`max-w-[85%] px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5 ${
								item.role === 'user'
									? 'assistant-user-bubble rounded-[1.1rem] rounded-br-md'
									: 'rounded-[1.1rem] rounded-bl-md border border-black/10 bg-white text-black/70'
							}`}
						>
							<p class="text-[14px] leading-[1.8] sm:text-[15px]">{item.content}</p>
						</div>
					</div>
				{/each}

				{#if loading}
					<div class="flex justify-start">
						<div
							class="max-w-[85%] rounded-[1.1rem] rounded-bl-md border border-black/10 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5"
						>
							<p class="text-[14px] leading-[1.8] text-black/50 sm:text-[15px]">Thinking...</p>
						</div>
					</div>
				{/if}
			</div>

			<div class="border-t border-black/10 px-4 py-4 sm:px-6">
				<p class="mb-2 text-[11px] font-semibold tracking-[0.08em] text-black/44 uppercase">
					Suggested question
				</p>

				<div class="mb-3 flex flex-wrap gap-2">
					<button
						type="button"
						disabled={loading}
						on:click={() => void usePrompt(quickPrompt)}
						class="rounded-full border border-black/10 bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-black/56 transition hover:border-black/20 hover:bg-black/[0.03] hover:text-black/72 disabled:cursor-not-allowed disabled:opacity-55 sm:text-[12px]"
					>
						{quickPrompt}
					</button>
				</div>

				<form class="space-y-2.5" on:submit|preventDefault={sendMessage}>
					<div class="assistant-input-shell rounded-[0.95rem] border border-black/10 bg-white px-4 py-3">
						<textarea
							bind:value={message}
							rows="2"
							placeholder="Ask about projects, skills, writing, or publications..."
							class="min-h-[74px] w-full resize-none bg-transparent text-[15px] leading-7 text-black outline-none placeholder:text-black/35"
							on:keydown={handleKeydown}
						></textarea>

						<div class="mt-2 flex justify-end">
							<button
								type="submit"
								disabled={loading}
								class="primary-cta inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-black/10 px-4 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-[110px] sm:shrink-0"
							>
								{#if loading}
									Sending...
								{:else}
									Send
								{/if}
								<SendHorizontal size={15} strokeWidth={2} />
							</button>
						</div>
					</div>

					<p class="text-[11px] leading-5 text-black/40 sm:text-right">
						This assistant answers based on Anwar's website context and profile.
					</p>
				</form>
			</div>
		</div>
	</section>
</div>

<style>
	.assistant-shell {
		box-shadow: 0 16px 38px -34px rgb(15 23 32 / 0.34);
	}

	.assistant-thread {
		scroll-behavior: smooth;
		scrollbar-width: thin;
		scrollbar-color: rgb(var(--text-rgb) / 0.26) rgb(var(--text-rgb) / 0.04);
	}

	.assistant-thread::-webkit-scrollbar {
		width: 10px;
	}

	.assistant-thread::-webkit-scrollbar-track {
		background: rgb(var(--text-rgb) / 0.04);
	}

	.assistant-thread::-webkit-scrollbar-thumb {
		border-radius: 999px;
		background: rgb(var(--text-rgb) / 0.24);
		border: 2px solid rgb(var(--text-rgb) / 0.04);
	}

	.assistant-online-dot {
		display: inline-flex;
		width: 0.42rem;
		height: 0.42rem;
		border-radius: 999px;
		background-color: rgb(var(--accent-rgb) / 0.9);
		box-shadow: 0 0 0 3px rgb(var(--accent-rgb) / 0.14);
		animation: online-pulse 1.9s ease-in-out infinite;
	}

	.assistant-online-status {
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgb(var(--accent-rgb) / 0.9);
	}

	.assistant-icon-shell {
		display: inline-flex;
		width: 2.45rem;
		height: 2.45rem;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.02);
		color: rgb(var(--text-rgb) / 0.72);
	}

	.assistant-user-bubble {
		border: 1px solid rgb(var(--accent-rgb) / 0.38);
		background-color: rgb(var(--accent-rgb) / 0.18);
		color: rgb(var(--text-rgb));
	}

	.assistant-input-shell {
		transition:
			border-color 160ms ease,
			box-shadow 160ms ease;
	}

	.assistant-input-shell:focus-within {
		border-color: rgb(var(--accent-rgb) / 0.52);
		box-shadow: 0 0 0 3px rgb(var(--accent-rgb) / 0.12);
	}

	@keyframes online-pulse {
		0%,
		100% {
			box-shadow: 0 0 0 3px rgb(var(--accent-rgb) / 0.12);
		}
		50% {
			box-shadow: 0 0 0 5px rgb(var(--accent-rgb) / 0.2);
		}
	}
</style>

