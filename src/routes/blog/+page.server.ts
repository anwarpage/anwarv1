import { getPublishedBlogPosts } from '$lib/server/blog-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

/**
 * Selects the featured post based on the `featured: true` frontmatter field.
 *
 * Resolution order:
 * 1. Blog-type posts marked `featured: true` — most recent wins if multiple
 * 2. Any featured post (e.g. a publication) — as a fallback
 * 3. `null` — no featured section rendered when nothing is flagged
 *
 * Authors control which article appears by setting `featured: true` in
 * the post's frontmatter. Date order is only used as a tiebreaker.
 */
function resolveFeaturedPost(posts: ReturnType<typeof getPublishedBlogPosts>) {
	const featuredPosts = posts.filter((post) => post.featured);

	if (featuredPosts.length === 0) return null;

	const blogFeatured = featuredPosts.find((post) => post.type === 'blog');
	return blogFeatured ?? featuredPosts[0];
}

export const load: PageServerLoad = async () => {
	const posts = getPublishedBlogPosts();

	return {
		posts,
		featuredPost: resolveFeaturedPost(posts)
	};
};
