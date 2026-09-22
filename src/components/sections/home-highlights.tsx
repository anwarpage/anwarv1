import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { HomeArtwork } from '@/components/sections/home-artwork';
import { ProjectCarousel } from '@/components/sections/project-carousel';
import { socialLinks } from '@/content/site';
import { resolveFeaturedProject, type ProjectListItem } from '@/lib/projects-content';
import type { BlogListItem } from '@/lib/blog-content';
import { homeProjectsCopy, homeWritingCopy } from '@/content/home';
import styles from './home-highlights.module.css';
import ui from '@/components/styles/home-ui.module.css';

function ProjectPreview({ project }: { project: ProjectListItem }) {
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
					<p className={styles.projectDescription}>{project.description}</p>
				</div>
			</Link>
		</article>
	);
}

export function HomeProjects({ projects }: { projects: ProjectListItem[] }) {
	if (!projects.length) return null;
	const featured = resolveFeaturedProject(projects) ?? projects[0];
	const selection = [featured, ...projects.filter((project) => project.slug !== featured.slug)];
	return (
		<section className={styles.projects} aria-labelledby="home-projects-title">
			<div className={styles.projectHeading} data-reveal="fade-up">
				<div>
					<h2 id="home-projects-title" className={ui.title}>
						{homeProjectsCopy.titleLead} <em>{homeProjectsCopy.titleEmphasis}</em>
					</h2>
					<p className={ui.intro}>
						{homeProjectsCopy.intro}
					</p>
				</div>
				<div className={styles.projectAccent}>
					<HomeArtwork kind="project" />
				</div>
			</div>
			<div data-reveal="fade-up">
				<ProjectCarousel count={selection.length}>
					{selection.map((project) => (
						<li key={project.slug}>
							<ProjectPreview project={project} />
						</li>
					))}
				</ProjectCarousel>
			</div>
			<div className={styles.allProjects}>
				<Link href="/projects" className={ui.link}>
					{homeProjectsCopy.viewAllLabel} <ArrowRight size={17} aria-hidden="true" />
				</Link>
			</div>
		</section>
	);
}

export function HomeWriting({ posts }: { posts: BlogListItem[] }) {
	if (!posts.length) return null;
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<section className={styles.writing} aria-labelledby="home-writing-title">
			<div className={styles.writingIntro} data-reveal="fade-up">
				<div className={styles.writingAccent}>
					<HomeArtwork kind="writing" />
				</div>
				<h2 id="home-writing-title" className={ui.title}>
					{homeWritingCopy.titleLine}
					<br />
					<em>{homeWritingCopy.titleEmphasis}</em>
				</h2>
				<p>{homeWritingCopy.intro}</p>
				{medium && (
					<a href={medium.url} target="_blank" rel="noopener noreferrer" className={ui.link}>
						{homeWritingCopy.mediumLinkLabel} <ArrowUpRight size={17} aria-hidden="true" />
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				)}
			</div>
			<div className={styles.readingDesk}>
				<div className={styles.deskHeading} data-reveal="fade">
					<span>{homeWritingCopy.deskLabel}</span>
					<span>
						{posts.length} {posts.length === 1 ? 'article' : 'articles'}
					</span>
				</div>
				<div className={styles.articleList}>
					{posts.slice(0, 5).map((post) => (
						<article key={post.slug} className={styles.article} data-reveal="fade-up">
							<a
								href={post.mediumUrl ?? medium?.url ?? '#'}
								target="_blank"
								rel="noopener noreferrer"
								className={styles.articleLink}
							>
								<div className={styles.articleBody}>
									<div className={styles.meta}>
										<span>{post.category}</span>
										{post.dateLabel && <span>{post.dateLabel}</span>}
									</div>
									<h3>{post.title}</h3>
									<span className={styles.readArticle}>
										{homeWritingCopy.readOnMediumLabel}{' '}
										<ArrowUpRight size={15} aria-hidden="true" />
										<span className="sr-only"> (opens in a new tab)</span>
									</span>
								</div>
							</a>
						</article>
					))}
				</div>
				<div className={styles.archive} data-reveal="fade">
					<Link href="/blog" className={ui.link}>
						{homeWritingCopy.browseAllLabel} <ArrowRight size={17} aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
}
