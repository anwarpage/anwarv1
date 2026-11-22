export type Locale = 'en' | 'id';

export const navItems = [
	{ label: 'About', labelId: 'Tentang', href: '/about' },
	{ label: 'Projects', labelId: 'Proyek', href: '/projects' },
	{ label: 'Blog', labelId: 'Blog', href: '/blog' },
	{ label: 'Contact', labelId: 'Kontak', href: '/contact' }
] as const;

export const headerCopy = {
	en: {
		homeAria: 'Go to home',
		primaryNavAria: 'Primary navigation',
		mobileNavAria: 'Mobile navigation',
		dialogAria: 'Site navigation',
		openMenuAria: 'Open menu',
		closeMenuAria: 'Close menu',
		menuLabel: 'Menu',
		closeLabel: 'Close',
		locationAria: 'Location: Indonesia',
		languageGroupAria: 'Language selector'
	},
	id: {
		homeAria: 'Ke halaman utama',
		primaryNavAria: 'Navigasi utama',
		mobileNavAria: 'Navigasi seluler',
		dialogAria: 'Navigasi situs',
		openMenuAria: 'Buka menu',
		closeMenuAria: 'Tutup menu',
		menuLabel: 'Menu',
		closeLabel: 'Tutup',
		locationAria: 'Lokasi: Indonesia',
		languageGroupAria: 'Pemilih bahasa'
	}
} as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'Machine Learning & Data Enthusiast',
	email: 'mkaspulanwar2002@gmail.com',
	photo: '/profile/profile.avif',
	photoSecondary: '/profile/profile-2.avif',
	basedIn: 'Indonesia',
	timezone: 'UTC+8',
	currently: 'Final-Year Information Technology Student',
	languages: 'Indonesian (Native), English (Professional)',
	about: '/about',
	beliefs: '/beliefs',
	contact: '/contact',
	homeHeadline: 'Where Data Becomes Intelligence',
	homeDescription:
		'I combine machine learning, data, and full-stack development to create practical AI applications'
} as const;

export interface SocialLink {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'instagram' | 'youtube' | 'medium';
	external: boolean;
}

export const socialLinks = [
	{
		label: 'GitHub',
		url: 'https://github.com/anwarpage',
		icon: 'github',
		external: true
	},
	{
		label: 'LinkedIn',
		url: 'https://linkedin.com/in/mkaspulanwar',
		icon: 'linkedin',
		external: true
	},
	{
		label: 'Instagram',
		url: 'https://instagram.com/mkaspulanwar',
		icon: 'instagram',
		external: true
	},
	{
		label: 'YouTube',
		url: 'https://www.youtube.com/@mkaspulanwar',
		icon: 'youtube',
		external: true
	},
	{
		label: 'Medium',
		url: 'https://medium.com/@mkaspulanwar',
		icon: 'medium',
		external: true
	}
] as const satisfies readonly SocialLink[];

export const leaveSiteCopyByLocale = {
	en: {
		titleLead: 'Continue to',
		note: 'Opens in a new tab',
		cancel: 'Cancel',
		confirm: 'Continue'
	},
	id: { titleLead: 'Lanjut ke', note: 'Dibuka di tab baru', cancel: 'Batal', confirm: 'Lanjutkan' }
} as const satisfies Record<Locale, Record<string, string>>;
