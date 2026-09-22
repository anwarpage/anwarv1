import { profile, socialLinks } from '@/content/site';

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

export const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': `${siteSeo.siteUrl}/#person`,
			name: profile.name,
			givenName: 'Kaspul',
			familyName: 'Anwar',
			alternateName: siteSeo.aliases,
			url: siteSeo.siteUrl,
			image: new URL(siteSeo.image, siteSeo.siteUrl).toString(),
			jobTitle: profile.role,
			email: `mailto:${profile.email}`,
			sameAs: siteSeo.sameAs,
			knowsAbout: [
				'Machine Learning',
				'Data Analytics',
				'Artificial Intelligence',
				'Data Science',
				'Python',
				'TensorFlow'
			]
		},
		{
			'@type': 'WebSite',
			'@id': `${siteSeo.siteUrl}/#website`,
			url: siteSeo.siteUrl,
			name: profile.name,
			alternateName: 'anwar.page',
			inLanguage: 'en',
			publisher: { '@id': `${siteSeo.siteUrl}/#person` }
		}
	]
} as const;
