import Image from 'next/image';
import { ArrowUpRight, Coffee, Mail, Plus } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { DuckSticker } from '@/components/ui/duck-sticker';
import { SocialIcon } from '@/components/ui/social-icon';
import { navItems, profile, socialLinks } from '@/content/site';
import { footerCopy } from '@/content/footer';
import { getSiteVersion } from '@/lib/site-version';
import styles from './site-footer.module.css';

export function SiteFooter() {
	return (
		<footer className={styles.footer}>
			<section className={styles.invitation} aria-labelledby="footer-invitation-title">
				<div className={styles.avatars}>
					<div className={styles.portrait}>
						<Image src={profile.photoSecondary} alt={profile.name} width={88} height={88} />
					</div>
					<Plus size={18} aria-hidden="true" />
					<div className={styles.duckPartner}>
						<div className={styles.duck}>
							<DuckSticker mood="wink" motion="quack" />
						</div>
						<span className={styles.duckSpeech}>{footerCopy.duckSpeech}</span>
					</div>
				</div>
				<span className={styles.status}>
					<span aria-hidden="true" />
					{footerCopy.status}
				</span>
				<h2 id="footer-invitation-title">
					{footerCopy.invitationTitleLead}
					<br />
					<em>{footerCopy.invitationTitleEmphasis}</em>
				</h2>
				<p>
					{footerCopy.invitationBodyFirst}
					<br className={styles.desktopBreak} /> {footerCopy.invitationBodySecond}
				</p>
				<div className={styles.actions}>
					<Link href={profile.contact} className={styles.primary}>
						{footerCopy.ctaLabel} <ArrowUpRight size={18} aria-hidden="true" />
					</Link>
					<a href={`mailto:${profile.email}`} className={styles.secondary}>
						<Mail size={17} aria-hidden="true" /> {footerCopy.emailCtaLabel}
					</a>
				</div>
			</section>

			<div className={styles.directory}>
				<div className={styles.connect}>
					<h3>{footerCopy.connectTitle}</h3>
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
					<h3>{footerCopy.exploreTitle}</h3>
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
						{footerCopy.creditLead.replace('{name}', profile.name)}{' '}
						<Coffee size={16} aria-hidden="true" /> {footerCopy.creditTail}
					</p>
					<p>
						{footerCopy.versionPrefix}
						{getSiteVersion()}
					</p>
				</div>
			</div>
		</footer>
	);
}
