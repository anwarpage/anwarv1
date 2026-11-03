import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedBlogPosts } from '@/lib/blog-content';
import { blogPageCopy } from '@/content/blog';
import { socialLinks } from '@/content/site';
import { HomeArtwork } from '@/components/home/home-artwork';
import styles from '@/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'Blog',
	description: blogPageCopy.seoDescription,
	alternates: { canonical: '/blog' }
};

export default function BlogPage() {
	const posts = getPublishedBlogPosts();
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={`${styles.header} ${styles.blogHeader}`}>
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
			<section className={styles.blogSection} aria-label={blogPageCopy.articlesAriaLabel}>
				<div className={`${styles.collectionIntro} ${styles.blogCollectionIntro}`}>
					<div className={styles.blogCollectionMeta}>
						<span className={styles.blogCountBadge}>{posts.length}</span>
						<p className={styles.meta}>
							{posts.length === 1 ? 'article' : 'articles'} · {blogPageCopy.readOnMediumLabel}
						</p>
					</div>
					{medium && (
						<a
							href={medium.url}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.blogFollowLink}
						>
							<span>{blogPageCopy.followMediumLabel}</span>
							<ArrowUpRight size={15} aria-hidden="true" />
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					)}
				</div>
				<div className={`${styles.cards} ${styles.blogCards}`}>
					{posts.map((post, index) => (
						<article className={`${styles.card} ${styles.blogCard}`} key={post.slug}>
							<a
								href={post.mediumUrl ?? medium?.url ?? '#'}
								target="_blank"
								rel="noopener noreferrer"
								className={`${styles.cardLink} ${styles.blogCardLink}`}
							>
								<div className={styles.blogCardBody}>
									<div className={styles.blogCardMeta}>
										<span className={styles.blogCategoryTag}>{post.category}</span>
										<span className={styles.blogCardIndex}>
											{post.dateLabel ? `${post.dateLabel} · ` : ''}
											{String(index + 1).padStart(2, '0')}
										</span>
									</div>
									<h2 className={styles.blogCardTitle}>{post.title}</h2>
									<p className={styles.blogCardDescription}>{post.description}</p>
									<div className={styles.blogCardFooter}>
										<span className={styles.blogCardCtaText}>
											{blogPageCopy.readOnMediumLabel}
											<span className="sr-only"> (opens in a new tab)</span>
										</span>
										<span className={styles.blogCardArrow} aria-hidden="true">
											<ArrowUpRight size={16} />
										</span>
									</div>
								</div>
							</a>
						</article>
					))}
				</div>
			</section>
		</div>
	);
}
