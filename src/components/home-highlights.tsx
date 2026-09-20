import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { TransitionLink as Link } from '@/components/page-transition';
import { socialLinks } from '@/lib/config/site';
import { resolveFeaturedProject, type ProjectListItem } from '@/lib/server/projects-content';
import type { BlogPostListItem } from '@/lib/server/blog-content';
import styles from './home-highlights.module.css';

function BuildDiagram() {
	return (
		<div className={styles.buildDiagram} aria-hidden="true">
			<div className={styles.diagramCaption}>
				<span>FROM EXPLORATION TO APPLICATION</span>
				<span>↗</span>
			</div>
			<svg viewBox="0 0 420 130" fill="none">
				<path d="M20 65H400" stroke="currentColor" strokeOpacity=".2" strokeDasharray="3 5" />
				<path
					d="M73 65H188m-6-4 6 4-6 4m51-4H348m-6-4 6 4-6 4"
					stroke="currentColor"
					strokeOpacity=".65"
				/>
				<g stroke="currentColor">
					<circle cx="50" cy="65" r="22" strokeOpacity=".3" />
					<circle cx="50" cy="65" r="12" strokeDasharray="2 4" />
					<circle cx="50" cy="65" r="3" fill="currentColor" />
					<rect x="188" y="43" width="44" height="44" rx="9" />
					<path d="m204 57-8 8 8 8m12-16 8 8-8 8" />
					<path d="m370 40 23 13v25l-23 13-23-13V53Z" />
					<path d="m348 53 22 13 22-13m-22 13v24" strokeOpacity=".6" />
				</g>
				<g fill="currentColor" className={styles.svgLabels}>
					<text x="50" y="119">
						EXPLORE
					</text>
					<text x="210" y="119">
						BUILD
					</text>
					<text x="370" y="119">
						DELIVER
					</text>
				</g>
			</svg>
		</div>
	);
}

function WritingDiagram() {
	return (
		<div className={styles.writingDiagram} aria-hidden="true">
			<div className={styles.diagramCaption}>
				<span>FIELD NOTES / CONNECTING IDEAS</span>
			</div>
			<svg viewBox="0 0 340 210" fill="none">
				<path
					d="m35 63 54 40-39 53m39-53 20-58m-20 58 39 49m-39-49h99"
					stroke="currentColor"
					strokeOpacity=".35"
				/>
				<path d="m180 99 8 4-8 4" stroke="currentColor" />
				{[
					[35, 63],
					[50, 156],
					[109, 45],
					[128, 152]
				].map(([x, y]) => (
					<circle
						key={`${x}-${y}`}
						cx={x}
						cy={y}
						r="5"
						fill="currentColor"
						fillOpacity=".2"
						stroke="currentColor"
						strokeOpacity=".6"
					/>
				))}
				<circle cx="89" cy="103" r="12" stroke="currentColor" />
				<circle cx="89" cy="103" r="4" fill="currentColor" />
				<rect
					x="203"
					y="35"
					width="106"
					height="143"
					rx="5"
					stroke="currentColor"
					strokeOpacity=".5"
				/>
				<path
					d="M219 56h21m-21 22h72m-72 12h61m-61 12h68m-68 24h72m-72 12h55m-55 12h63"
					stroke="currentColor"
					strokeOpacity=".55"
				/>
				<path d="M203 192h106M20 192h139" stroke="currentColor" strokeOpacity=".18" />
			</svg>
			<p>Observe. Connect. Put it into words.</p>
		</div>
	);
}

function ProjectPreview({
	project,
	featured = false
}: {
	project: ProjectListItem;
	featured?: boolean;
}) {
	return (
		<article
			className={`${styles.projectCard} ${featured ? styles.featured : ''}`}
			data-aos="fade-up"
		>
			<Link
				href={`/projects/${project.slug}`}
				className={styles.projectLink}
				aria-labelledby={`home-project-${project.slug}`}
			>
				<div className={styles.projectVisual}>
					{project.imageUrl ? (
						<Image
							src={project.imageUrl}
							alt={`Preview of ${project.title}`}
							fill
							sizes={
								featured
									? '(max-width: 700px) 90vw, (max-width: 1500px) 52vw, 750px'
									: '(max-width: 700px) 90vw, (max-width: 1500px) 44vw, 650px'
							}
						/>
					) : (
						<BuildDiagram />
					)}
					<span className={styles.visualArrow}>
						<ArrowUpRight size={20} aria-hidden="true" />
					</span>
				</div>
				<div className={styles.projectBody}>
					<div className={styles.projectMeta}>
						<span>
							{featured ? 'FEATURED / ' : ''}
							{project.category}
						</span>
						<time dateTime={project.date}>{project.date.slice(0, 4)}</time>
					</div>
					<h3 id={`home-project-${project.slug}`}>{project.title}</h3>
					<p className={styles.projectDescription}>{project.description}</p>
					<ul className={styles.tags} aria-label="Technologies">
						{project.techStack.slice(0, 3).map((tech) => (
							<li key={tech}>{tech}</li>
						))}
					</ul>
					<span className={styles.caseStudy}>
						Explore project <ArrowUpRight size={16} aria-hidden="true" />
					</span>
				</div>
			</Link>
		</article>
	);
}

export function HomeProjects({ projects }: { projects: ProjectListItem[] }) {
	if (!projects.length) return null;
	const featured = resolveFeaturedProject(projects) ?? projects[0];
	const latest = projects.filter((project) => project.slug !== featured.slug).slice(0, 2);
	return (
		<section className={styles.projects} aria-labelledby="home-projects-title">
			<div className={styles.sectionLabel} data-aos="fade">
				<span className={styles.labelDot} /> SELECTED WORK{' '}
				<span className={styles.sectionIndex}>03 / PROJECTS</span>
			</div>
			<div className={styles.projectsHeading}>
				<div data-aos="fade-up">
					<h2 id="home-projects-title">
						Ideas, built into
						<br />
						<span>something real.</span>
					</h2>
					<p>A selection of experiments and applications, built to solve practical problems.</p>
				</div>
				<div data-aos="fade-up" data-aos-delay="100">
					<BuildDiagram />
				</div>
			</div>
			<div className={styles.projectGrid}>
				<ProjectPreview project={featured} featured />
				{latest.map((project) => (
					<ProjectPreview key={project.slug} project={project} />
				))}
			</div>
			<div className={styles.projectsFooter} data-aos="fade">
				<span>EXPERIMENTS. APPLICATIONS. LESSONS LEARNED.</span>
				<Link href="/projects" className={styles.sectionLink}>
					View all projects{' '}
					<span className={styles.count}>{String(projects.length).padStart(2, '0')}</span>
					<ArrowRight size={18} aria-hidden="true" />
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
			<div className={styles.sectionLabel} data-aos="fade">
				<span className={styles.labelDot} /> WRITING & MEDIUM{' '}
				<span className={styles.sectionIndex}>04 / JOURNAL</span>
			</div>
			<div className={styles.writingGrid}>
				<div className={styles.writingIntro} data-aos="fade-up">
					<h2 id="home-writing-title">
						Things I learn.
						<br />
						<span>Notes I share.</span>
					</h2>
					<p>
						Thoughts on AI, data, and the work behind the projects. Written to make sense of what I
						learn.
					</p>
					<WritingDiagram />
					{medium && (
						<a
							href={medium.url}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.sectionLink}
						>
							Find me on Medium <ArrowUpRight size={17} aria-hidden="true" />
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					)}
				</div>
				<div className={styles.articles}>
					{posts.slice(0, 3).map((post, index) => (
						<article key={post.slug} className={styles.article} data-aos="fade-up">
							<Link
								href={`/blog/${post.slug}`}
								className={styles.articleLink}
								aria-labelledby={`home-article-${post.slug}`}
							>
								<div className={styles.articleMeta}>
									<span>
										{String(index + 1).padStart(2, '0')} / {post.tags[0] ?? post.category}
									</span>
									<time dateTime={post.date}>{post.dateLabel}</time>
								</div>
								<h3 id={`home-article-${post.slug}`}>{post.title}</h3>
								<p>{post.description}</p>
								<span className={styles.readArticle}>
									Read article <ArrowUpRight size={17} aria-hidden="true" />
								</span>
							</Link>
						</article>
					))}
					<Link
						href="/blog"
						className={`${styles.sectionLink} ${styles.archiveLink}`}
						data-aos="fade"
					>
						Browse the writing archive <ArrowRight size={18} aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
}
