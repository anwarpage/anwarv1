'use client';

import { TransitionLink as Link } from '@/components/layout/page-transition';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { headerCopy, navItems, profile, type Locale } from '@/content/site';
import { useLocale } from '@/hooks/use-locale';

const desktopItems = navItems.filter(({ href }) => href !== profile.contact);
const contactItem = navItems.find(({ href }) => href === profile.contact) ?? navItems[3];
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

function LanguageSwitcher({
	locale,
	onSelect,
	ariaLabel,
	className = ''
}: {
	locale: Locale;
	onSelect: (next: Locale) => void;
	ariaLabel: string;
	className?: string;
}) {
	return (
		<div
			role="group"
			aria-label={ariaLabel}
			data-locale={locale}
			className={`header-lang-switcher ${className}`.trim()}
		>
			<span className="header-lang-thumb" aria-hidden="true" />
			<button
				type="button"
				lang="en"
				aria-label="English"
				aria-pressed={locale === 'en'}
				className={`header-lang-option ${locale === 'en' ? 'header-lang-option-active' : ''}`}
				onClick={() => onSelect('en')}
			>
				EN
			</button>
			<button
				type="button"
				lang="id"
				aria-label="Bahasa Indonesia"
				aria-pressed={locale === 'id'}
				className={`header-lang-option ${locale === 'id' ? 'header-lang-option-active' : ''}`}
				onClick={() => onSelect('id')}
			>
				ID
			</button>
		</div>
	);
}

export function SiteHeader() {
	const pathname = usePathname();
	const [locale, setLocale] = useLocale();
	const [open, setOpen] = useState(false);
	const [instantClose, setInstantClose] = useState(false);
	const shellRef = useRef<HTMLDivElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const resetTransitionFrameRef = useRef<number | undefined>(undefined);
	const copy = headerCopy[locale];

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
		const desktopQuery = window.matchMedia('(min-width: 768px)');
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
			<div className="site-header-bar">
				<div
					className="header-location-pill hidden min-[768px]:inline-flex"
					aria-label={copy.locationAria}
				>
					<span className="header-location-pin" aria-hidden="true">
						<MapPin size={14} strokeWidth={2.25} />
					</span>
					<span className="header-location-label">{profile.basedIn}</span>
				</div>

				<div
					ref={shellRef}
					className="navbar-shell"
					style={{ '--scroll-progress': 0 } as React.CSSProperties}
					role={open ? 'dialog' : undefined}
					aria-modal={open || undefined}
					aria-label={open ? copy.dialogAria : undefined}
				>
					<div className="navbar-inner flex items-center">
						<Link
							href="/"
							className="navbar-mobile-home flex items-center justify-center min-[768px]:hidden"
							aria-label={copy.homeAria}
							onClick={() => {
								if (pathname === '/') setOpen(false);
							}}
							onTransitionCovered={closeBehindCurtain}
						>
							<ScrollProgressAvatar alt="" />
						</Link>
						<Link
							href="/"
							className="navbar-avatar-link hidden items-center min-[768px]:flex"
							aria-label={copy.homeAria}
						>
							<ScrollProgressAvatar alt={profile.name} />
						</Link>
						<nav
							aria-label={copy.primaryNavAria}
							className="navbar-primary hidden items-center gap-4 min-[768px]:flex"
						>
							{desktopItems.map((item) => {
								const ariaCurrent = getAriaCurrent(pathname, item.href);
								const itemLabel = locale === 'id' ? item.labelId : item.label;
								return (
									<Link
										key={item.href}
										href={item.href}
										aria-current={ariaCurrent}
										className={`navbar-nav-link flex items-center text-[15px] font-medium ${ariaCurrent ? 'navbar-nav-link-active' : ''}`}
									>
										{itemLabel}
									</Link>
								);
							})}
						</nav>
						<div className="navbar-mobile-actions flex items-center gap-2 min-[768px]:hidden">
							<LanguageSwitcher
								locale={locale}
								onSelect={setLocale}
								ariaLabel={copy.languageGroupAria}
								className="header-lang-switcher-mobile"
							/>
							<button
								ref={menuButtonRef}
								type="button"
								className={`navbar-menu-button flex items-center justify-center ${open ? 'navbar-menu-button-open' : ''}`}
								aria-label={open ? copy.closeMenuAria : copy.openMenuAria}
								aria-expanded={open}
								aria-controls="mobile-navbar-menu"
								onClick={() => setOpen((value) => !value)}
							>
								<span className="navbar-menu-label" aria-hidden="true">
									{open ? copy.closeLabel : copy.menuLabel}
								</span>
								<span className="navbar-menu-icon" aria-hidden="true">
									{open ? <X size={18} strokeWidth={2.25} /> : <Menu size={18} strokeWidth={2.25} />}
								</span>
							</button>
						</div>
						<Link
							href={profile.contact}
							className="navbar-contact-cta hidden h-10 items-center gap-2.5 px-3.5 text-sm font-semibold min-[768px]:flex"
						>
							<MessageCircle size={17} />
							{locale === 'id' ? contactItem.labelId : contactItem.label}
						</Link>
					</div>
					<div
						id="mobile-navbar-menu"
						className={`mobile-navbar-panel min-[768px]:hidden ${open ? 'mobile-navbar-panel-open' : ''} ${instantClose ? 'mobile-navbar-panel-instant' : ''}`}
						aria-hidden={!open}
					>
						<nav className="mobile-navbar-panel-inner" aria-label={copy.mobileNavAria}>
							{mobileItems.map((item, index) => {
								const ariaCurrent = getAriaCurrent(pathname, item.href);
								const itemLabel = locale === 'id' ? item.labelId : item.label;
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
										<span className="mobile-nav-label">{itemLabel}</span>
									</Link>
								);
							})}
						</nav>
					</div>
				</div>

				<LanguageSwitcher
					locale={locale}
					onSelect={setLocale}
					ariaLabel={copy.languageGroupAria}
					className="header-lang-switcher-desktop hidden min-[768px]:inline-grid"
				/>
			</div>
		</header>
	);
}
