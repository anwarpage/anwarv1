import type { MetadataRoute } from 'next';
import { siteSeo } from '@/lib/config/seo';
import { getPublishedBlogPostEntries } from '@/lib/server/blog-content';
import { getPublishedProjectEntries } from '@/lib/server/projects-content';

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = ['', '/resume', '/projects', '/blog', '/contact'];
	return [
		...staticRoutes.map((route) => ({
			url: `${siteSeo.siteUrl}${route}`,
			changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
			priority: route === '' ? 1 : 0.8
		})),
		...getPublishedProjectEntries().map(({ slug }) => ({
			url: `${siteSeo.siteUrl}/projects/${slug}`,
			changeFrequency: 'monthly' as const,
			priority: 0.7
		})),
		...getPublishedBlogPostEntries().map(({ slug }) => ({
			url: `${siteSeo.siteUrl}/blog/${slug}`,
			changeFrequency: 'monthly' as const,
			priority: 0.7
		}))
	];
}
