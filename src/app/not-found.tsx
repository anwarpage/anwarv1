import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DuckAvatar } from '@/components/duck-avatar';
import { TransitionLink as Link } from '@/components/page-transition';
import styles from './not-found.module.css';

export const metadata: Metadata = {
	title: 'Page not found',
	robots: { index: false, follow: false }
};

export default function NotFound() {
	return (
		<section className={styles.page} aria-labelledby="not-found-title">
			<div className={styles.illustration} aria-hidden="true">
				<span className={styles.speech}>Works on my pond.</span>
				<div className={styles.number}>
					<span>4</span>
					<div className={styles.zero}>
						<div className={styles.duck}>
							<DuckAvatar />
						</div>
						<span className={styles.ripple} />
					</div>
					<span>4</span>
				</div>
				<span className={styles.caption}>rubber duck debugging · no luck yet</span>
			</div>
			<div className={styles.content}>
				<p className={styles.status}>
					<span>404</span> Page not found
				</p>
				<h1 id="not-found-title">
					Even my duck <em>is stumped.</em>
				</h1>
				<p className={styles.description}>
					This page doesn’t exist, or it may have moved. I asked my debugging duck for help. Its
					only suggestion was “quack.”
				</p>
				<div className={styles.actions}>
					<Link href="/" className={styles.primary}>
						<ArrowLeft size={17} aria-hidden="true" /> Back to home
					</Link>
					<Link href="/projects" className={styles.secondary}>
						Explore projects <ArrowUpRight size={17} aria-hidden="true" />
					</Link>
				</div>
				<p className={styles.footnote}>The rest of the site is just one click away.</p>
			</div>
		</section>
	);
}
