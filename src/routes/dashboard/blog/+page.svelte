<script lang="ts">
	import type { ActionData, PageData } from './$types';

	export let data: PageData;
	export let form: ActionData;

	const defaultDraft = [
		'# Judul Artikel',
		'',
		'Tulis intro artikel di sini.',
		'',
		'## Sub Judul',
		'',
		'Paragraf isi artikel.',
		'',
		'## Contoh Kode',
		'',
		'```ts',
		"console.log('Hello world');",
		'```',
		'',
		'## Gambar',
		'',
		'![Alt text](https://your-image-url)'
	].join('\n');

	$: selectedPost = data.selectedPost;
	$: defaultAuthorId = selectedPost?.author_id ?? data.authorOptions[0]?.id ?? '';
	$: defaultContent = selectedPost?.content_md ?? defaultDraft;
</script>

<svelte:head>
	<title>Blog Dashboard - anwar.dev</title>
	<meta name="robots" content="noindex,nofollow" />
</svelte:head>

<div class="mx-auto max-w-7xl px-7 py-10 sm:px-7 md:px-9 lg:px-10">
	<div class="mb-8 flex flex-wrap items-center justify-between gap-4">
		<div>
			<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">Dashboard</p>
			<h1 class="mt-2 text-[2.2rem] leading-[1] font-extrabold tracking-[-0.06em] text-black">
				Blog Editor
			</h1>
		</div>

		{#if data.authenticated}
			<form method="POST" action="?/logout">
				<button
					type="submit"
					class="inline-flex items-center rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-black/72 transition hover:border-black/20 hover:text-black"
				>
					Logout
				</button>
			</form>
		{/if}
	</div>

	{#if !data.configured}
		<div class="rounded-2xl border border-black/12 bg-black/[0.02] p-6 text-[15px] leading-7 text-black/72">
			<p class="font-semibold text-black/88">Dashboard is not configured yet.</p>
			<p class="mt-2">Add these env variables and restart dev server:</p>
			<pre class="mt-3 overflow-x-auto rounded-xl bg-black/5 p-3 text-[13px] text-black/78"><code>BLOG_ADMIN_PASSWORD=your-strong-password
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
PUBLIC_SUPABASE_URL=https://your-project.supabase.co</code></pre>
		</div>
	{:else if !data.authenticated}
		<div class="mx-auto max-w-md rounded-2xl border border-black/12 bg-white p-6">
			<h2 class="text-xl font-bold tracking-[-0.03em] text-black">Login Dashboard</h2>
			<p class="mt-2 text-[14px] text-black/55">Use password from <code>BLOG_ADMIN_PASSWORD</code>.</p>

			<form method="POST" action="?/login" class="mt-5 space-y-4">
				<div>
					<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="password">
						Password
					</label>
					<input
						id="password"
						name="password"
						type="password"
						required
						class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
					/>
				</div>

				{#if form?.loginError}
					<p class="rounded-xl border border-red-500/20 bg-red-500/8 px-3 py-2 text-[13px] text-red-600">
						{form.loginError}
					</p>
				{/if}

				<button
					type="submit"
					class="inline-flex h-11 w-full items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-sm font-semibold text-black/78 transition hover:border-black/20 hover:bg-black/[0.04] hover:text-black"
				>
					Login
				</button>
			</form>
		</div>
	{:else}
		{#if data.notice}
			<p class="mb-6 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-4 py-3 text-[14px] text-emerald-700">
				{data.notice}
			</p>
		{/if}

		<div class="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
			<aside class="space-y-5">
				<section class="rounded-2xl border border-black/10 bg-white p-4">
					<div class="flex items-center justify-between">
						<h2 class="text-[15px] font-bold text-black/88">Posts</h2>
						<a
							href="/dashboard/blog"
							class="inline-flex rounded-lg border border-black/10 px-2.5 py-1.5 text-[12px] font-semibold text-black/65 transition hover:border-black/20 hover:text-black"
						>
							New
						</a>
					</div>

					<div class="mt-3 max-h-[520px] space-y-2 overflow-y-auto pr-1">
						{#if data.posts.length === 0}
							<p class="rounded-xl border border-black/8 bg-black/[0.015] px-3 py-2 text-[13px] text-black/58">
								No posts yet.
							</p>
						{:else}
							{#each data.posts as post}
								<a
									href={`/dashboard/blog?id=${post.id}`}
									class={`block rounded-xl border px-3 py-3 transition ${
										selectedPost?.id === post.id
											? 'border-black/20 bg-black/[0.03]'
											: 'border-black/8 bg-white hover:border-black/15 hover:bg-black/[0.015]'
									}`}
								>
									<div class="flex items-start justify-between gap-2">
										<p class="line-clamp-2 text-[13px] font-semibold leading-5 text-black/82">{post.title}</p>
										<span
											class={`mt-0.5 inline-flex rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
												post.is_published ? 'bg-emerald-500/12 text-emerald-700' : 'bg-black/[0.05] text-black/50'
											}`}
										>
											{post.is_published ? 'Published' : 'Draft'}
										</span>
									</div>
									<p class="mt-1 line-clamp-1 text-[12px] text-black/50">/{post.slug}</p>
								</a>
							{/each}
						{/if}
					</div>
				</section>

				<section class="rounded-2xl border border-black/10 bg-white p-4">
					<h2 class="text-[15px] font-bold text-black/88">Upload Image</h2>
					<p class="mt-1 text-[12px] text-black/50">Upload ke bucket <code>blog-images</code>.</p>

					<form method="POST" action="?/uploadImage" enctype="multipart/form-data" class="mt-3 space-y-3">
						<input type="hidden" name="selected_id" value={selectedPost?.id ?? ''} />
						<input
							type="file"
							name="image"
							accept="image/*"
							required
							class="block w-full text-[12px] text-black/70 file:mr-3 file:rounded-lg file:border file:border-black/12 file:bg-black/[0.03] file:px-3 file:py-2 file:text-[12px] file:font-semibold"
						/>
						<button
							type="submit"
							class="inline-flex h-10 w-full items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-[13px] font-semibold text-black/72 transition hover:border-black/20 hover:bg-black/[0.04] hover:text-black"
						>
							Upload
						</button>
					</form>

					{#if form?.uploadError}
						<p class="mt-3 rounded-lg border border-red-500/25 bg-red-500/8 px-3 py-2 text-[12px] text-red-600">
							{form.uploadError}
						</p>
					{/if}

					{#if data.uploadedImageUrl}
						<div class="mt-4 space-y-2">
							<p class="text-[12px] font-semibold text-black/70">Uploaded URL</p>
							<textarea readonly class="h-16 w-full rounded-lg border border-black/10 bg-black/[0.02] px-3 py-2 text-[11px] text-black/68">{data.uploadedImageUrl}</textarea>
							<p class="text-[12px] font-semibold text-black/70">Markdown snippet</p>
							<textarea readonly class="h-14 w-full rounded-lg border border-black/10 bg-black/[0.02] px-3 py-2 text-[11px] text-black/68">![Alt text]({data.uploadedImageUrl})</textarea>
						</div>
					{/if}
				</section>

				{#if data.authorOptions.length === 0}
					<section class="rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4">
						<h2 class="text-[14px] font-bold text-amber-900">Create First Author</h2>
						<p class="mt-1 text-[12px] text-amber-800/90">
							Posts need <code>author_id</code>. Create one user here.
						</p>

						<form method="POST" action="?/createAuthor" class="mt-3 space-y-2">
							<input
								type="email"
								name="email"
								placeholder="author@email.com"
								required
								class="h-10 w-full rounded-lg border border-amber-900/20 bg-white px-3 text-[13px] text-amber-950 outline-none"
							/>
							<input
								type="password"
								name="password"
								placeholder="password"
								required
								class="h-10 w-full rounded-lg border border-amber-900/20 bg-white px-3 text-[13px] text-amber-950 outline-none"
							/>
							<button
								type="submit"
								class="inline-flex h-10 w-full items-center justify-center rounded-lg border border-amber-900/20 bg-amber-500/15 text-[13px] font-semibold text-amber-900"
							>
								Create author
							</button>
						</form>

						{#if form?.createAuthorError}
							<p class="mt-2 text-[12px] text-red-700">{form.createAuthorError}</p>
						{/if}
					</section>
				{/if}
			</aside>

			<section class="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
				<h2 class="text-[1.15rem] font-bold tracking-[-0.03em] text-black/88">
					{selectedPost ? 'Edit Post' : 'Create New Post'}
				</h2>

				<form method="POST" action="?/save" class="mt-5 space-y-5">
					<input type="hidden" name="id" value={selectedPost?.id ?? ''} />

					<div class="grid gap-4 md:grid-cols-2">
						<div class="md:col-span-2">
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="title">
								Title
							</label>
							<input
								id="title"
								name="title"
								required
								value={selectedPost?.title ?? ''}
								class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
							/>
						</div>

						<div>
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="slug">
								Slug
							</label>
							<input
								id="slug"
								name="slug"
								value={selectedPost?.slug ?? ''}
								placeholder="auto-generated-from-title"
								class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
							/>
						</div>

						<div>
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="author_id">
								Author
							</label>
							<select
								id="author_id"
								name="author_id"
								required
								value={defaultAuthorId}
								class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
							>
								<option value="" disabled selected={!defaultAuthorId}>Select author</option>
								{#each data.authorOptions as author}
									<option value={author.id}>{author.email}</option>
								{/each}
							</select>
						</div>

						<div class="md:col-span-2">
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="excerpt">
								Excerpt
							</label>
							<textarea
								id="excerpt"
								name="excerpt"
								rows="3"
								class="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-[14px] text-black outline-none focus:border-black/20"
							>{selectedPost?.excerpt ?? ''}</textarea>
						</div>

						<div class="md:col-span-2">
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="cover_image_url">
								Cover Image URL
							</label>
							<input
								id="cover_image_url"
								name="cover_image_url"
								value={selectedPost?.cover_image_url ?? ''}
								placeholder="https://..."
								class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
							/>
						</div>

						<div class="md:col-span-2">
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="tags">
								Tags (comma separated)
							</label>
							<input
								id="tags"
								name="tags"
								value={selectedPost?.tags?.join(', ') ?? ''}
								placeholder="AI, LLM, Tutorial"
								class="h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-[14px] text-black outline-none focus:border-black/20"
							/>
						</div>

						<div class="md:col-span-2">
							<label class="mb-2 block text-[12px] font-semibold tracking-[0.12em] text-black/45 uppercase" for="content_md">
								Article Content (Markdown)
							</label>
							<textarea
								id="content_md"
								name="content_md"
								rows="20"
								required
								class="w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-[13px] leading-6 text-black outline-none focus:border-black/20"
							>{defaultContent}</textarea>
						</div>
					</div>

					<label class="inline-flex items-center gap-2 text-[14px] text-black/70">
						<input
							type="checkbox"
							name="is_published"
							checked={selectedPost?.is_published ?? false}
							class="h-4 w-4 rounded border-black/20"
						/>
						Publish now
					</label>

					{#if form?.saveError}
						<p class="rounded-xl border border-red-500/25 bg-red-500/8 px-3 py-2 text-[13px] text-red-600">
							{form.saveError}
						</p>
					{/if}

					<div class="flex flex-wrap items-center gap-3">
						<button
							type="submit"
							class="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] px-5 text-[14px] font-semibold text-black/78 transition hover:border-black/20 hover:bg-black/[0.04] hover:text-black"
						>
							{selectedPost ? 'Update post' : 'Create post'}
						</button>

						{#if selectedPost}
							<a
								href={`/blog/${selectedPost.slug}`}
								target="_blank"
								rel="noreferrer"
								class="inline-flex h-11 items-center justify-center rounded-xl border border-black/10 px-5 text-[14px] font-semibold text-black/72 transition hover:border-black/20 hover:text-black"
							>
								Open article
							</a>
						{/if}
					</div>
				</form>

				{#if selectedPost}
					<form method="POST" action="?/delete" class="mt-4">
						<input type="hidden" name="id" value={selectedPost.id} />
						<button
							type="submit"
							class="inline-flex h-10 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/8 px-4 text-[13px] font-semibold text-red-700 transition hover:bg-red-500/15"
						>
							Delete post
						</button>
					</form>
				{/if}

				{#if form?.deleteError}
					<p class="mt-3 rounded-xl border border-red-500/25 bg-red-500/8 px-3 py-2 text-[13px] text-red-600">
						{form.deleteError}
					</p>
				{/if}
			</section>
		</div>
	{/if}
</div>
