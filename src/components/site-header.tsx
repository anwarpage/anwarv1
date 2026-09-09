'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navItems, profile } from '@/lib/config/site';

const primaryItems = navItems.filter(({ href }) => href !== profile.contact);
const mobileItems = [{ href: '/', label: 'Home' }, ...primaryItems];

function getAriaCurrent(pathname: string, href: string) {
	if (pathname === href) return 'page' as const;
	if (href !== '/' && pathname.startsWith(`${href}/`)) return 'location' as const;
	return undefined;
}

function ProfileAvatar() {
	return <Image src="/documents/profile-2.avif" alt="M. Kaspul Anwar" width={40} height={40} />;
}

function ContactLink({ className, onClick }: { className: string; onClick?: () => void }) {
	return (
		<Link href={profile.contact} className={className} onClick={onClick}>
			<MessageCircle size={17} />
			Contact
		</Link>
	);
}

export function SiteHeader() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const shellRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;

		const previousDocumentOverflow = document.documentElement.style.overflow;
		const previousBodyOverflow = document.body.style.overflow;
		const previousBodyPaddingRight = document.body.style.paddingRight;
		const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
		const bodyPaddingRight = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpen(false);
				return;
			}

			if (event.key !== 'Tab') return;

			const focusableElements = Array.from(
				shellRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
			).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
			const firstElement = focusableElements.at(0);
			const lastElement = focusableElements.at(-1);

			if (!firstElement || !lastElement) return;

			if (event.shiftKey && document.activeElement === firstElement) {
				event.preventDefault();
				lastElement.focus();
			} else if (!event.shiftKey && document.activeElement === lastElement) {
				event.preventDefault();
				firstElement.focus();
			}
		};

		if (scrollbarWidth > 0) {
			document.body.style.paddingRight = `${bodyPaddingRight + scrollbarWidth}px`;
		}
		document.documentElement.style.overflow = 'hidden';
		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			document.documentElement.style.overflow = previousDocumentOverflow;
			document.body.style.overflow = previousBodyOverflow;
			document.body.style.paddingRight = previousBodyPaddingRight;
		};
	}, [open]);

	return (
		<header className={`site-header sticky z-50 ${open ? 'site-header-menu-open' : ''}`}>
			<div
				ref={shellRef}
				className="navbar-shell"
				role={open ? 'dialog' : undefined}
				aria-modal={open || undefined}
				aria-label={open ? 'Site navigation' : undefined}
			>
				<div className="navbar-inner flex items-center gap-4">
					<Link
						href="/"
						className="navbar-avatar-link hidden items-center min-[481px]:flex"
						aria-label="Home"
					>
						<ProfileAvatar />
					</Link>
					<nav
						aria-label="Primary navigation"
						className="ml-auto hidden items-center gap-4 min-[481px]:flex"
					>
						{primaryItems.map((item) => {
							const ariaCurrent = getAriaCurrent(pathname, item.href);
							return (
								<Link
									key={item.href}
									href={item.href}
									aria-current={ariaCurrent}
									className={`navbar-nav-link flex items-center text-[15px] font-medium ${ariaCurrent ? 'navbar-nav-link-active' : ''}`}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>
					<ContactLink className="navbar-contact-cta hidden h-10 items-center gap-2.5 px-3.5 text-sm font-semibold min-[481px]:flex" />
					<button
						type="button"
						className="navbar-menu-button flex items-center justify-center min-[481px]:hidden"
						aria-label={open ? 'Close menu' : 'Open menu'}
						aria-expanded={open}
						aria-controls="mobile-navbar-menu"
						onClick={() => setOpen((value) => !value)}
					>
						{open ? <X size={22} /> : <Menu size={22} />}
					</button>
					<div
						className={`navbar-mobile-actions ml-auto flex items-center min-[481px]:hidden ${open ? 'navbar-mobile-actions-panel' : ''}`}
					>
						<ContactLink
							className="navbar-contact-cta navbar-mobile-contact flex h-10 items-center gap-2.5 px-3.5 text-sm font-semibold"
							onClick={() => setOpen(false)}
						/>
					</div>
				</div>
				<div
					id="mobile-navbar-menu"
					className={`mobile-navbar-panel min-[481px]:hidden ${open ? 'mobile-navbar-panel-open' : ''}`}
					aria-hidden={!open}
				>
					<nav className="mobile-navbar-panel-inner" aria-label="Mobile navigation">
						{mobileItems.map((item, index) => {
							const ariaCurrent = getAriaCurrent(pathname, item.href);
							return (
								<Link
									key={item.href}
									href={item.href}
									tabIndex={open ? 0 : -1}
									aria-current={ariaCurrent}
									className={`mobile-dropdown-link ${ariaCurrent ? 'mobile-dropdown-link-active' : ''}`}
									onClick={() => setOpen(false)}
								>
									<span className="mobile-nav-index" aria-hidden="true">
										{String(index + 1).padStart(2, '0')}
									</span>
									<span className="mobile-nav-label">{item.label}</span>
								</Link>
							);
						})}
					</nav>
				</div>
			</div>
		</header>
	);
}
