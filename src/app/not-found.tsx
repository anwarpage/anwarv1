import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { HomeArtwork } from '@/components/home/home-artwork';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { notFoundCopyByLocale } from '@/content/not-found';
import { LocaleText } from '@/hooks/use-locale';
import type { Locale } from '@/content/site';
import styles from './not-found.module.css';

export const metadata: Metadata = {
	title: 'Page not found',
	robots: { index: false, follow: false }
};

function NotFoundView({ locale }: { locale: Locale }) {
	const copy = notFoundCopyByLocale[locale];
	return (
		<section className={styles.page} aria-labelledby="not-found-title">
			<div className={styles.illustration}>
				<HomeArtwork kind="error" />
			</div>
			<div className={styles.content}>
				<p className={styles.status}>
					<span>{copy.statusCode}</span> {copy.statusLabel}
				</p>
				<h1 id="not-found-title">
					{copy.titleLead} <em>{copy.titleEmphasis}</em>
				</h1>
				<p className={styles.description}>{copy.description}</p>
				<div className={styles.actions}>
					<Link href="/" className={styles.primary}>
						<ArrowLeft size={17} aria-hidden="true" /> {copy.backHomeLabel}
					</Link>
					<Link href="/projects" className={styles.secondary}>
						{copy.exploreLabel} <ArrowUpRight size={17} aria-hidden="true" />
					</Link>
				</div>
				<p className={styles.footnote}>{copy.footnote}</p>
			</div>
		</section>
	);
}

export default function NotFound() {
	return <LocaleText en={<NotFoundView locale="en" />} id={<NotFoundView locale="id" />} />;
}
