import type { Metadata } from 'next';
import { ArrowUpRight, Mail } from 'lucide-react';
import { contactChannels, contactPageCopy } from '@/lib/content/contact';
import { profile } from '@/lib/config/site';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/brand-icons';

export const metadata: Metadata = { title: 'Contact', description: contactPageCopy.seoDescription };
const icons = { LinkedIn: LinkedInIcon, GitHub: GitHubIcon, Instagram: InstagramIcon };

export default function ContactPage() {
	return (
		<div className="page-shell">
			<header className="page-header">
				<h1>{contactPageCopy.title}</h1>
				<p>{contactPageCopy.heroDescription}</p>
			</header>
			<section className="contact-grid">
				<article className="contact-email">
					<div className="contact-icon">
						<Mail size={24} />
					</div>
					<div>
						<p className="eyebrow">{contactPageCopy.preferredChannelLabel}</p>
						<h2>{contactPageCopy.preferredChannelTitle}</h2>
						<p>{contactPageCopy.preferredChannelDescription}</p>
						<div className="contact-actions">
							<a href={`mailto:${profile.email}`} className="primary-action">
								<Mail size={15} />
								{contactPageCopy.emailButtonLabel}
								<ArrowUpRight size={14} />
							</a>
							<div className="chip-row">
								{contactPageCopy.metaBadges.map((badge) => (
									<span key={badge}>{badge}</span>
								))}
							</div>
						</div>
					</div>
				</article>
				<div className="contact-socials">
					{contactChannels.map((channel) => {
						const Icon = icons[channel.label];
						return (
							<a
								key={channel.label}
								href={channel.href}
								target={channel.external ? '_blank' : undefined}
								rel={channel.external ? 'noopener noreferrer' : undefined}
								className="contact-social"
							>
								<div className="contact-icon">
									<Icon size={20} />
								</div>
								<div>
									<p className="eyebrow">{channel.label}</p>
									<h3>{channel.value}</h3>
									<p>{channel.description}</p>
								</div>
								<ArrowUpRight size={14} className="ml-auto" />
							</a>
						);
					})}
				</div>
			</section>
		</div>
	);
}
