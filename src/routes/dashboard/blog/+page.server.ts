import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';
import { getSupabaseAdminClient } from '$lib/server/supabase';
import { error, fail, redirect } from '@sveltejs/kit';
import { createHash, randomUUID } from 'node:crypto';
import type { Actions, PageServerLoad } from './$types';
const SESSION_COOKIE_NAME = 'blog_admin_session';

function getExpectedSessionToken() {
	if (!env.BLOG_ADMIN_PASSWORD) return null;
	return createHash('sha256').update(env.BLOG_ADMIN_PASSWORD).digest('hex');
}

function isDashboardAuthenticated(cookieValue: string | undefined) {
	const expected = getExpectedSessionToken();
	return Boolean(expected && cookieValue === expected);
}

function setDashboardSessionCookie(cookies: import('@sveltejs/kit').Cookies) {
	const expected = getExpectedSessionToken();
	if (!expected) {
		throw new Error('Missing BLOG_ADMIN_PASSWORD environment variable');
	}

	cookies.set(SESSION_COOKIE_NAME, expected, {
		path: '/dashboard',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		maxAge: 60 * 60 * 24 * 7
	});
}

function clearDashboardSessionCookie(cookies: import('@sveltejs/kit').Cookies) {
	cookies.delete(SESSION_COOKIE_NAME, {
		path: '/dashboard'
	});
}

function ensureAuthenticated(cookies: import('@sveltejs/kit').Cookies) {
	const currentCookie = cookies.get(SESSION_COOKIE_NAME);
	if (!isDashboardAuthenticated(currentCookie)) {
		throw redirect(303, '/dashboard/blog');
	}
}

function slugify(value: string) {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-|-$/g, '');
}

function parseTags(value: string) {
	return value
		.split(/[,\n]/)
		.map((item) => item.trim())
		.filter(Boolean);
}

function dashboardUrl(options: { id?: string | null; notice?: string | null; uploaded?: string | null } = {}) {
	const params = new URLSearchParams();
	if (options.id) params.set('id', options.id);
	if (options.notice) params.set('notice', options.notice);
	if (options.uploaded) params.set('uploaded', options.uploaded);

	const query = params.toString();
	return query ? `/dashboard/blog?${query}` : '/dashboard/blog';
}

function getString(formData: FormData, key: string) {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

export const load: PageServerLoad = async ({ cookies, url }) => {
	const configured = Boolean(env.BLOG_ADMIN_PASSWORD && env.SUPABASE_SERVICE_ROLE_KEY && publicEnv.PUBLIC_SUPABASE_URL);
	const authenticated = configured
		? isDashboardAuthenticated(cookies.get(SESSION_COOKIE_NAME))
		: false;

	if (!configured || !authenticated) {
		return {
			configured,
			authenticated,
			posts: [],
			selectedPost: null,
			authorOptions: [],
			notice: url.searchParams.get('notice'),
			uploadedImageUrl: url.searchParams.get('uploaded')
		};
	}

	const supabase = getSupabaseAdminClient();

	const [{ data: posts, error: postsError }, { data: usersData, error: usersError }] = await Promise.all([
		supabase
			.from('posts')
			.select('id, title, slug, is_published, published_at, updated_at')
			.order('updated_at', { ascending: false }),
		supabase.auth.admin.listUsers({ page: 1, perPage: 200 })
	]);

	if (postsError) {
		throw error(500, `Failed to load posts: ${postsError.message}`);
	}

	if (usersError) {
		throw error(500, `Failed to load users: ${usersError.message}`);
	}

	const selectedId = url.searchParams.get('id');
	let selectedPost: {
		id: string;
		title: string;
		slug: string;
		excerpt: string | null;
		cover_image_url: string | null;
		content_md: string;
		tags: string[];
		is_published: boolean;
		published_at: string | null;
		author_id: string;
	} | null = null;

	if (selectedId) {
		const { data, error: selectedError } = await supabase
			.from('posts')
			.select(
				'id, title, slug, excerpt, cover_image_url, content_md, tags, is_published, published_at, author_id'
			)
			.eq('id', selectedId)
			.maybeSingle();

		if (selectedError) {
			throw error(500, `Failed to load selected post: ${selectedError.message}`);
		}

		selectedPost = data;
	}

	const authorOptions = (usersData?.users ?? []).map((user) => ({
		id: user.id,
		email: user.email ?? '(no email)'
	}));

	return {
		configured,
		authenticated,
		posts: posts ?? [],
		selectedPost,
		authorOptions,
		notice: url.searchParams.get('notice'),
		uploadedImageUrl: url.searchParams.get('uploaded')
	};
};

export const actions: Actions = {
	login: async ({ request, cookies }) => {
		if (!env.BLOG_ADMIN_PASSWORD) {
			return fail(500, { loginError: 'Set BLOG_ADMIN_PASSWORD in .env first.' });
		}

		const formData = await request.formData();
		const password = getString(formData, 'password');

		if (!password || password !== env.BLOG_ADMIN_PASSWORD) {
			return fail(400, { loginError: 'Wrong dashboard password.' });
		}

		setDashboardSessionCookie(cookies);
		throw redirect(303, '/dashboard/blog');
	},

	logout: async ({ cookies }) => {
		clearDashboardSessionCookie(cookies);
		throw redirect(303, '/dashboard/blog');
	},

	createAuthor: async ({ request, cookies }) => {
		ensureAuthenticated(cookies);
		const formData = await request.formData();

		const email = getString(formData, 'email');
		const password = getString(formData, 'password');

		if (!email || !password) {
			return fail(400, { createAuthorError: 'Email and password are required to create author.' });
		}

		const supabase = getSupabaseAdminClient();
		const { data, error: createError } = await supabase.auth.admin.createUser({
			email,
			password,
			email_confirm: true
		});

		if (createError) {
			return fail(400, { createAuthorError: createError.message });
		}

		throw redirect(
			303,
			dashboardUrl({ notice: `Author ${data.user.email ?? data.user.id} created successfully.` })
		);
	},

	save: async ({ request, cookies }) => {
		ensureAuthenticated(cookies);
		const supabase = getSupabaseAdminClient();
		const formData = await request.formData();

		const id = getString(formData, 'id');
		const title = getString(formData, 'title');
		const slugInput = getString(formData, 'slug');
		const excerpt = getString(formData, 'excerpt');
		const coverImageUrl = getString(formData, 'cover_image_url');
		const contentMd = getString(formData, 'content_md');
		const tagsInput = getString(formData, 'tags');
		const authorIdInput = getString(formData, 'author_id');
		const isPublished = formData.get('is_published') === 'on';

		if (!title || !contentMd) {
			return fail(400, { saveError: 'Title and article content are required.' });
		}

		const slug = slugify(slugInput || title);
		if (!slug) {
			return fail(400, { saveError: 'Slug cannot be empty after formatting.' });
		}

		const tags = parseTags(tagsInput);

		if (id) {
			const { data: existingPost, error: existingPostError } = await supabase
				.from('posts')
				.select('id, author_id, published_at')
				.eq('id', id)
				.maybeSingle();

			if (existingPostError) {
				return fail(400, { saveError: existingPostError.message });
			}

			if (!existingPost) {
				return fail(404, { saveError: 'Post not found.' });
			}

			const authorId = authorIdInput || existingPost.author_id;
			const publishedAt = isPublished ? existingPost.published_at ?? new Date().toISOString() : null;

			const { error: updateError } = await supabase
				.from('posts')
				.update({
					title,
					slug,
					excerpt: excerpt || null,
					cover_image_url: coverImageUrl || null,
					content_md: contentMd,
					tags,
					author_id: authorId,
					is_published: isPublished,
					published_at: publishedAt
				})
				.eq('id', id);

			if (updateError) {
				return fail(400, { saveError: updateError.message });
			}

			throw redirect(303, dashboardUrl({ id, notice: 'Post updated successfully.' }));
		}

		let authorId = authorIdInput;
		if (!authorId) {
			const { data: usersData, error: usersError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1 });
			if (usersError) {
				return fail(400, { saveError: usersError.message });
			}

			authorId = usersData.users[0]?.id ?? '';
		}

		if (!authorId) {
			return fail(400, {
				saveError:
					'No author found. Create an auth user first using the Create Author form in this dashboard.'
			});
		}

		const { data: insertedPost, error: insertError } = await supabase
			.from('posts')
			.insert({
				author_id: authorId,
				title,
				slug,
				excerpt: excerpt || null,
				cover_image_url: coverImageUrl || null,
				content_md: contentMd,
				tags,
				is_published: isPublished,
				published_at: isPublished ? new Date().toISOString() : null
			})
			.select('id')
			.single();

		if (insertError) {
			return fail(400, { saveError: insertError.message });
		}

		throw redirect(303, dashboardUrl({ id: insertedPost.id, notice: 'Post created successfully.' }));
	},

	delete: async ({ request, cookies }) => {
		ensureAuthenticated(cookies);
		const formData = await request.formData();
		const id = getString(formData, 'id');

		if (!id) {
			return fail(400, { deleteError: 'Missing post id.' });
		}

		const supabase = getSupabaseAdminClient();
		const { error: deleteError } = await supabase.from('posts').delete().eq('id', id);

		if (deleteError) {
			return fail(400, { deleteError: deleteError.message });
		}

		throw redirect(303, dashboardUrl({ notice: 'Post deleted.' }));
	},

	uploadImage: async ({ request, cookies }) => {
		ensureAuthenticated(cookies);
		const formData = await request.formData();
		const selectedId = getString(formData, 'selected_id');
		const image = formData.get('image');

		if (!(image instanceof File) || image.size === 0) {
			return fail(400, { uploadError: 'Choose an image file first.' });
		}

		const extension = image.name.includes('.') ? image.name.split('.').pop() : 'png';
		const fileName = `${Date.now()}-${randomUUID()}.${extension}`;
		const filePath = `blog/${fileName}`;

		const fileBytes = new Uint8Array(await image.arrayBuffer());
		const supabase = getSupabaseAdminClient();

		const { error: uploadError } = await supabase.storage.from('blog-images').upload(filePath, fileBytes, {
			contentType: image.type || 'application/octet-stream',
			upsert: false
		});

		if (uploadError) {
			return fail(400, { uploadError: uploadError.message });
		}

		const { data } = supabase.storage.from('blog-images').getPublicUrl(filePath);

		throw redirect(
			303,
			dashboardUrl({
				id: selectedId || undefined,
				notice: 'Image uploaded successfully.',
				uploaded: data.publicUrl
			})
		);
	}
};




