import type { Locale } from '@/content/site';

export const blogPageCopy = {
	seoDescription:
		'Articles by M. Kaspul Anwar on machine learning, data, and cloud infrastructure. Read the full stories on Medium.',
	label: 'The notebook',
	headingLead: 'Things I learned.',
	headingEmphasis: 'Things I wrote down.',
	intro:
		'Notes from my research, projects, and experiments. All full articles live on Medium, where the conversation continues.',
	articlesAriaLabel: 'Articles',
	followMediumLabel: 'Follow on Medium',
	readOnMediumLabel: 'Read on Medium',
	articleSingular: 'article',
	articlePlural: 'articles'
} as const;

export const blogPageCopyByLocale = {
	en: blogPageCopy,
	id: {
		...blogPageCopy,
		label: 'Catatan teknis',
		headingLead: 'Hal yang saya pelajari.',
		headingEmphasis: 'Hal yang saya tuliskan.',
		intro:
			'Catatan dari riset, proyek, dan eksperimen saya. Seluruh artikel lengkap dipublikasikan di Medium.',
		articlesAriaLabel: 'Daftar artikel',
		followMediumLabel: 'Ikuti di Medium',
		readOnMediumLabel: 'Baca di Medium',
		articleSingular: 'artikel',
		articlePlural: 'artikel'
	}
} as const;
