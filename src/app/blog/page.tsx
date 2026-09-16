import type { Metadata } from 'next';
import Image from 'next/image';
import { TransitionLink as Link } from '@/components/page-transition';
import { blogPageCopy } from '@/lib/content/blog/page';
import { getPublishedBlogPosts } from '@/lib/server/blog-content';
import { BlogBrowser } from '@/components/blog-browser';

export const metadata: Metadata = { title: 'Blog', description: blogPageCopy.seoDescription };

export default function BlogPage() {
	const posts = getPublishedBlogPosts();
	const featured =
		posts.find((post) => post.featured && post.type === 'blog') ??
		posts.find((post) => post.featured);
	return (
		<div className="page-shell">
			<header className="page-header">
				<h1>{blogPageCopy.title}</h1>
				<p>{blogPageCopy.description}</p>
			</header>
			{featured && (
				<section className="featured-section" aria-label={blogPageCopy.featuredLabel}>
					<span className="eyebrow">{blogPageCopy.featuredLabel}</span>
					<article className="featured-card">
						{featured.coverImageUrl && (
							<div className="featured-image">
								<Image
									src={featured.coverImageUrl}
									alt=""
									fill
									sizes="(min-width: 768px) 53vw, 100vw"
									loading="eager"
								/>
							</div>
						)}
						<div className="featured-body">
							<div className="featured-meta">
								<span>{featured.dateLabel}</span>
								<span>{featured.category}</span>
							</div>
							<h2>
								<Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
							</h2>
							<p>{featured.description}</p>
							<Link href={`/blog/${featured.slug}`} className="primary-action">
								Read article
							</Link>
						</div>
					</article>
				</section>
			)}
			<section className="pb-14">
				<BlogBrowser posts={posts} />
			</section>
		</div>
	);
}
