'use client';

import { TransitionLink as Link } from '@/components/page-transition';
import Image from 'next/image';
import { ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ProjectListItem } from '@/lib/server/projects-content';
import { projectsPageCopy } from '@/lib/content/projects/page';
import { GitHubIcon } from '@/components/brand-icons';
import { useUrlSearchQuery } from '@/hooks/use-url-search-query';

export function ProjectsBrowser({ projects }: { projects: ProjectListItem[] }) {
	const routeQuery = useUrlSearchQuery();
	const [editedQuery, setEditedQuery] = useState<string | null>(null);
	const query = editedQuery ?? routeQuery;
	const [category, setCategory] = useState('all');
	const [type, setType] = useState('all');
	const categories = useMemo(
		() => [...new Set(projects.map((item) => item.category))].sort(),
		[projects]
	);
	const types = useMemo(
		() => [...new Set(projects.map((item) => item.projectType))].sort(),
		[projects]
	);
	const visible = useMemo(() => {
		const needle = query.trim().toLowerCase();
		return projects.filter(
			(item) =>
				(category === 'all' || item.category === category) &&
				(type === 'all' || item.projectType === type) &&
				(!needle ||
					[item.title, item.description, item.category, item.projectType, item.tags.join(' ')].some(
						(value) => value.toLowerCase().includes(needle)
					))
		);
	}, [projects, query, category, type]);

	return (
		<>
			<div className="listing-toolbar">
				<label className="search-field">
					<Search size={16} />
					<span className="sr-only">Search projects</span>
					<input
						value={query}
						onChange={(event) => setEditedQuery(event.target.value)}
						placeholder={projectsPageCopy.searchPlaceholder}
					/>
				</label>
				<select
					value={category}
					onChange={(event) => setCategory(event.target.value)}
					aria-label={projectsPageCopy.categoryFilterAriaLabel}
				>
					<option value="all">{projectsPageCopy.categoryFilterAllLabel}</option>
					{categories.map((value) => (
						<option key={value}>{value}</option>
					))}
				</select>
				<select
					value={type}
					onChange={(event) => setType(event.target.value)}
					aria-label={projectsPageCopy.typeFilterAriaLabel}
				>
					<option value="all">{projectsPageCopy.typeFilterAllLabel}</option>
					{types.map((value) => (
						<option key={value}>{value}</option>
					))}
				</select>
			</div>
			{visible.length ? (
				<div className="projects-grid">
					{visible.map((item) => (
						<article key={item.slug} className="projects-card">
							<Link href={`/projects/${item.slug}`} className="projects-card-image-wrap">
								<Image
									src={item.imageUrl ?? '/documents/profile.avif'}
									alt={`${item.title} preview`}
									fill
									sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
								/>
								<span className="projects-card-category">{item.category}</span>
							</Link>
							<div className="projects-card-body">
								<div className="projects-card-meta">
									<span>{item.dateLabel}</span>
									<span>{item.projectType}</span>
								</div>
								<h2>
									<Link href={`/projects/${item.slug}`}>{item.title}</Link>
								</h2>
								<p>{item.description}</p>
								<div className="projects-card-actions">
									<Link href={`/projects/${item.slug}`} className="projects-card-cta">
										{projectsPageCopy.detailButtonLabel}
										<ArrowUpRight size={13} />
									</Link>
									{item.githubUrl && (
										<a
											href={item.githubUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="icon-button"
											aria-label={`View ${item.title} on GitHub`}
										>
											<GitHubIcon size={15} />
										</a>
									)}
								</div>
							</div>
						</article>
					))}
				</div>
			) : (
				<p className="empty-message">{projectsPageCopy.noResultsMessage}</p>
			)}
		</>
	);
}
