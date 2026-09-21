import type { Metadata } from 'next';
import { ArrowUpRight, Mail } from 'lucide-react';
import { contactChannels, contactPageCopy } from '@/lib/content/contact';
import { profile } from '@/lib/config/site';
import { SocialIcon } from '@/components/social-icon';
import { DuckAvatar } from '@/components/duck-avatar';
import styles from '@/components/interior.module.css';

export const metadata: Metadata = { title: 'Contact', description: contactPageCopy.seoDescription };

export default function ContactPage() {
	return (
		<div className={styles.page}>
			<header className={styles.contactHeader}>
				<p className={styles.label}>Contact</p>
				<h1 className={styles.title}>
					Good things start
					<br />
					<em>with a hello.</em>
				</h1>
				<p className={styles.intro}>
					Have a project in mind, a question about my work, or an opportunity to share? I&apos;d
					love to hear what you&apos;re thinking.
				</p>
			</header>
			<div className={styles.contactGrid}>
				<section className={styles.emailCard} aria-labelledby="contact-email-title">
					<Mail size={30} aria-hidden="true" />
					<h2 id="contact-email-title">Straight to my inbox.</h2>
					<p>
						A little context goes a long way. Tell me about your idea, your team, or the problem
						you&apos;re working on.
					</p>
					<a className={styles.email} href={`mailto:${profile.email}`}>
						{profile.email.split('@')[0]}
						<wbr />@{profile.email.split('@')[1]}
					</a>
					<a className={`${styles.button} ${styles.buttonLight}`} href={`mailto:${profile.email}`}>
						Write an email <ArrowUpRight size={17} aria-hidden="true" />
					</a>
					<p className={styles.meta}>Based in Indonesia · UTC+8</p>
				</section>
				<div className={styles.contactAside}>
					<div className={styles.duckCard}>
						<span aria-hidden="true">
							<DuckAvatar />
						</span>
						<p>
							No chatbot here.
							<br />
							Just me. And a duck with opinions.
						</p>
					</div>
					<nav className={styles.socialList} aria-label="Other ways to connect">
						{contactChannels.map((channel) => (
							<a
								key={channel.icon}
								href={channel.href}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.socialLink}
							>
								<span className={styles.socialMark} data-brand={channel.icon}>
									<SocialIcon icon={channel.icon} size={24} branded />
								</span>
								<div>
									<strong>{channel.label}</strong>
									<p>{channel.description}</p>
								</div>
								<ArrowUpRight size={17} aria-hidden="true" />
								<span className="sr-only"> (opens in a new tab)</span>
							</a>
						))}
					</nav>
				</div>
			</div>
			<section className={styles.prompt}>
				<h2>Not sure where to start?</h2>
				<p>
					A simple hello is welcome. For collaborations, a few lines about your goal, timeline, and
					how I could help are a great starting point.
				</p>
			</section>
		</div>
	);
}
