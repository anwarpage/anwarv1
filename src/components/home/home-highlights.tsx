'use client';

import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { HomeArtwork } from '@/components/home/home-artwork';
import { ProjectCarousel } from '@/components/projects/project-carousel';
import { profile, socialLinks, type Locale } from '@/content/site';
import type { ProjectListItem } from '@/lib/projects-content';
import type { BlogListItem } from '@/lib/blog-content';
import { homeProjectsCopyByLocale, homeWritingCopyByLocale } from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import styles from './home-highlights.module.css';
import ui from '@/styles/home-ui.module.css';
import { ConfirmLink } from '@/components/ui/confirm-link';

function ProjectPreview({ project, locale }: { project: ProjectListItem; locale: Locale }) {
	const summary = locale === 'id' ? project.descriptionId : project.description;
	return (
		<article className={styles.project}>
			<Link
				href={`/projects/${project.slug}`}
				className={styles.cardLink}
				aria-label={project.title}
			>
				{project.imageUrl && (
					<div className={styles.cover}>
						<Image
							src={project.imageUrl}
							alt={`Preview of ${project.title}`}
							fill
							sizes="(max-width: 700px) 80vw, (max-width: 1050px) 40vw, (max-width: 1500px) 30vw, 435px"
						/>
					</div>
				)}
				<div className={styles.projectBody}>
					<div className={styles.meta}>
						<span>{project.category}</span>
						<time dateTime={project.date}>{project.date.slice(0, 4)}</time>
					</div>
					<h3 className={styles.projectTitle}>{project.title}</h3>
					<p className={styles.projectDescription}>{summary}</p>
				</div>
			</Link>
		</article>
	);
}

export function HomeProjects({ projects }: { projects: ProjectListItem[] }) {
	const [locale] = useLocale();
	const copy = homeProjectsCopyByLocale[locale];
	if (!projects.length) return null;
	const featured = projects.find((project) => project.featured) ?? projects[0];
	const selection = [featured, ...projects.filter((project) => project.slug !== featured.slug)];
	return (
		<section className={styles.projects} aria-labelledby="home-projects-title">
			<div className={styles.projectHeading} data-reveal="fade-up">
				<div>
					<h2 id="home-projects-title" className={ui.title}>
						{copy.titleLead} <em>{copy.titleEmphasis}</em>
					</h2>
					<p className={ui.intro}>{copy.intro}</p>
				</div>
				<div className={styles.projectAccent}>
					<HomeArtwork kind="project" />
				</div>
			</div>
			<div data-reveal="fade-up">
				<ProjectCarousel count={selection.length}>
					{selection.map((project) => (
						<li key={project.slug}>
							<ProjectPreview project={project} locale={locale} />
						</li>
					))}
				</ProjectCarousel>
			</div>
			<div className={styles.allProjects}>
				<Link href="/projects" className={ui.link}>
					{copy.viewAllLabel} <ArrowRight size={17} aria-hidden="true" />
				</Link>
			</div>
		</section>
	);
}

export function HomeWriting({ posts }: { posts: BlogListItem[] }) {
	const [locale] = useLocale();
	const copy = homeWritingCopyByLocale[locale];
	if (!posts.length) return null;
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<section className={styles.writing} aria-labelledby="home-writing-title">
			<div className={styles.writingIntro} data-reveal="fade-up">
				<div className={styles.writingAccent}>
					<HomeArtwork kind="writing" inverted />
				</div>
				<h2 id="home-writing-title" className={ui.title}>
					{copy.titleLine}
					<br />
					<em>{copy.titleEmphasis}</em>
				</h2>
				<p>{copy.intro}</p>
				{medium && (
					<ConfirmLink href={medium.url} label={profile.name} className={ui.link}>
						{copy.mediumLinkLabel} <ArrowUpRight size={17} aria-hidden="true" />
						<span className="sr-only"> (opens in a new tab)</span>
					</ConfirmLink>
				)}
			</div>
			<div className={styles.readingDesk}>
				<div className={styles.deskHeading} data-reveal="fade">
					<span>{copy.deskLabel}</span>
					<span>
						{posts.length} {posts.length === 1 ? copy.articleSingular : copy.articlePlural}
					</span>
				</div>
				<div className={styles.articleList}>
					{posts.slice(0, 5).map((post) => (
						<article key={post.slug} className={styles.article} data-reveal="fade-up">
							<ConfirmLink
								href={post.mediumUrl ?? medium?.url ?? '#'}
								label={post.title}
								className={styles.articleLink}
							>
								<div className={styles.articleBody}>
									<div className={styles.meta}>
										<span>{post.category}</span>
										{post.dateLabel && <span>{post.dateLabel}</span>}
									</div>
									<h3>{post.title}</h3>
									<span className={styles.readArticle}>
										{copy.readOnMediumLabel} <ArrowUpRight size={15} aria-hidden="true" />
										<span className="sr-only"> (opens in a new tab)</span>
									</span>
								</div>
							</ConfirmLink>
						</article>
					))}
				</div>
				<div className={styles.archive} data-reveal="fade">
					<Link href="/blog" className={ui.link}>
						{copy.browseAllLabel} <ArrowRight size={17} aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
}
