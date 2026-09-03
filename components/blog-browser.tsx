'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BlogPostListItem, ContentType } from '$lib/server/blog-content';
import { blogPageCopy } from '$lib/content/blog/page';

export function BlogBrowser({ posts }: { posts: BlogPostListItem[] }) {
	const [query, setQuery] = useState('');
	const [activeTab, setActiveTab] = useState<ContentType | null>(null);
	const visible = useMemo(() => {
		const needle = query.trim().toLowerCase();
		return posts.filter(
			(post) =>
				(!activeTab || post.type === activeTab) &&
				(!needle ||
					[post.title, post.description, post.tags.join(' '), post.dateLabel].some((value) =>
						value.toLowerCase().includes(needle)
					))
		);
	}, [posts, query, activeTab]);
	const toggle = (tab: ContentType) => setActiveTab((current) => (current === tab ? null : tab));

	return (
		<>
			<div className="blog-toolbar">
				<label className="search-field">
					<Search size={16} />
					<span className="sr-only">Search articles</span>
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={blogPageCopy.searchPlaceholder}
					/>
				</label>
				<div className="blog-tabs" role="group" aria-label="Content type">
					<button className={activeTab === 'blog' ? 'active' : ''} onClick={() => toggle('blog')}>
						{blogPageCopy.blogTabLabel}
					</button>
					<button
						className={activeTab === 'publication' ? 'active' : ''}
						onClick={() => toggle('publication')}
					>
						{blogPageCopy.publicationTabLabel}
					</button>
				</div>
			</div>
			{visible.length ? (
				<div className="blog-list">
					{visible.map((post) => (
						<article key={post.slug} className="post-row">
							{post.coverImageUrl && (
								<div className="post-row-image">
									<img src={post.coverImageUrl} alt="" loading="lazy" />
								</div>
							)}
							<div className="post-row-body">
								<div className="post-row-meta">
									<span>{post.dateLabel}</span>
									<span>{post.category}</span>
								</div>
								<h2>
									<Link href={`/blog/${post.slug}`}>{post.title}</Link>
								</h2>
								<p>{post.description}</p>
							</div>
						</article>
					))}
				</div>
			) : (
				<p className="empty-message">
					{activeTab === 'publication'
						? blogPageCopy.noPublicationsMessage
						: blogPageCopy.noResultsMessage}
				</p>
			)}
		</>
	);
}
