import Image from 'next/image';
import { ArrowUpRight, Coffee, Mail, Plus } from 'lucide-react';
import { TransitionLink as Link } from '@/components/page-transition';
import { DuckAvatar } from '@/components/duck-avatar';
import { SocialIcon } from '@/components/social-icon';
import { navItems, profile, socialLinks } from '@/lib/config/site';
import styles from './site-footer.module.css';

export function SiteFooter() {
	return (
		<footer className={styles.footer}>
			<section className={styles.invitation} aria-labelledby="footer-invitation-title">
				<div className={styles.avatars}>
					<div className={styles.portrait}>
						<Image src="/documents/profile-2.avif" alt={profile.name} width={88} height={88} />
					</div>
					<Plus size={18} aria-hidden="true" />
					<div className={styles.duckPartner}>
						<div className={styles.duck} aria-hidden="true">
							<DuckAvatar />
						</div>
						<span className={styles.duckSpeech}>You talk. I quack.</span>
					</div>
				</div>
				<span className={styles.status}>
					<span aria-hidden="true" />
					Open For Opportunity
				</span>
				<h2 id="footer-invitation-title">
					Let&apos;s build something
					<br />
					<em>that matters.</em>
				</h2>
				<p>
					Have an idea, a challenge, or a place on your team?
					<br className={styles.desktopBreak} /> Let&apos;s turn it into something useful, together.
				</p>
				<div className={styles.actions}>
					<Link href={profile.contact} className={styles.primary}>
						Let&apos;s talk <ArrowUpRight size={18} aria-hidden="true" />
					</Link>
					<a href={`mailto:${profile.email}`} className={styles.secondary}>
						<Mail size={17} aria-hidden="true" /> Send an email
					</a>
				</div>
			</section>

			<div className={styles.directory}>
				<div className={styles.connect}>
					<h3>Let&apos;s Connect</h3>
					<nav className={styles.socials} aria-label="Footer social links">
						{socialLinks.map((link) => (
							<a
								key={link.icon}
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								data-brand={link.icon}
								aria-label={`${link.label} (opens in a new tab)`}
								title={link.label}
							>
								<SocialIcon icon={link.icon} size={21} branded />
							</a>
						))}
					</nav>
				</div>
				<nav className={styles.quickLinks} aria-label="Footer quick links">
					<h3>Explore</h3>
					<ul>
						{navItems.map((item) => (
							<li key={item.href}>
								<Link href={item.href}>{item.label}</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>

			<div className={styles.signature}>
				<div className={styles.wordmark} aria-hidden="true">
					<svg viewBox="0 -40 1000 300" fill="currentColor" focusable="false">
						<text
							x="500"
							y="260"
							textAnchor="middle"
							textLength="960"
							lengthAdjust="spacingAndGlyphs"
						>
							anwar
						</text>
					</svg>
				</div>
				<div className={styles.copyright}>
					<p className={styles.credit}>
						Built by M. Kaspul Anwar, running on <Coffee size={16} aria-hidden="true" /> coffee.
					</p>
					<p>anwar.page · stable v1.4</p>
				</div>
			</div>
		</footer>
	);
}
