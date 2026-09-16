import type { Metadata } from 'next';
import Image from 'next/image';
import { TransitionLink as Link } from '@/components/page-transition';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { getPublishedBlogPostBySlug, getPublishedBlogPostEntries } from '@/lib/server/blog-content';
import { MarkdownContent } from '@/components/markdown-content';
import { ReadingProgress } from '@/components/reading-progress';
import 'highlight.js/styles/github.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return getPublishedBlogPostEntries();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = getPublishedBlogPostBySlug((await params).slug);
	return post
		? {
				title: `${post.title} - Blog`,
				description: post.description,
				openGraph: {
					title: post.title,
					description: post.description,
					images: post.coverImageUrl ? [post.coverImageUrl] : []
				},
				twitter: {
					title: post.title,
					description: post.description,
					images: post.coverImageUrl ? [post.coverImageUrl] : []
				}
			}
		: {};
}

export default async function BlogPostPage({ params }: Props) {
	const post = getPublishedBlogPostBySlug((await params).slug);
	if (!post) notFound();
	return (
		<>
			<div className="detail-shell">
				<Link href="/blog" className="back-link">
					<ArrowLeft size={16} />
					Back to blog
				</Link>
				<header className="detail-header">
					<h1>{post.title}</h1>
					<div className="detail-meta">
						<span>
							<CalendarDays size={14} />
							{post.dateLabel}
						</span>
						<span>{post.readTimeMinutes} min read</span>
					</div>
				</header>
				<div className="detail-grid">
					<aside className="detail-side">
						<section>
							<h3>Author</h3>
							<div className="author-card">
								<Image
									src="/documents/profile.avif"
									alt={post.author.name}
									width={48}
									height={48}
								/>
								<p>{post.author.name}</p>
							</div>
						</section>
						<section>
							<h3>Category</h3>
							<div className="chip-row">
								<span>{post.category}</span>
							</div>
						</section>
						<section>
							<h3>Tags</h3>
							<div className="chip-row">
								{(post.tags.length ? post.tags : ['General']).map((tag) => (
									<span key={tag}>{tag}</span>
								))}
							</div>
						</section>
						{post.suggestedArticles.length > 0 && (
							<section>
								<h3>Suggested Articles</h3>
								<div className="suggested-list">
									{post.suggestedArticles.map((item) => (
										<Link key={item.slug} href={`/blog/${item.slug}`}>
											<strong>{item.title}</strong>
											<span>{item.dateLabel}</span>
										</Link>
									))}
								</div>
							</section>
						)}
					</aside>
					<article className="detail-article">
						{post.coverImageUrl && (
							<figure className="detail-cover">
								<Image
									src={post.coverImageUrl}
									alt={post.title}
									width={1600}
									height={900}
									sizes="(min-width: 1024px) 75vw, 100vw"
									loading="eager"
								/>
							</figure>
						)}
						<MarkdownContent html={post.contentHtml} />
					</article>
				</div>
			</div>
			<ReadingProgress />
		</>
	);
}
