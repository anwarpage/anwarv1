'use client';

import { TransitionLink as Link } from '@/components/layout/page-transition';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navItems, profile } from '@/content/site';

const desktopItems = navItems.filter(({ href }) => href !== profile.contact);
const mobileItems = navItems;

function getAriaCurrent(pathname: string, href: string) {
	if (pathname === href) return 'page' as const;
	if (href !== '/' && pathname.startsWith(`${href}/`)) return 'location' as const;
	return undefined;
}

function ScrollProgressAvatar({ alt }: { alt: string }) {
	return (
		<span className="navbar-avatar-progress">
			<svg className="navbar-avatar-progress-ring" viewBox="0 0 44 44" aria-hidden="true">
				<circle className="navbar-avatar-progress-track" cx="22" cy="22" r="20" pathLength="100" />
				<circle className="navbar-avatar-progress-value" cx="22" cy="22" r="20" pathLength="100" />
			</svg>
			<Image src={profile.photoSecondary} alt={alt} width={40} height={40} sizes="40px" />
		</span>
	);
}

export function SiteHeader() {
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [instantClose, setInstantClose] = useState(false);
	const shellRef = useRef<HTMLDivElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const resetTransitionFrameRef = useRef<number | undefined>(undefined);

	const closeBehindCurtain = () => {
		setInstantClose(true);
		setOpen(false);
		cancelAnimationFrame(resetTransitionFrameRef.current ?? 0);
		resetTransitionFrameRef.current = requestAnimationFrame(() => setInstantClose(false));
	};

	useEffect(() => () => cancelAnimationFrame(resetTransitionFrameRef.current ?? 0), []);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpen(false);
				menuButtonRef.current?.focus();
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

		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [open]);

	useEffect(() => {
		const desktopQuery = window.matchMedia('(min-width: 481px)');
		const closeAtDesktopBreakpoint = (event: MediaQueryListEvent) => {
			if (event.matches) setOpen(false);
		};

		desktopQuery.addEventListener('change', closeAtDesktopBreakpoint);
		return () => desktopQuery.removeEventListener('change', closeAtDesktopBreakpoint);
	}, []);

	useEffect(() => {
		let frame: number | undefined;
		let scrollableHeight = 0;

		const measureHeight = () => {
			const root = document.documentElement;
			scrollableHeight = Math.max(0, root.scrollHeight - root.clientHeight);
		};

		const updateProgress = () => {
			frame = undefined;
			const nextProgress =
				scrollableHeight > 0
					? Math.max(0, Math.min(100, (window.scrollY / scrollableHeight) * 100))
					: 0;

			shellRef.current?.style.setProperty('--scroll-progress', nextProgress.toFixed(2));
		};

		const scheduleUpdate = () => {
			if (frame === undefined) frame = requestAnimationFrame(updateProgress);
		};

		const handleResize = () => {
			measureHeight();
			scheduleUpdate();
		};

		measureHeight();
		updateProgress();
		window.addEventListener('scroll', scheduleUpdate, { passive: true });
		window.addEventListener('resize', handleResize, { passive: true });

		const resizeObserver = new ResizeObserver(handleResize);
		resizeObserver.observe(document.body);

		return () => {
			if (frame !== undefined) cancelAnimationFrame(frame);
			window.removeEventListener('scroll', scheduleUpdate);
			window.removeEventListener('resize', handleResize);
			resizeObserver.disconnect();
		};
	}, [pathname]);

	return (
		<header className={`site-header sticky z-50 ${open ? 'site-header-menu-open' : ''}`}>
			<div
				ref={shellRef}
				className="navbar-shell"
				style={{ '--scroll-progress': 0 } as React.CSSProperties}
				role={open ? 'dialog' : undefined}
				aria-modal={open || undefined}
				aria-label={open ? 'Site navigation' : undefined}
			>
				<div className="navbar-inner flex items-center">
					<Link
						href="/"
						className="navbar-mobile-home flex items-center justify-center min-[481px]:hidden"
						aria-label="Go to home"
						onClick={() => {
							if (pathname === '/') setOpen(false);
						}}
						onTransitionCovered={closeBehindCurtain}
					>
						<ScrollProgressAvatar alt="" />
					</Link>
					<Link
						href="/"
						className="navbar-avatar-link hidden items-center min-[481px]:flex"
						aria-label="Home"
					>
						<ScrollProgressAvatar alt="M. Kaspul Anwar" />
					</Link>
					<nav
						aria-label="Primary navigation"
						className="navbar-primary hidden items-center gap-4 min-[481px]:flex"
					>
						{desktopItems.map((item) => {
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
					<button
						ref={menuButtonRef}
						type="button"
						className={`navbar-menu-button flex items-center justify-center min-[481px]:hidden ${open ? 'navbar-menu-button-open' : ''}`}
						aria-label={open ? 'Close menu' : 'Open menu'}
						aria-expanded={open}
						aria-controls="mobile-navbar-menu"
						onClick={() => setOpen((value) => !value)}
					>
						<span className="navbar-menu-label" aria-hidden="true">
							{open ? 'Close' : 'Menu'}
						</span>
						<span className="navbar-menu-icon" aria-hidden="true">
							{open ? <X size={18} strokeWidth={2.25} /> : <Menu size={18} strokeWidth={2.25} />}
						</span>
					</button>
					<Link
						href={profile.contact}
						className="navbar-contact-cta hidden h-10 items-center gap-2.5 px-3.5 text-sm font-semibold min-[481px]:flex"
					>
						<MessageCircle size={17} />
						Contact
					</Link>
				</div>
				<div
					id="mobile-navbar-menu"
					className={`mobile-navbar-panel min-[481px]:hidden ${open ? 'mobile-navbar-panel-open' : ''} ${instantClose ? 'mobile-navbar-panel-instant' : ''}`}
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
									onClick={() => {
										if (pathname === item.href) setOpen(false);
									}}
									onTransitionCovered={closeBehindCurtain}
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
