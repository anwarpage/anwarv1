import { getSupabaseServerClient } from '$lib/server/supabase';
import { formatBlogDate, getPostDateIso } from '$lib/utils/blog-date';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const supabase = getSupabaseServerClient();

	const { data, error: queryError } = await supabase
		.from('posts')
		.select('title, slug, excerpt, tags, published_at, created_at')
		.eq('is_published', true)
		.order('published_at', { ascending: false, nullsFirst: false })
		.order('created_at', { ascending: false });

	if (queryError) {
		console.error('Failed to fetch blog posts:', queryError);
		throw error(500, 'Failed to load blog posts');
	}

	const posts = (data ?? []).map((post) => {
		const date = getPostDateIso(post.published_at, post.created_at);

		return {
			title: post.title,
			slug: post.slug,
			description: post.excerpt ?? '',
			tags: post.tags ?? [],
			date,
			dateLabel: formatBlogDate(date)
		};
	});

	return { posts };
};

