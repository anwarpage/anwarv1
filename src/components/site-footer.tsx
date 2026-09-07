import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { profile } from '@/lib/config/site';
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
				<p>© 2026 {profile.name}. All rights reserved.</p>
				<p className="inline-flex items-center gap-1.5">
					Made with <Heart size={14} fill="currentColor" className="text-red-400" /> using{' '}
					<Image
						src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
						alt=""
						width={14}
						height={14}
						unoptimized
						className="h-3.5 w-3.5"
					/>
					<Link href="https://nextjs.org/" target="_blank">
						Next.js.
					</Link>
				</p>
			</div>
		</footer>
	);
}
