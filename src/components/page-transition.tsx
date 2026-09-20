'use client';

import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useLayoutEffect,
	useRef,
	useTransition,
	type ComponentPropsWithoutRef,
	type ReactNode
} from 'react';

type Navigate = (
	href: string,
	options: { replace?: boolean; scroll?: boolean; onCovered?: () => void }
) => boolean;
const TransitionContext = createContext<Navigate | null>(null);
const EASING = 'cubic-bezier(0.76, 0, 0.24, 1)';

export function PageTransitionProvider({ children }: { children: ReactNode }) {
	const router = useRouter();
	const pathname = usePathname();
	const [pending, startTransition] = useTransition();
	const overlayRef = useRef<HTMLDivElement>(null);
	const panelsRef = useRef<(HTMLSpanElement | null)[]>([]);
	const activeRef = useRef(false);
	const awaitingRouteRef = useRef(false);
	const animationsRef = useRef<Animation[]>([]);
	const recoveryTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const generationRef = useRef(0);
	const contentRef = useRef<HTMLElement | null>(null);
	const ownsInertRef = useRef(false);
	const mountedRef = useRef(false);

	const reset = useCallback(() => {
		generationRef.current += 1;
		clearTimeout(recoveryTimerRef.current);
		animationsRef.current.forEach((animation) => animation.cancel());
		animationsRef.current = [];
		if (overlayRef.current) overlayRef.current.hidden = true;
		if (ownsInertRef.current) contentRef.current?.removeAttribute('inert');
		ownsInertRef.current = false;
		activeRef.current = false;
		awaitingRouteRef.current = false;
	}, []);

	const animate = useCallback(async (closing: boolean) => {
		animationsRef.current.forEach((animation) => animation.cancel());
		animationsRef.current = panelsRef.current.flatMap((panel, index) => {
			if (!panel) return [];
			const outside = `translateX(${index === 0 ? '-100%' : '100%'})`;
			return panel.animate(
				[
					{ transform: closing ? outside : 'translateX(0)' },
					{ transform: closing ? 'translateX(0)' : outside }
				],
				{ duration: closing ? 420 : 620, easing: EASING, fill: 'forwards' }
			);
		});
		await Promise.allSettled(animationsRef.current.map((animation) => animation.finished));
	}, []);

	const reveal = useCallback(async () => {
		if (!awaitingRouteRef.current) return;
		awaitingRouteRef.current = false;
		clearTimeout(recoveryTimerRef.current);
		const generation = generationRef.current;
		await animate(false);
		if (generation === generationRef.current) {
			reset();
			const main = document.querySelector('main');
			main?.focus({ preventScroll: true });
		}
	}, [animate, reset]);

	// The persistent layout keeps the closed curtain above the route while Next commits it.
	useLayoutEffect(() => {
		if (awaitingRouteRef.current) void reveal();
		else if (activeRef.current) reset();
	}, [pathname, reset, reveal]);

	// Also release on cancelled navigation or a route that resolves without a pathname change.
	useEffect(() => {
		if (!pending && awaitingRouteRef.current) void reveal();
	}, [pending, reveal]);

	useEffect(() => {
		mountedRef.current = true;
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const handleMotionChange = () => {
			if (!motion.matches || !activeRef.current) return;
			if (awaitingRouteRef.current) reset();
			else animationsRef.current.forEach((animation) => animation.finish());
		};
		motion.addEventListener('change', handleMotionChange);
		return () => {
			mountedRef.current = false;
			motion.removeEventListener('change', handleMotionChange);
			reset();
		};
	}, [reset]);

	const navigate = useCallback<Navigate>(
		(href, options) => {
			if (!mountedRef.current) return false;
			const destination = new URL(href, window.location.href);
			if (
				destination.origin !== window.location.origin ||
				destination.pathname === window.location.pathname
			)
				return false;
			if (
				window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
				!overlayRef.current ||
				typeof overlayRef.current.animate !== 'function'
			) {
				options.onCovered?.();
				return false;
			}
			if (activeRef.current) return true;
			activeRef.current = true;
			overlayRef.current.hidden = false;
			contentRef.current = document.getElementById('site-content');
			ownsInertRef.current = !!contentRef.current && !contentRef.current.hasAttribute('inert');
			contentRef.current?.setAttribute('inert', '');
			const generation = generationRef.current;
			void (async () => {
				await animate(true);
				if (!mountedRef.current || generation !== generationRef.current) return;
				options.onCovered?.();
				if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
					reset();
					const url = `${destination.pathname}${destination.search}${destination.hash}`;
					if (options.replace) router.replace(url, { scroll: options.scroll });
					else router.push(url, { scroll: options.scroll });
					return;
				}
				awaitingRouteRef.current = true;
				// A failed or interrupted route must never leave the site covered indefinitely.
				recoveryTimerRef.current = setTimeout(() => void reveal(), 8000);
				startTransition(() => {
					const url = `${destination.pathname}${destination.search}${destination.hash}`;
					if (options.replace) router.replace(url, { scroll: options.scroll });
					else router.push(url, { scroll: options.scroll });
				});
			})();
			return true;
		},
		[animate, reset, reveal, router]
	);

	return (
		<TransitionContext.Provider value={navigate}>
			{children}
			<div ref={overlayRef} className="page-curtain" hidden aria-hidden="true">
				<span
					ref={(panel) => {
						panelsRef.current[0] = panel;
					}}
					className="page-curtain-panel page-curtain-left"
				/>
				<span
					ref={(panel) => {
						panelsRef.current[1] = panel;
					}}
					className="page-curtain-panel page-curtain-right"
				/>
			</div>
		</TransitionContext.Provider>
	);
}

export function TransitionLink({
	onTransitionCovered,
	onNavigate,
	...props
}: ComponentPropsWithoutRef<typeof NextLink> & { onTransitionCovered?: () => void }) {
	const navigate = useContext(TransitionContext);
	const anchorRef = useRef<HTMLAnchorElement>(null);
	return (
		<NextLink
			{...props}
			ref={anchorRef}
			onNavigate={(event) => {
				let prevented = false;
				onNavigate?.({
					preventDefault: () => {
						prevented = true;
						event.preventDefault();
					}
				});
				if (prevented || !anchorRef.current || !navigate) return;
				if (
					navigate(anchorRef.current.href, {
						replace: props.replace,
						scroll: props.scroll,
						onCovered: onTransitionCovered
					})
				) {
					event.preventDefault();
				}
			}}
		/>
	);
}
