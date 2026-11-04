import { socialLinks, type Locale } from '@/content/site';

export const contactPageCopy = {
	seoDescription:
		'Contact M. Kaspul Anwar for AI engineering, machine learning, and data science opportunities.',
	label: 'Contact',
	headingLead: 'Good things start',
	headingEmphasis: 'with a hello.',
	intro:
		"Have a project in mind, a question about my work, or an opportunity to share? I'd love to hear what you're thinking.",
	emailCardTitle: 'Straight to my inbox.',
	emailCardBody:
		"A little context goes a long way. Tell me about your idea, your team, or the problem you're working on.",
	writeEmailLabel: 'Write an email',
	metaLine: 'Based in {basedIn} · {timezone}',
	socialNavLabel: 'Other ways to connect',
	promptTitle: 'Not sure where to start?',
	promptBody:
		'A simple hello is welcome. For collaborations, a few lines about your goal, timeline, and how I could help are a great starting point.'
} as const;

export const contactPageCopyByLocale = {
	en: contactPageCopy,
	id: {
		...contactPageCopy,
		label: 'Kontak',
		headingLead: 'Kolaborasi yang baik',
		headingEmphasis: 'dimulai dari sapaan.',
		intro:
			'Punya ide proyek, pertanyaan seputar karya saya, atau peluang kolaborasi? Saya sangat terbuka untuk berdiskusi.',
		emailCardTitle: 'Langsung ke inbox saya.',
		emailCardBody:
			'Sedikit konteks akan sangat membantu. Ceritakan singkat tentang ide, tim, atau masalah teknis yang sedang Anda kerjakan.',
		writeEmailLabel: 'Kirim email',
		metaLine: 'Berdomisili di {basedIn} · {timezone}',
		socialNavLabel: 'Kanal lainnya untuk terhubung',
		promptTitle: 'Bingung mulai dari mana?',
		promptBody:
			'Sapaan singkat saja sudah cukup. Untuk kolaborasi proyek atau rekrutmen, Anda bisa menyertakan tujuan, estimasi waktu, dan peran yang dibutuhkan.'
	}
} as const;

const descriptionsByLocale = {
	en: {
		linkedin: 'Talk opportunities and connect professionally.',
		github: 'Explore my code and ongoing experiments.',
		instagram: 'Say hello beyond the code.'
	},
	id: {
		linkedin: 'Diskusi peluang karier dan koneksi profesional.',
		github: 'Lihat repositori kode dan eksperimen saya.',
		instagram: 'Sapa saya di luar aktivitas ngoding.'
	}
} as const;

export function getContactChannels(locale: Locale = 'en') {
	const descriptions = descriptionsByLocale[locale];
	return socialLinks
		.filter(
			(link) => link.icon === 'linkedin' || link.icon === 'github' || link.icon === 'instagram'
		)
		.map((link) => ({
			label: link.label,
			icon: link.icon,
			href: link.url,
			description: descriptions[link.icon as keyof typeof descriptions]
		}));
}

export const contactChannels = getContactChannels('en');
