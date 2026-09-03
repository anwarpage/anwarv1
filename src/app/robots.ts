import type { MetadataRoute } from 'next';
import { siteSeo } from '@/lib/config/seo';

export default function robots(): MetadataRoute.Robots {
	return { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteSeo.siteUrl}/sitemap.xml` };
}
