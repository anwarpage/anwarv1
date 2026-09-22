import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedBlogPosts } from '@/lib/blog-content';
import { blogPageCopy } from '@/content/blog/copy';
import { socialLinks } from '@/content/site';
import { HomeArtwork } from '@/components/sections/home-artwork';
import styles from '@/components/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'Blog',
	description: blogPageCopy.seoDescription
};

export default function BlogPage() {
	const posts = getPublishedBlogPosts();
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<div className={styles.page}>
			<header className={styles.header}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>{blogPageCopy.label}</p>
					<h1 className={styles.title}>
						{blogPageCopy.headingLead}
						<br />
						<em>{blogPageCopy.headingEmphasis}</em>
					</h1>
					<p className={styles.intro}>{blogPageCopy.intro}</p>
				</div>
				<div className={`${styles.headerArt} ${styles.blogArt}`}>
					<HomeArtwork kind="writing" />
				</div>
			</header>
			<section aria-label={blogPageCopy.articlesAriaLabel}>
				<div className={styles.collectionIntro}>
					<p className={styles.meta}>
						{posts.length} {posts.length === 1 ? 'article' : 'articles'} ·{' '}
						{blogPageCopy.readOnMediumLabel}
					</p>
					{medium && (
						<a
							href={medium.url}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.cardCta}
						>
							{blogPageCopy.followMediumLabel} <ArrowUpRight size={16} aria-hidden="true" />
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					)}
				</div>
				<div className={styles.cards}>
					{posts.map((post) => (
						<article className={styles.card} key={post.slug}>
							<a
								href={post.mediumUrl ?? medium?.url ?? '#'}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.cardLink}
							>
								<div className={styles.cardBody}>
									<div className={styles.meta}>
										<span>{post.category}</span>
										{post.dateLabel && <span>{post.dateLabel}</span>}
									</div>
									<h2>{post.title}</h2>
									<p>{post.description}</p>
									<span className={styles.cardCta}>
										{blogPageCopy.readOnMediumLabel} <ArrowUpRight size={16} aria-hidden="true" />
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
