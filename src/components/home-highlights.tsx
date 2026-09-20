import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { TransitionLink as Link } from '@/components/page-transition';
import { HomeArtwork } from '@/components/home-artwork';
import { ProjectCarousel } from '@/components/project-carousel';
import { socialLinks } from '@/lib/config/site';
import { resolveFeaturedProject, type ProjectListItem } from '@/lib/server/projects-content';
import type { BlogPostListItem } from '@/lib/server/blog-content';
import styles from './home-highlights.module.css';
import ui from './home-ui.module.css';

function ProjectPreview({ project }: { project: ProjectListItem }) {
	const [name, ...subtitle] = project.title.split(' - ');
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
					<div className={styles.projectTitle}>
						<h3>{name}</h3>
						<ArrowUpRight size={21} aria-hidden="true" />
					</div>
					<p className={styles.projectSubtitle}>{subtitle.join(' - ') || project.description}</p>
					<p className={styles.technologies}>{project.techStack.slice(0, 3).join(' · ')}</p>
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
			<div className={styles.projectHeading} data-aos="fade-up">
				<div>
					<h2 id="home-projects-title" className={ui.title}>
						From ideas <em>to projects.</em>
					</h2>
					<p className={ui.intro}>
						A closer look at the applications and experiments I have built.
					</p>
				</div>
				<div className={styles.projectAccent} aria-hidden="true">
					<HomeArtwork kind="scan" />
				</div>
			</div>
			<div data-aos="fade-up">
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
					View all projects <ArrowRight size={17} aria-hidden="true" />
				</Link>
			</div>
		</section>
	);
}

export function HomeWriting({ posts }: { posts: BlogPostListItem[] }) {
	if (!posts.length) return null;
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<section className={styles.writing} aria-labelledby="home-writing-title">
			<div className={styles.writingIntro} data-aos="fade-up">
				<div className={styles.writingAccent} aria-hidden="true">
					<HomeArtwork kind="notebook" />
				</div>
				<h2 id="home-writing-title" className={ui.title}>
					Writing
					<br />
					<em>& ideas.</em>
				</h2>
				<p>Notes from my projects, research, and the things I&apos;m learning along the way.</p>
				{medium && (
					<a href={medium.url} target="_blank" rel="noopener noreferrer" className={ui.link}>
						Find me on Medium <ArrowUpRight size={17} aria-hidden="true" />
						<span className="sr-only"> (opens in a new tab)</span>
					</a>
				)}
			</div>
			<div className={styles.readingDesk}>
				<div className={styles.deskHeading} data-aos="fade">
					<span>From the notebook</span>
					<span>{posts.length} articles</span>
				</div>
				<div className={styles.articleList}>
					{posts.slice(0, 5).map((post, index) => (
						<article key={post.slug} className={styles.article} data-aos="fade-up">
							<Link
								href={`/blog/${post.slug}`}
								className={styles.articleLink}
								aria-labelledby={`home-article-${post.slug}`}
							>
								<div className={styles.articleBody}>
									<div className={styles.meta}>
										<span>
											{index === 0 ? 'Latest · ' : ''}
											{post.tags[0] ?? post.category}
										</span>
										<time dateTime={post.date}>{post.dateLabel}</time>
									</div>
									<h3 id={`home-article-${post.slug}`}>{post.title}</h3>
									<span className={styles.readArticle}>
										Read article <ArrowUpRight size={15} aria-hidden="true" />
									</span>
								</div>
								{post.coverImageUrl && (
									<div className={styles.articleThumb}>
										<Image
											src={post.coverImageUrl}
											alt=""
											fill
											sizes="(max-width: 600px) 72px, 110px"
										/>
									</div>
								)}
							</Link>
						</article>
					))}
				</div>
				<div className={styles.archive} data-aos="fade">
					<Link href="/blog" className={ui.link}>
						Browse all writing <ArrowRight size={17} aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
}
