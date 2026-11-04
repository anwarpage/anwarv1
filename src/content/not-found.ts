import type { Locale } from '@/content/site';

export const notFoundCopy = {
	speech: 'Works on my machine.',
	caption: 'ERR_PAGE_NOT_FOUND · no cactuses jumped',
	statusCode: '404',
	statusLabel: 'Page not found',
	titleLead: 'Even the dino',
	titleEmphasis: 'is offline.',
	description:
		'This page doesn’t exist, or it may have moved. Try heading back home before the connection times out.',
	backHomeLabel: 'Back to home',
	exploreLabel: 'Explore projects',
	footnote: 'The rest of the site is just one click away.'
} as const;

export const notFoundCopyByLocale = {
	en: notFoundCopy,
	id: {
		speech: 'Works on my machine.',
		caption: 'ERR_PAGE_NOT_FOUND · belum sempat lompat kaktus',
		statusCode: '404',
		statusLabel: 'Halaman tidak ditemukan',
		titleLead: 'Bahkan dinonya',
		titleEmphasis: 'sedang offline.',
		description:
			'Halaman ini tidak ditemukan atau sudah berpindah alamat. Silakan kembali ke halaman utama.',
		backHomeLabel: 'Kembali ke beranda',
		exploreLabel: 'Lihat proyek',
		footnote: 'Halaman lainnya tetap dapat diakses dengan satu klik.'
	}
} as const;
