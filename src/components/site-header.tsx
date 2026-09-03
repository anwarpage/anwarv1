'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navItems, profile } from '@/lib/config/site';

const primaryItems = navItems.filter(({ href }) => href === '/resume' || href === '/projects');

export function SiteHeader() {
	const [open, setOpen] = useState(false);
	const shellRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const closeOutside = (event: PointerEvent) => {
			if (open && event.target instanceof Node && !shellRef.current?.contains(event.target))
				setOpen(false);
		};
		const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
		document.addEventListener('pointerdown', closeOutside);
		window.addEventListener('keydown', closeOnEscape);
		return () => {
			document.removeEventListener('pointerdown', closeOutside);
			window.removeEventListener('keydown', closeOnEscape);
		};
	}, [open]);

	return (
		<header className="site-header sticky z-50">
			<div ref={shellRef} className="navbar-shell">
				<div className="navbar-inner flex items-center gap-6">
					<Link href="/" className="flex h-full min-w-0 items-center" aria-label="Home">
						<Image
							src="/logos/logo_white.avif"
							alt="Anwar"
							width={128}
							height={37}
							style={{ width: 'auto', height: '1.25rem' }}
						/>
					</Link>
					<nav
						aria-label="Primary navigation"
						className="ml-auto hidden h-full items-center gap-6 min-[481px]:flex"
					>
						{primaryItems.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className="navbar-nav-link flex h-full items-center text-[15px] font-medium"
							>
								{item.label}
							</Link>
						))}
					</nav>
					<Link
						href={profile.contact}
						className="navbar-contact-cta hidden items-center gap-2.5 rounded-2xl px-3.5 py-3 text-sm font-semibold min-[481px]:flex"
					>
						<MessageCircle size={17} />
						Contact
					</Link>
					<button
						type="button"
						className="navbar-menu-button ml-auto flex h-10 w-10 items-center justify-center rounded-xl min-[481px]:hidden"
						aria-label={open ? 'Close menu' : 'Open menu'}
						aria-expanded={open}
						aria-controls="mobile-navbar-menu"
						onClick={() => setOpen((value) => !value)}
					>
						{open ? <X size={18} /> : <Menu size={18} />}
					</button>
				</div>
				<div
					id="mobile-navbar-menu"
					className={`mobile-navbar-panel min-[481px]:hidden ${open ? 'mobile-navbar-panel-open' : ''}`}
					aria-hidden={!open}
				>
					<nav className="mobile-navbar-panel-inner py-2">
						{[{ href: '/', label: 'Home' }, ...primaryItems].map((item) => (
							<Link
								key={item.href}
								href={item.href}
								tabIndex={open ? 0 : -1}
								className="mobile-dropdown-link"
								onClick={() => setOpen(false)}
							>
								<span>{item.label}</span>
								<ArrowUpRight size={15} />
							</Link>
						))}
						<Link
							href={profile.contact}
							tabIndex={open ? 0 : -1}
							className="navbar-contact-cta mt-1 flex items-center justify-center gap-2.5 rounded-2xl px-3.5 py-3 text-sm font-semibold"
							onClick={() => setOpen(false)}
						>
							<MessageCircle size={17} />
							Contact
						</Link>
					</nav>
				</div>
			</div>
		</header>
	);
}
