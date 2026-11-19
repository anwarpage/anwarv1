import type { SocialLink } from '@/content/site';

type BrandIcon = SocialLink['icon'];

const HOST_ICONS: Record<string, BrandIcon> = {
	'github.com': 'github',
	'medium.com': 'medium',
	'linkedin.com': 'linkedin',
	'instagram.com': 'instagram',
	'youtube.com': 'youtube',
	'youtu.be': 'youtube'
};

/**
 * Display parts for an absolute http(s) URL, or null for anything that should
 * stay a normal link (internal paths, mailto:, tel:, #, malformed values).
 */
export function parseExternalUrl(href: string) {
	try {
		const url = new URL(href);
		if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
		const domain = url.hostname.replace(/^www\./, '');
		return {
			domain,
			path: `${domain}${url.pathname}`.replace(/\/$/, ''),
			icon: HOST_ICONS[domain] ?? HOST_ICONS[domain.split('.').slice(-2).join('.')]
		};
	} catch {
		return null;
	}
}
