'use client';

import Image from 'next/image';
import { ArrowUpRight, Coffee, Mail, Plus } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { DuckSticker } from '@/components/ui/duck-sticker';
import { SocialIcon } from '@/components/ui/social-icon';
import { navItems, profile, socialLinks } from '@/content/site';
import { footerCopyByLocale } from '@/content/footer';
import { useLocale } from '@/hooks/use-locale';
import styles from './site-footer.module.css';
import { ConfirmLink } from '@/components/ui/confirm-link';

export function SiteFooter({ version }: { version: string }) {
	const [locale] = useLocale();
	const copy = footerCopyByLocale[locale];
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
						<span className={styles.duckSpeech}>{copy.duckSpeech}</span>
					</div>
				</div>
				<span className={styles.status}>
					<span aria-hidden="true" />
					{copy.status}
				</span>
				<h2 id="footer-invitation-title">
					{copy.invitationTitleLead}
					<br />
					<em>{copy.invitationTitleEmphasis}</em>
				</h2>
				<p>
					{copy.invitationBodyFirst}
					<br className={styles.desktopBreak} /> {copy.invitationBodySecond}
				</p>
				<div className={styles.actions}>
					<Link href={profile.contact} className={styles.primary}>
						{copy.ctaLabel} <ArrowUpRight size={18} aria-hidden="true" />
					</Link>
					<a href={`mailto:${profile.email}`} className={styles.secondary}>
						<Mail size={17} aria-hidden="true" /> {copy.emailCtaLabel}
					</a>
				</div>
			</section>

			<div className={styles.directory}>
				<div className={styles.connect}>
					<h3>{copy.connectTitle}</h3>
					<nav className={styles.socials} aria-label="Footer social links">
						{socialLinks.map((link) => (
							<ConfirmLink
								key={link.icon}
								href={link.url}
								label={link.label}
								data-brand={link.icon}
								aria-label={`${link.label} (opens in a new tab)`}
								title={link.label}
							>
								<SocialIcon icon={link.icon} size={21} branded />
							</ConfirmLink>
						))}
					</nav>
				</div>
				<nav className={styles.quickLinks} aria-label="Footer quick links">
					<h3>{copy.exploreTitle}</h3>
					<ul>
						{navItems.map((item) => (
							<li key={item.href}>
								<Link href={item.href}>{locale === 'id' ? item.labelId : item.label}</Link>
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
						{copy.creditLead.replace('{name}', profile.name)}{' '}
						<Coffee size={16} aria-hidden="true" /> {copy.creditTail}
					</p>
					<p>
						{copy.versionPrefix}
						{version}
					</p>
				</div>
			</div>
		</footer>
	);
}
