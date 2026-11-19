'use client';

import {
	useId,
	useLayoutEffect,
	useRef,
	useState,
	type AnchorHTMLAttributes,
	type MouseEvent,
	type ReactNode
} from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';
import { leaveSiteCopyByLocale, type SocialLink } from '@/content/site';
import { useLocale } from '@/hooks/use-locale';
import { parseExternalUrl } from '@/lib/external-url';
import styles from '@/components/ui/confirm-link.module.css';

type BrandIcon = SocialLink['icon'];

export type LeaveSiteTarget = {
	href: string;
	/** What the visitor is about to open: a person, an article title, a page name. */
	label: string;
	/** Brand mark; inferred from the domain when omitted, globe as last resort. */
	icon?: BrandIcon;
};

/** True for a plain left click; modifier and middle clicks should keep native behavior. */
export function isPlainClick(event: MouseEvent) {
	return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * The "Continue to example.com?" dialog. Mount it only while a target is pending;
 * it opens itself and calls onClose when dismissed or after opening the link.
 */
export function LeaveSiteDialog({ target, onClose }: { target: LeaveSiteTarget; onClose: () => void }) {
	const [locale] = useLocale();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const parsed = parseExternalUrl(target.href);

	// Re-run per target (every click passes a fresh object), so the dialog reopens even if a
	// previous close event has not unmounted it yet. Layout effect: open before the next paint.
	useLayoutEffect(() => {
		const dialog = dialogRef.current;
		if (dialog && !dialog.open) dialog.showModal();
	}, [target]);

	if (!parsed) return null;
	const copy = leaveSiteCopyByLocale[locale];
	const icon = target.icon ?? parsed.icon;
	const close = () => dialogRef.current?.close(); // fires onClose

	const proceed = () => {
		window.open(target.href, '_blank', 'noopener,noreferrer');
		close();
	};

	return (
		<dialog
			ref={dialogRef}
			className={styles.dialog}
			aria-labelledby={titleId}
			onClose={onClose}
			onClick={(event) => {
				if (event.target === event.currentTarget) close(); // backdrop click
			}}
		>
			<h2 id={titleId} className={styles.title}>
				{copy.titleLead} <span className={styles.domain}>{parsed.domain}</span>?
			</h2>

			<div className={styles.target}>
				<span className={styles.mark} data-brand={icon} aria-hidden="true">
					{icon ? <SocialIcon icon={icon} size={18} branded /> : <Globe size={18} strokeWidth={1.8} />}
				</span>
				<span className={styles.targetText}>
					<strong>{target.label}</strong>
					<span>{parsed.path}</span>
				</span>
			</div>

			<div className={styles.footer}>
				<span className={styles.note}>
					<ArrowUpRight size={13} aria-hidden="true" />
					{copy.note}
				</span>
				<span className={styles.actions}>
					<button type="button" className={styles.cancel} onClick={close} autoFocus>
						{copy.cancel}
					</button>
					<button type="button" className={styles.confirm} onClick={proceed}>
						{copy.confirm}
					</button>
				</span>
			</div>
		</dialog>
	);
}

type ConfirmLinkProps = LeaveSiteTarget &
	Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel' | 'onClick'> & {
		children: ReactNode;
	};

/**
 * Drop-in replacement for `<a>` that asks before leaving the site.
 * External http(s) links open in a new tab after confirmation; anything else
 * (internal paths, mailto:, #) renders as a normal link with no dialog.
 */
export function ConfirmLink({ href, label, icon, children, ...anchorProps }: ConfirmLinkProps) {
	const [pending, setPending] = useState<LeaveSiteTarget | null>(null);
	const isExternal = parseExternalUrl(href) !== null;

	if (!isExternal) {
		return (
			<a href={href} {...anchorProps}>
				{children}
			</a>
		);
	}

	return (
		<>
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				{...anchorProps}
				onClick={(event) => {
					if (!isPlainClick(event)) return;
					event.preventDefault();
					setPending({ href, label, icon });
				}}
			>
				{children}
			</a>
			{pending && <LeaveSiteDialog target={pending} onClose={() => setPending(null)} />}
		</>
	);
}
