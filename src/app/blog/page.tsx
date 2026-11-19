import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedBlogPosts } from '@/lib/blog-content';
import { blogPageCopy, blogPageCopyByLocale } from '@/content/blog';
import { profile, socialLinks } from '@/content/site';
import { ConfirmLink } from '@/components/ui/confirm-link';
import { HomeArtwork } from '@/components/home/home-artwork';
import { LocaleText } from '@/hooks/use-locale';
import styles from '@/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'Blog',
	description: blogPageCopy.seoDescription,
	alternates: { canonical: '/blog' }
};

export default function BlogPage() {
	const posts = getPublishedBlogPosts();
	const medium = socialLinks.find((link) => link.icon === 'medium');
	const en = blogPageCopyByLocale.en;
	const id = blogPageCopyByLocale.id;
	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={`${styles.header} ${styles.blogHeader}`}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>
						<LocaleText en={en.label} id={id.label} />
					</p>
					<h1 className={styles.title}>
						<LocaleText en={en.headingLead} id={id.headingLead} />
						<br />
						<em>
							<LocaleText en={en.headingEmphasis} id={id.headingEmphasis} />
						</em>
					</h1>
					<p className={styles.intro}>
						<LocaleText en={en.intro} id={id.intro} />
					</p>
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
							<LocaleText
								en={`${posts.length === 1 ? en.articleSingular : en.articlePlural} · ${en.readOnMediumLabel}`}
								id={`${posts.length === 1 ? id.articleSingular : id.articlePlural} · ${id.readOnMediumLabel}`}
							/>
						</p>
					</div>
					{medium && (
						<ConfirmLink
							href={medium.url}
							label={profile.name}
							className={styles.blogFollowLink}
						>
							<span>
								<LocaleText en={en.followMediumLabel} id={id.followMediumLabel} />
							</span>
							<ArrowUpRight size={15} aria-hidden="true" />
							<span className="sr-only"> (opens in a new tab)</span>
						</ConfirmLink>
					)}
				</div>
				<div className={`${styles.cards} ${styles.blogCards}`}>
					{posts.map((post, index) => (
						<article className={`${styles.card} ${styles.blogCard}`} key={post.slug}>
							<ConfirmLink
								href={post.mediumUrl ?? medium?.url ?? '#'}
								label={post.title}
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
											<LocaleText en={en.readOnMediumLabel} id={id.readOnMediumLabel} />
											<span className="sr-only"> (opens in a new tab)</span>
										</span>
										<span className={styles.blogCardArrow} aria-hidden="true">
											<ArrowUpRight size={16} />
										</span>
									</div>
								</div>
							</ConfirmLink>
						</article>
					))}
				</div>
			</section>
		</div>
	);
}
