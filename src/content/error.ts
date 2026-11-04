import type { Locale } from '@/content/site';

export const errorCopy = {
	eyebrow: 'Something went wrong',
	title: 'Unable to load this page',
	description: 'Please try again. If the problem continues, return to the home page.',
	retryLabel: 'Try again'
} as const;

export const errorCopyByLocale = {
	en: errorCopy,
	id: {
		eyebrow: 'Terjadi kendala teknis',
		title: 'Gagal memuat halaman ini',
		description: 'Silakan coba lagi. Jika kendala berlanjut, kembali ke halaman utama.',
		retryLabel: 'Coba lagi'
	}
} as const;
