import type { Locale } from '@/content/site';

export interface BeliefGroup {
	id: string;
	title: string;
	points: readonly string[];
}

export const beliefsPageCopy = {
	seoTitle: 'Things I Believe',
	seoDescription: 'Values and principles M. Kaspul Anwar believes in.',
	label: 'Things I believe',
	headingLead: 'Things I',
	headingEmphasis: 'believe.',
	intro:
		'Notes on the values I try to live and work by. Updated whenever I learn something worth keeping.',
	backToAboutLabel: 'Back to About',
	listAriaLabel: 'Things I believe',
	duckNote: 'Still adding to this list as I learn.'
} as const;

export const beliefsPageCopyByLocale = {
	en: beliefsPageCopy,
	id: {
		...beliefsPageCopy,
		label: 'Hal yang saya yakini',
		headingLead: 'Hal yang',
		headingEmphasis: 'saya yakini.',
		intro:
			'Catatan tentang nilai yang saya pegang dalam hidup dan berkarya. Terus diperbarui setiap ada renungan baru.',
		backToAboutLabel: 'Kembali ke Tentang',
		listAriaLabel: 'Hal yang saya yakini',
		duckNote: 'Daftar ini masih terus bertambah seiring saya belajar.'
	}
} as const;

export const beliefsByLocale: Record<Locale, readonly BeliefGroup[]> = {
	en: [
		{
			id: 'god',
			title: 'I believe in God',
			points: [
				'He is the one who approves and determines the path we choose.',
				'Plan carefully and give your best effort, then leave the outcome to Him.',
				'Closed doors and slow seasons usually make sense later.',
				'Gratitude keeps ambition in check.'
			]
		},
		{
			id: 'perseverance',
			title: 'Perseverance',
			points: [
				'Showing up on ordinary days beats bursts of motivation.',
				'Hard problems rarely open up on the first try.',
				'Small progress kept up for months beats one intense weekend.',
				'Falling short is feedback. Quitting is the only real stop.'
			]
		},
		{
			id: 'genuine',
			title: 'Be genuine',
			points: [
				'Be honest about what you know and what you do not know yet.',
				'Build things because you actually care about them, not to look smart online.',
				'Sincerity lasts longer than any image you try to maintain.',
				'Treat people with the same respect regardless of title or status.'
			]
		},
		{
			id: 'learning',
			title: 'Stay a student',
			points: [
				'Curiosity opens more doors than credentials.',
				'Learn fundamentals well. Tools change, basic principles stick around.',
				'Trying to explain something is the fastest way to see what you missed.'
			]
		},
		{
			id: 'craft',
			title: 'Useful beats clever',
			points: [
				'Start with the actual problem before picking a complex model or stack.',
				'A simple tool someone uses every day beats an impressive demo nobody touches.',
				'Small details matter. People can tell when something was rushed.'
			]
		},
		{
			id: 'thinking',
			title: 'Test your assumptions',
			points: [
				'Measure before guessing, and accept it when the data proves you wrong.',
				'Writing things down exposes weak ideas quickly.',
				'Change your mind when better evidence shows up.'
			]
		},
		{
			id: 'focus',
			title: 'Protect your focus',
			points: [
				'Doing fewer things well beats chasing everything half-heartedly.',
				'Quiet, uninterrupted time produces work that busyness never will.',
				'Leave room to pause and reflect, not just produce.'
			]
		},
		{
			id: 'people',
			title: 'Share what you learn',
			points: [
				'Write down notes and share them openly. Knowledge grows when passed along.',
				'Listen to understand before rushing to reply.',
				'Spend time with people who keep you honest and grounded.'
			]
		}
	],
	id: [
		{
			id: 'god',
			title: 'Saya percaya kepada Tuhan',
			points: [
				'Dialah yang menyetujui dan menentukan jalan yang kita pilih.',
				'Rencanakan dengan baik dan berikan ikhtiar terbaik, lalu serahkan hasilnya kepada-Nya.',
				'Pintu yang tertutup dan fase yang lambat biasanya baru terasa maksudnya belakangan.',
				'Rasa syukur menjaga ambisi tetap di tempatnya.'
			]
		},
		{
			id: 'perseverance',
			title: 'Perseverance',
			points: [
				'Tetap hadir di hari-hari biasa jauh lebih berarti daripada semangat yang meledak sesaat.',
				'Masalah sulit jarang terbuka di percobaan pertama.',
				'Kemajuan kecil yang dijaga berbulan-bulan mengalahkan satu akhir pekan yang penuh lembur.',
				'Gagal itu cuma umpan balik. Berhenti adalah satu-satunya titik akhir.'
			]
		},
		{
			id: 'genuine',
			title: 'Genuine',
			points: [
				'Jujur tentang apa yang sudah dipahami dan apa yang belum diketahui.',
				'Bangun sesuatu karena memang peduli, bukan supaya terlihat pintar di internet.',
				'Ketulusan bertahan jauh lebih lama daripada pencitraan apa pun.',
				'Perlakukan orang lain dengan hormat yang sama, tanpa melihat jabatan atau status.'
			]
		},
		{
			id: 'learning',
			title: 'Tetap menjadi pembelajar',
			points: [
				'Rasa ingin tahu membuka lebih banyak pintu daripada sekadar gelar.',
				'Pahami dasar-dasarnya dengan kuat. Tools berganti, prinsip dasar bertahan lama.',
				'Mencoba menjelaskan sesuatu adalah cara tercepat tahu bagian mana yang belum paham.'
			]
		},
		{
			id: 'craft',
			title: 'Bermanfaat lebih penting dari sekadar canggih',
			points: [
				'Pahami dulu masalah nyatanya sebelum memilih model atau teknologi yang rumit.',
				'Alat sederhana yang benar-benar dipakai jauh lebih berguna daripada demo megah yang tidak disentuh.',
				'Detail kecil itu terasa. Orang bisa melihat mana yang dikerjakan dengan sungguh-sungguh dan mana yang asal jadi.'
			]
		},
		{
			id: 'thinking',
			title: 'Uji asumsi sendiri',
			points: [
				'Ukur dulu sebelum menebak, dan terima saat data membuktikan kita keliru.',
				'Menulis memaksa ide yang lemah cepat terlihat.',
				'Berani mengubah pendapat ketika ada bukti yang lebih jujur.'
			]
		},
		{
			id: 'focus',
			title: 'Jaga fokus',
			points: [
				'Mengerjakan lebih sedikit hal dengan tuntas lebih baik daripada mengejar semuanya setengah hati.',
				'Waktu tenang tanpa gangguan menghasilkan karya yang tidak bisa lahir dari sekadar sibuk.',
				'Sisihkan waktu untuk diam dan merenung, bukan hanya terus bekerja.'
			]
		},
		{
			id: 'people',
			title: 'Bagikan apa yang dipelajari',
			points: [
				'Catat dan bagikan ilmu secara terbuka. Pemahaman justru bertambah saat dibagikan.',
				'Dengarkan untuk memahami dulu sebelum buru-buru menjawab.',
				'Berteman dengan orang-orang yang membuat kita tetap jujur dan membumi.'
			]
		}
	]
};
