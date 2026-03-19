import { profile } from '$lib/data/site';
import { renderMarkdownToHtml } from '$lib/server/markdown';
import { getSupabaseServerClient } from '$lib/server/supabase';
import { formatBlogDate, getPostDateIso } from '$lib/utils/blog-date';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const supabase = getSupabaseServerClient();

	const { data, error: queryError } = await supabase
		.from('posts')
		.select('title, slug, excerpt, cover_image_url, content_md, tags, published_at, created_at')
		.eq('slug', params.slug)
		.eq('is_published', true)
		.maybeSingle();

	if (queryError) {
		console.error('Failed to fetch blog post:', queryError);
		throw error(500, 'Failed to load blog post');
	}

	if (!data) {
		throw error(404, 'Article not found');
	}

	const dateIso = getPostDateIso(data.published_at, data.created_at);
	const authorName = profile.name;
	const authorRole = profile.role;

	return {
		post: {
			title: data.title,
			slug: data.slug,
			description: data.excerpt ?? '',
			coverImageUrl: data.cover_image_url,
			tags: data.tags ?? [],
			dateIso,
			dateLabel: formatBlogDate(dateIso),
			contentHtml: renderMarkdownToHtml(data.content_md),
			author: {
				name: authorName,
				role: authorRole
			}
		}
	};
};
