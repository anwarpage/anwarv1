'use client';

import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { DuckNote } from '@/components/ui/duck-note';
import type { ProjectListItem } from '@/lib/projects-content';
import { useUrlSearchQuery } from '@/hooks/use-url-search-query';
import { projectsBrowserCopy } from '@/content/projects/copy';
import styles from '@/components/styles/interior.module.css';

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
				<div className={styles.filters} role="group" aria-label={projectsBrowserCopy.categoryAria}>
					{['all', ...categories].map((value) => (
						<button
							key={value}
							type="button"
							aria-pressed={category === value}
							onClick={() => setCategory(value)}
						>
							{value === 'all' ? projectsBrowserCopy.allWorkLabel : value}
						</button>
					))}
				</div>
				<p className={styles.meta} role="status">
					{visible.length} of {projects.length} {projectsBrowserCopy.resultsNoun}
				</p>
			</div>
			<div className={styles.toolbar}>
				<label className={styles.search}>
					<Search size={18} aria-hidden="true" />
					<span className="sr-only">{projectsBrowserCopy.searchAria}</span>
					<input
						type="search"
						value={query}
						onChange={(event) => setEditedQuery(event.target.value)}
						placeholder={projectsBrowserCopy.searchPlaceholder}
					/>
				</label>
				<select
					value={type}
					onChange={(event) => setType(event.target.value)}
					aria-label={projectsBrowserCopy.typeAria}
				>
					<option value="all">{projectsBrowserCopy.allTypesLabel}</option>
					{types.map((value) => (
						<option key={value}>{value}</option>
					))}
				</select>
			</div>
			{visible.length ? (
				<div className={`${styles.cards} ${styles.cardsProjects}`}>
					{visible.map((item) => (
						<article key={item.slug} className={styles.card}>
							<Link href={`/projects/${item.slug}`} className={styles.cardLink}>
								{item.imageUrl && (
									<div className={styles.cover}>
										<Image
											src={item.imageUrl}
											alt=""
											fill
											sizes="(max-width:600px) 90vw, (max-width:900px) 44vw, 400px"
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
										{projectsBrowserCopy.exploreCta} <ArrowRight size={16} aria-hidden="true" />
									</span>
								</div>
							</Link>
						</article>
					))}
				</div>
			) : (
				<div className={styles.empty}>
					<DuckNote mood="confused">{projectsBrowserCopy.emptyDuckNote}</DuckNote>
					<p>{projectsBrowserCopy.emptyHint}</p>
					<button type="button" className={styles.button} onClick={reset}>
						{projectsBrowserCopy.resetLabel}
					</button>
				</div>
			)}
		</section>
	);
}
