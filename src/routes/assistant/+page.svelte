<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { assistantPageCopy } from '$lib/content/assistant';
	import { Check, CheckCheck, SendHorizontal, Sparkles } from '@lucide/svelte';

	type ChatMessage = {
		role: 'user' | 'assistant';
		content: string;
		createdAt: number;
	};

	const MAX_CONTEXT_MESSAGES = 12;
	const MAX_INPUT_LENGTH = 2_000;

	let message = '';
	let loading = false;
	let threadEl: HTMLDivElement | null = null;
	let hasMounted = false;
	const assistantAvatarSrc = '/documents/profile-closeup.jpg';
	const timeFormatter = new Intl.DateTimeFormat(undefined, {
		hour: '2-digit',
		minute: '2-digit'
	});

	let messages: ChatMessage[] = [
		{
			role: 'assistant',
			content: assistantPageCopy.initialMessage,
			createdAt: Date.now()
		}
	];

	function formatMessageTime(timestamp: number) {
		if (!hasMounted) return '';
		return timeFormatter.format(new Date(timestamp));
	}

	function hasAssistantReplyAfter(index: number) {
		return messages.slice(index + 1).some((entry) => entry.role === 'assistant');
	}

	async function scrollThreadToBottom() {
		await tick();
		if (!threadEl) return;
		threadEl.scrollTop = threadEl.scrollHeight;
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
					content: `${assistantPageCopy.maxInputLengthMessagePrefix} ${MAX_INPUT_LENGTH} characters.`,
					createdAt: Date.now()
				}
			];
			void scrollThreadToBottom();
			return;
		}

		const userMessage: ChatMessage = {
			role: 'user',
			content: trimmed,
			createdAt: Date.now()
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
					content: data.reply ?? 'Sorry, I could not generate a response.',
					createdAt: Date.now()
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
							: 'Sorry, something went wrong.',
					createdAt: Date.now()
				}
			];
			void scrollThreadToBottom();
		} finally {
			loading = false;
			void scrollThreadToBottom();
		}
	}

	onMount(() => {
		hasMounted = true;
		void scrollThreadToBottom();
	});
</script>

<svelte:head>
	<title>{assistantPageCopy.seoTitle}</title>
	<meta name="description" content={assistantPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<div class="max-w-2xl">
			<h1 class="type-page-title text-black">{assistantPageCopy.title}</h1>

			<p class="type-body mt-2 max-w-xl text-black/56">
				{assistantPageCopy.subtitle}
			</p>
		</div>
	</section>

	<section class="pb-7 sm:pb-8">
		<div
			class="assistant-shell overflow-hidden rounded-[1.15rem] border border-black/10 bg-white"
			data-aos="zoom-in"
			data-aos-anchor-placement="top-bottom"
		>
			<div class="border-b border-black/10 px-5 py-3.5 sm:px-6">
				<div class="flex items-center justify-between gap-4">
					<div>
						<p class="type-item-title-md text-black/92">{assistantPageCopy.panelTitle}</p>
						<p class="assistant-online-status mt-1 inline-flex items-center gap-1.5">
							<span class="assistant-online-dot"></span>
							{assistantPageCopy.panelStatus}
						</p>
					</div>

					<span class="assistant-icon-shell">
						<Sparkles size={15} strokeWidth={2.1} />
					</span>
				</div>
			</div>

			<div
				bind:this={threadEl}
				class="assistant-thread flex h-[46vh] max-h-[560px] min-h-[280px] flex-col gap-4 overflow-y-scroll bg-black/[0.015] px-4 py-5 sm:h-[50vh] sm:px-6 sm:py-6"
			>
				{#each messages as item, index (index)}
					<div class={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
						{#if item.role === 'assistant'}
							<div class="assistant-message-row">
								<img
									src={assistantAvatarSrc}
									alt="Anwar profile"
									class="assistant-avatar"
									loading="lazy"
								/>

								<div class="assistant-message-stack">
									<div
										class="assistant-bubble-shell assistant-message-bubble rounded-[1.1rem] rounded-tl-md border border-black/10 bg-white px-4 py-3 text-black/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5"
									>
										<p class="type-body">{item.content}</p>
									</div>
									<p class="bubble-time bubble-time-assistant">{formatMessageTime(item.createdAt)}</p>
								</div>
							</div>
						{:else}
							<div class="user-message-row">
								<div
									class="assistant-user-bubble user-message-bubble rounded-[1.1rem] rounded-tr-md px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5"
								>
									<p class="type-body">{item.content}</p>
								</div>

								<div class="bubble-meta bubble-meta-user">
									<p class="bubble-time bubble-time-user">{formatMessageTime(item.createdAt)}</p>
									<span class="bubble-status" aria-label="Message status">
										{#if hasAssistantReplyAfter(index)}
											<CheckCheck size={12} strokeWidth={2.3} />
										{:else}
											<Check size={12} strokeWidth={2.3} />
										{/if}
									</span>
								</div>
							</div>
						{/if}
					</div>
				{/each}

				{#if loading}
					<div class="flex justify-start">
						<div class="assistant-message-row">
							<img
								src={assistantAvatarSrc}
								alt="Anwar profile"
								class="assistant-avatar"
								loading="lazy"
							/>
							<div class="assistant-message-stack">
								<div
									class="assistant-bubble-shell assistant-message-bubble rounded-[1.1rem] rounded-tl-md border border-black/10 bg-white px-4 py-3 text-black/70 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-5"
								>
									<p class="type-body text-black/50">{assistantPageCopy.thinkingMessage}</p>
								</div>
							</div>
						</div>
					</div>
				{/if}
			</div>

			<div class="border-t border-black/10 px-4 py-4 sm:px-6">
				<form class="space-y-2.5" on:submit|preventDefault={sendMessage}>
					<div
						class="assistant-input-shell rounded-[0.95rem] border border-black/10 bg-white px-4 py-3"
					>
						<textarea
							bind:value={message}
							rows="2"
							placeholder={assistantPageCopy.inputPlaceholder}
							class="type-body-lg min-h-[74px] w-full resize-none bg-transparent text-black outline-none placeholder:text-black/35"
							on:keydown={handleKeydown}
						></textarea>

						<div class="mt-2 flex justify-end">
							<button
								type="submit"
								disabled={loading}
								class="primary-cta inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-black/10 px-4 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-[110px] sm:shrink-0"
							>
								{#if loading}
									{assistantPageCopy.sendingLabel}
								{:else}
									{assistantPageCopy.sendLabel}
								{/if}
								<SendHorizontal size={15} strokeWidth={2} />
							</button>
						</div>
					</div>

					<p class="type-meta text-black/40 sm:text-right">
						{assistantPageCopy.footerNote}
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

	.assistant-message-row {
		display: flex;
		align-items: flex-start;
		gap: 0.62rem;
		max-width: 90%;
	}

	.assistant-message-stack {
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.26rem;
	}

	.user-message-row {
		max-width: 84%;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.26rem;
	}

	.assistant-avatar {
		width: 2rem;
		height: 2rem;
		border-radius: 999px;
		object-fit: cover;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		box-shadow: 0 1px 1px rgb(0 0 0 / 0.05);
		flex-shrink: 0;
		margin-top: 0.1rem;
	}

	.assistant-bubble-shell {
		position: relative;
	}

	.assistant-message-bubble,
	.user-message-bubble {
		max-width: 100%;
	}

	.bubble-meta {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 0.22rem;
	}

	.bubble-meta-user {
		color: rgb(var(--accent-rgb) / 0.8);
	}

	.bubble-time {
		font-size: 0.68rem;
		line-height: 1;
		text-align: right;
		color: rgb(var(--text-rgb) / 0.42);
		letter-spacing: 0.02em;
	}

	.bubble-time-user {
		color: rgb(var(--text-rgb) / 0.54);
	}

	.bubble-time-assistant {
		padding-left: 0.15rem;
	}

	.bubble-status {
		display: inline-flex;
		align-items: center;
		line-height: 1;
		opacity: 0.92;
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
