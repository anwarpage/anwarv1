'use client';

import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { TransitionLink as Link } from '@/components/page-transition';
import { DuckNote } from '@/components/duck-note';
import type { ProjectListItem } from '@/lib/server/projects-content';
import { useUrlSearchQuery } from '@/hooks/use-url-search-query';
import styles from './interior.module.css';

export function ProjectsBrowser({ projects }: { projects: ProjectListItem[] }) {
	const routeQuery = useUrlSearchQuery();
	const [editedQuery, setEditedQuery] = useState<string | null>(null);
	const query = editedQuery ?? routeQuery;
	const [category, setCategory] = useState('all');
	const [type, setType] = useState('all');
	const categories = [...new Set(projects.map((item) => item.category))].sort();
	const types = [...new Set(projects.map((item) => item.projectType))].sort();
	const needle = query.trim().toLowerCase();
	const visible = projects.filter(
		(item) =>
			(category === 'all' || item.category === category) &&
			(type === 'all' || item.projectType === type) &&
			(!needle ||
				[
					item.title,
					item.description,
					item.category,
					item.projectType,
					...item.tags,
					...item.techStack
				].some((value) => value.toLowerCase().includes(needle)))
	);
	function reset() {
		setEditedQuery('');
		setCategory('all');
		setType('all');
	}
	return (
		<section aria-label="Project collection">
			<div className={styles.collectionIntro}>
				<div className={styles.filters} role="group" aria-label="Filter by category">
					{['all', ...categories].map((value) => (
						<button
							key={value}
							type="button"
							aria-pressed={category === value}
							onClick={() => setCategory(value)}
						>
							{value === 'all' ? 'All work' : value}
						</button>
					))}
				</div>
				<p className={styles.meta} role="status">
					{visible.length} of {projects.length} projects
				</p>
			</div>
			<div className={styles.toolbar}>
				<label className={styles.search}>
					<Search size={18} aria-hidden="true" />
					<span className="sr-only">Search projects</span>
					<input
						type="search"
						value={query}
						onChange={(event) => setEditedQuery(event.target.value)}
						placeholder="Search projects, tools, or ideas…"
					/>
				</label>
				<select
					value={type}
					onChange={(event) => setType(event.target.value)}
					aria-label="Filter by project type"
				>
					<option value="all">All project types</option>
					{types.map((value) => (
						<option key={value}>{value}</option>
					))}
				</select>
			</div>
			{visible.length ? (
				<div className={styles.cards}>
					{visible.map((item) => (
						<article key={item.slug} className={styles.card}>
							<Link href={`/projects/${item.slug}`} className={styles.cardLink}>
								{item.imageUrl && (
									<div className={styles.cover}>
										<Image
											src={item.imageUrl}
											alt=""
											fill
											sizes="(max-width:600px) 90vw, (max-width:1280px) 44vw, 550px"
										/>
									</div>
								)}
								<div className={styles.cardBody}>
									<div className={styles.meta}>
										<span>{item.category}</span>
										<time dateTime={item.date}>{item.date.slice(0, 4)}</time>
									</div>
									<h2>{item.title}</h2>
									<p>{item.description}</p>
									<span className={styles.cardCta}>
										Explore project <ArrowRight size={16} aria-hidden="true" />
									</span>
								</div>
							</Link>
						</article>
					))}
				</div>
			) : (
				<div className={styles.empty}>
					<DuckNote>No matches. Even the duck checked.</DuckNote>
					<p>Try a different keyword or clear your filters.</p>
					<button type="button" className={styles.button} onClick={reset}>
						Reset filters
					</button>
				</div>
			)}
		</section>
	);
}
