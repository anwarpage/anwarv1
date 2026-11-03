import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { contactChannels, contactPageCopy } from '@/content/contact';
import { profile } from '@/content/site';
import { SocialIcon } from '@/components/ui/social-icon';
import { HomeArtwork } from '@/components/home/home-artwork';
import styles from '@/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'Contact',
	description: contactPageCopy.seoDescription,
	alternates: { canonical: '/contact' }
};

export default function ContactPage() {
	const metaLine = contactPageCopy.metaLine
		.replace('{basedIn}', profile.basedIn)
		.replace('{timezone}', profile.timezone);
	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={`${styles.header} ${styles.contactHeader}`}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>{contactPageCopy.label}</p>
					<h1 className={styles.title}>
						{contactPageCopy.headingLead}
						<br />
						<em>{contactPageCopy.headingEmphasis}</em>
					</h1>
					<p className={styles.intro}>{contactPageCopy.intro}</p>
				</div>
				<div className={`${styles.headerArt} ${styles.contactArt}`}>
					<HomeArtwork kind="contact" />
				</div>
			</header>
			<div className={styles.contactGrid}>
				<section className={styles.emailCard} aria-labelledby="contact-email-title">
					<div className={styles.emailCardBody}>
						<h2 id="contact-email-title">{contactPageCopy.emailCardTitle}</h2>
						<p>{contactPageCopy.emailCardBody}</p>
						<a
							className={`${styles.button} ${styles.buttonLight}`}
							href={`mailto:${profile.email}`}
						>
							{contactPageCopy.writeEmailLabel} <ArrowUpRight size={17} aria-hidden="true" />
						</a>
					</div>
					<div className={styles.emailCardFooter}>
						<p className={styles.meta}>{metaLine}</p>
						<span className={styles.emailAddress}>{profile.email}</span>
					</div>
				</section>
				<div className={styles.contactAside}>
					<nav className={styles.socialList} aria-label={contactPageCopy.socialNavLabel}>
						{contactChannels.map((channel) => (
							<a
								key={channel.icon}
								href={channel.href}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.socialLink}
							>
								<span className={styles.socialMark} data-brand={channel.icon}>
									<SocialIcon icon={channel.icon} size={22} branded />
								</span>
								<div className={styles.socialCopy}>
									<strong>{channel.label}</strong>
									<p>{channel.description}</p>
								</div>
								<span className={styles.socialArrow} aria-hidden="true">
									<ArrowUpRight size={16} />
								</span>
								<span className="sr-only"> (opens in a new tab)</span>
							</a>
						))}
					</nav>
				</div>
			</div>
			<section className={styles.prompt} aria-labelledby="contact-prompt-title">
				<h2 id="contact-prompt-title">{contactPageCopy.promptTitle}</h2>
				<p>{contactPageCopy.promptBody}</p>
			</section>
		</div>
	);
}
