import type { Locale } from '@/content/site';

export const footerCopy = {
	status: 'Open For Opportunity',
	duckSpeech: '200 OK. Say hello.',
	invitationTitleLead: "Let's build something",
	invitationTitleEmphasis: 'that matters.',
	invitationBodyFirst: 'Have an idea, a challenge, or a place on your team?',
	invitationBodySecond: "Let's turn it into something useful, together.",
	ctaLabel: "Let's talk",
	emailCtaLabel: 'Send an email',
	connectTitle: "Let's Connect",
	exploreTitle: 'Explore',
	creditLead: 'Built by {name}, running on',
	creditTail: 'coffee.',
	versionPrefix: 'anwar.page · stable v'
} as const;

export const footerCopyByLocale = {
	en: footerCopy,
	id: {
		status: 'Open For Opportunity',
		duckSpeech: '200 OK. Sapa saja.',
		invitationTitleLead: 'Mari bangun sesuatu',
		invitationTitleEmphasis: 'yang berdampak.',
		invitationBodyFirst: 'Punya ide proyek, tantangan teknis, atau posisi di tim Anda?',
		invitationBodySecond: 'Mari wujudkan menjadi solusi yang bermanfaat bersama.',
		ctaLabel: 'Mari berdiskusi',
		emailCtaLabel: 'Kirim email',
		connectTitle: 'Terhubung',
		exploreTitle: 'Eksplorasi',
		creditLead: 'Dibangun oleh {name}, ditenagai',
		creditTail: 'kopi.',
		versionPrefix: 'anwar.page · stable v'
	}
} as const;
