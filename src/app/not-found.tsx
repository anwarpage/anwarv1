import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DuckSticker } from '@/components/ui/duck-sticker';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { notFoundCopy } from '@/content/not-found';
import styles from './not-found.module.css';

export const metadata: Metadata = {
	title: 'Page not found',
	robots: { index: false, follow: false }
};

export default function NotFound() {
	return (
		<section className={styles.page} aria-labelledby="not-found-title">
			<div className={styles.illustration} aria-hidden="true">
				<span className={styles.speech}>{notFoundCopy.speech}</span>
				<div className={styles.number}>
					<span>4</span>
					<div className={styles.zero}>
						<div className={styles.duck}>
							<DuckSticker mood="confused" motion="idle" />
						</div>
						<span className={styles.ripple} />
					</div>
					<span>4</span>
				</div>
				<span className={styles.caption}>{notFoundCopy.caption}</span>
			</div>
			<div className={styles.content}>
				<p className={styles.status}>
					<span>{notFoundCopy.statusCode}</span> {notFoundCopy.statusLabel}
				</p>
				<h1 id="not-found-title">
					{notFoundCopy.titleLead} <em>{notFoundCopy.titleEmphasis}</em>
				</h1>
				<p className={styles.description}>{notFoundCopy.description}</p>
				<div className={styles.actions}>
					<Link href="/" className={styles.primary}>
						<ArrowLeft size={17} aria-hidden="true" /> {notFoundCopy.backHomeLabel}
					</Link>
					<Link href="/projects" className={styles.secondary}>
						{notFoundCopy.exploreLabel} <ArrowUpRight size={17} aria-hidden="true" />
					</Link>
				</div>
				<p className={styles.footnote}>{notFoundCopy.footnote}</p>
			</div>
		</section>
	);
}
