import type { Locale } from '@/content/site';

export const loadingMessages = [
	'Training the model to blame the dataset…',
	'The neural network is pretending to understand.',
	'Asking the data nicely to become insights.',
	'One more epoch. Famous last words.',
	'Cleaning data that swore it was already clean.',
	'Teaching machines to make confident guesses.',
	'Plot twist: it was data leakage.',
	'Racing the model toward a lower loss…'
] as const;

export const loadingMessagesByLocale: Record<Locale, readonly string[]> = {
	en: loadingMessages,
	id: [
		'Melatih model agar tidak menyalahkan dataset…',
		'Neural network sedang berusaha memahami konteks.',
		'Membujuk data mentah supaya menjadi insight.',
		'Satu epoch lagi. Kalimat legendaris.',
		'Membersihkan data yang katanya sudah bersih.',
		'Mengajari mesin menebak dengan tingkat akurasi tinggi.',
		'Plot twist: ternyata kena data leakage.',
		'Berpacu menuju nilai loss yang lebih rendah…'
	]
};

export const initialLoadingLabel = 'Loading . . .';
