'use client';

import Image from 'next/image';
import { ArrowRight, Check, ChevronDown, Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
	const [isTypeOpen, setIsTypeOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const categories = [...new Set(projects.map((item) => item.category))].sort();
	const types = [...new Set(projects.map((item) => item.projectType))].sort();
	const needle = query.trim().toLowerCase();

	const typeCounts = projects.reduce<Record<string, number>>((acc, item) => {
		acc[item.projectType] = (acc[item.projectType] ?? 0) + 1;
		return acc;
	}, {});

	// Close on click outside
	useEffect(() => {
		if (!isTypeOpen) return;
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsTypeOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [isTypeOpen]);

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Escape') {
			setIsTypeOpen(false);
		}
	};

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
		setIsTypeOpen(false);
	}

	return (
		<section className={styles.projectsSection} aria-label="Project collection">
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
				<div className={styles.dropdownWrapper} ref={dropdownRef} onKeyDown={handleKeyDown}>
					<button
						type="button"
						className={styles.dropdownTrigger}
						onClick={() => setIsTypeOpen((prev) => !prev)}
						aria-haspopup="listbox"
						aria-expanded={isTypeOpen}
						aria-label={projectsBrowserCopy.typeAria}
						aria-controls="project-type-dropdown"
					>
						<span className={styles.dropdownTriggerLeading}>
							<SlidersHorizontal
								size={15}
								className={styles.dropdownTriggerIcon}
								aria-hidden="true"
							/>
							<span className={styles.dropdownTriggerText}>
								{type === 'all' ? projectsBrowserCopy.allTypesLabel : type}
							</span>
						</span>
						<ChevronDown size={16} className={styles.dropdownChevron} aria-hidden="true" />
					</button>

					<div
						id="project-type-dropdown"
						role="listbox"
						className={styles.dropdownPanel}
						data-open={isTypeOpen}
						aria-label={projectsBrowserCopy.typeAria}
					>
						<button
							type="button"
							role="option"
							aria-selected={type === 'all'}
							className={`${styles.dropdownOption} ${type === 'all' ? styles.dropdownOptionSelected : ''}`}
							onClick={() => {
								setType('all');
								setIsTypeOpen(false);
							}}
						>
							<span className={styles.dropdownOptionLabel}>
								{projectsBrowserCopy.allTypesLabel}
							</span>
							<span className={styles.dropdownOptionMeta}>
								<span className={styles.dropdownOptionCount}>{projects.length}</span>
								{type === 'all' && (
									<Check size={14} className={styles.dropdownCheck} aria-hidden="true" />
								)}
							</span>
						</button>

						{types.map((value) => {
							const isSelected = type === value;
							const count = typeCounts[value] ?? 0;
							return (
								<button
									key={value}
									type="button"
									role="option"
									aria-selected={isSelected}
									className={`${styles.dropdownOption} ${isSelected ? styles.dropdownOptionSelected : ''}`}
									onClick={() => {
										setType(value);
										setIsTypeOpen(false);
									}}
								>
									<span className={styles.dropdownOptionLabel}>{value}</span>
									<span className={styles.dropdownOptionMeta}>
										<span className={styles.dropdownOptionCount}>{count}</span>
										{isSelected && (
											<Check size={14} className={styles.dropdownCheck} aria-hidden="true" />
										)}
									</span>
								</button>
							);
						})}
					</div>
				</div>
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
											sizes="(max-width:600px) 95vw, (max-width:900px) 48vw, 440px"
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
