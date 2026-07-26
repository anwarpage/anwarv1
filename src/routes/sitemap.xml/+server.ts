import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { toAbsoluteUrl } from '$lib/config/seo';
import type { RequestHandler } from './$types';

export const prerender = true;

const staticPaths = ['/', '/resume', '/projects', '/blog', '/publications', '/contact'] as const;

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function sitemapEntry(path: string, lastModified?: string) {
	const lastmod = lastModified ? `<lastmod>${escapeXml(lastModified)}</lastmod>` : '';
	return `<url><loc>${escapeXml(toAbsoluteUrl(path))}</loc>${lastmod}</url>`;
}

export const GET: RequestHandler = () => {
	const entries = [
		...staticPaths.map((path) => sitemapEntry(path)),
		...getPublishedProjects().map((project) =>
			sitemapEntry(`/projects/${project.slug}`, project.date)
		),
		...getPublishedBlogPosts().map((post) => sitemapEntry(`/blog/${post.slug}`, post.date))
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...entries,
		'</urlset>'
	].join('');

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=0, s-maxage=3600'
		}
	});
};
