import { Coffee } from 'lucide-react';
import { SocialLinks } from '@/components/social-links';

export function SiteFooter() {
	return (
		<footer className="mx-auto max-w-6xl px-7 pt-6 pb-10 md:px-9 lg:px-10">
			<div className="footer-shell">
				<div className="footer-card-body flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
					<div className="max-w-xl text-center md:text-left">
						<span className="footer-status-badge">Open For Opportunity</span>
						<p className="footer-description">
							Always excited to learn, collaborate, and create impactful AI and data-driven
							solutions. Let&apos;s build something together.
						</p>
					</div>
					<div className="flex shrink-0 flex-col items-center gap-2 md:items-start">
						<h3 className="footer-social-heading">Let&apos;s Connect</h3>
						<SocialLinks
							ariaLabel="Social links"
							className="flex max-w-full flex-wrap justify-center gap-1.5 sm:gap-2.5"
							linkClassName="footer-social-cta"
							iconSize={18}
						/>
					</div>
				</div>
				<div className="footer-brand-wrapper">
					<p className="footer-brand" aria-hidden="true">
						ANWAR
					</p>
				</div>
			</div>
			<div className="footer-bottom-meta">
				<p className="inline-flex items-center gap-1.5">
					Built by M. Kaspul Anwar, running on <Coffee size={14} aria-hidden="true" /> coffee.
				</p>
				<p>anwar.page · stable v1.4</p>
			</div>
		</footer>
	);
}
