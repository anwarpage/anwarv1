import type { MetadataRoute } from 'next';
import { navItems } from '@/content/site';
import { siteSeo } from '@/content/seo';
import { getPublishedProjectEntries } from '@/lib/projects-content';

export default function sitemap(): MetadataRoute.Sitemap {
	const staticRoutes = ['', ...navItems.map((item) => item.href), '/beliefs'];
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
		}))
	];
}
