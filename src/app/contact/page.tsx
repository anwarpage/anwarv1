import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { contactPageCopy, contactPageCopyByLocale, getContactChannels } from '@/content/contact';
import { profile } from '@/content/site';
import { SocialIcon } from '@/components/ui/social-icon';
import { HomeArtwork } from '@/components/home/home-artwork';
import { LocaleText } from '@/hooks/use-locale';
import styles from '@/styles/interior.module.css';
import { ConfirmLink } from '@/components/ui/confirm-link';

export const metadata: Metadata = {
	title: 'Contact',
	description: contactPageCopy.seoDescription,
	alternates: { canonical: '/contact' }
};

export default function ContactPage() {
	const en = contactPageCopyByLocale.en;
	const id = contactPageCopyByLocale.id;
	const metaLineEn = en.metaLine
		.replace('{basedIn}', profile.basedIn)
		.replace('{timezone}', profile.timezone);
	const metaLineId = id.metaLine
		.replace('{basedIn}', profile.basedIn)
		.replace('{timezone}', profile.timezone);
	const channelsEn = getContactChannels('en');
	const channelsId = getContactChannels('id');

	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={`${styles.header} ${styles.contactHeader}`}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>
						<LocaleText en={en.label} id={id.label} />
					</p>
					<h1 className={styles.title}>
						<LocaleText en={en.headingLead} id={id.headingLead} />
						<br />
						<em>
							<LocaleText en={en.headingEmphasis} id={id.headingEmphasis} />
						</em>
					</h1>
					<p className={styles.intro}>
						<LocaleText en={en.intro} id={id.intro} />
					</p>
				</div>
				<div className={`${styles.headerArt} ${styles.contactArt}`}>
					<HomeArtwork kind="contact" />
				</div>
			</header>
			<div className={styles.contactGrid}>
				<section className={styles.emailCard} aria-labelledby="contact-email-title">
					<div className={styles.emailCardBody}>
						<h2 id="contact-email-title">
							<LocaleText en={en.emailCardTitle} id={id.emailCardTitle} />
						</h2>
						<p>
							<LocaleText en={en.emailCardBody} id={id.emailCardBody} />
						</p>
						<a
							className={`${styles.button} ${styles.buttonLight}`}
							href={`mailto:${profile.email}`}
						>
							<LocaleText en={en.writeEmailLabel} id={id.writeEmailLabel} />{' '}
							<ArrowUpRight size={17} aria-hidden="true" />
						</a>
					</div>
					<div className={styles.emailCardFooter}>
						<p className={styles.meta}>
							<LocaleText en={metaLineEn} id={metaLineId} />
						</p>
						<span className={styles.emailAddress}>{profile.email}</span>
					</div>
				</section>
				<div className={styles.contactAside}>
					<nav className={styles.socialList} aria-label={contactPageCopy.socialNavLabel}>
						{channelsEn.map((channel, index) => (
							<ConfirmLink
								key={channel.icon}
								href={channel.href}
								label={channel.label}
								className={styles.socialLink}
							>
								<span className={styles.socialMark} data-brand={channel.icon}>
									<SocialIcon icon={channel.icon} size={22} branded />
								</span>
								<div className={styles.socialCopy}>
									<strong>{channel.label}</strong>
									<p>
										<LocaleText
											en={channel.description}
											id={channelsId[index]?.description ?? channel.description}
										/>
									</p>
								</div>
								<span className={styles.socialArrow} aria-hidden="true">
									<ArrowUpRight size={16} />
								</span>
								<span className="sr-only"> (opens in a new tab)</span>
							</ConfirmLink>
						))}
					</nav>
				</div>
			</div>
			<section className={styles.prompt} aria-labelledby="contact-prompt-title">
				<h2 id="contact-prompt-title">
					<LocaleText en={en.promptTitle} id={id.promptTitle} />
				</h2>
				<p>
					<LocaleText en={en.promptBody} id={id.promptBody} />
				</p>
			</section>
		</div>
	);
}
