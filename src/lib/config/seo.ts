import { profile, socialLinks } from '@/lib/config/site';

export const siteSeo = {
	siteUrl: 'https://anwar.page',
	defaultTitle: `${profile.name} - ${profile.role}`,
	description:
		'Personal website of M. Kaspul Anwar featuring machine learning projects, AI applications, technical writing, and professional experience.',
	locale: 'en_US',
	image: '/documents/profile.avif',
	imageWidth: 671,
	imageHeight: 671,
	aliases: [
		'M. Kaspul Anwar',
		'Kaspul Anwar',
		'M Kaspul Anwar',
		'Muhammad Kaspul Anwar',
		'Kaspul',
		'Anwar'
	],
	sameAs: socialLinks.filter((link) => link.external).map((link) => link.url)
} as const;
