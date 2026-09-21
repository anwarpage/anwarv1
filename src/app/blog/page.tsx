import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { mediumArticles } from '@/lib/content/medium';
import { socialLinks } from '@/lib/config/site';
import { HomeArtwork } from '@/components/home-artwork';
import styles from '@/components/interior.module.css';

export const metadata: Metadata = {
	title: 'Blog',
	description:
		'Articles by M. Kaspul Anwar on machine learning, data, and cloud infrastructure. Read the full stories on Medium.'
};

export default function BlogPage() {
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<div className={styles.page}>
			<header className={styles.header}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>The notebook</p>
					<h1 className={styles.title}>
						Things I learned.
						<br />
						<em>Things I wrote down.</em>
					</h1>
					<p className={styles.intro}>
						Notes from my research, projects, and experiments. All full articles live on Medium,
						where the conversation continues.
					</p>
				</div>
				<div className={`${styles.headerArt} ${styles.blogArt}`}>
					<HomeArtwork kind="writing" />
				</div>
			</header>
			<section aria-label="Articles on Medium">
				<div className={styles.collectionIntro}>
					<p className={styles.meta}>
						{mediumArticles.length} {mediumArticles.length === 1 ? 'article' : 'articles'} · Read on
						Medium
					</p>
					{medium && (
						<a
							href={medium.url}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.cardCta}
						>
							Follow on Medium <ArrowUpRight size={16} aria-hidden="true" />
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					)}
				</div>
				<div className={styles.cards}>
					{mediumArticles.map((article) => (
						<article className={styles.card} key={article.mediumUrl}>
							<a
								href={article.mediumUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.cardLink}
							>
								<div className={styles.cardBody}>
									<div className={styles.meta}>{article.category}</div>
									<h2>{article.title}</h2>
									<p>{article.description}</p>
									<span className={styles.cardCta}>
										Read on Medium <ArrowUpRight size={16} aria-hidden="true" />
										<span className="sr-only"> (opens in a new tab)</span>
									</span>
								</div>
							</a>
						</article>
					))}
				</div>
			</section>
		</div>
	);
}
