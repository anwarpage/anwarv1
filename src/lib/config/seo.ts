import { shortDescription } from '$lib/content/resume';
import { profile } from '$lib/config/site';

export const siteSeo = {
	siteUrl: 'https://www.anwarz.dev',
	defaultTitle: `${profile.name} - ${profile.role}`,
	description: shortDescription.replace(/\s+/g, ' ').trim(),
	locale: 'en_US',
	image: '/documents/profile-closeup.jpg',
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
	sameAs: [
		'https://github.com/mkaspulanwar',
		'https://linkedin.com/in/mkaspulanwar',
		'https://instagram.com/mkaspulanwar'
	]
} as const;

export function toAbsoluteUrl(path = '/') {
	return new URL(path, siteSeo.siteUrl).toString();
}
