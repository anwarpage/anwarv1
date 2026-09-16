import type { Metadata } from 'next';
import Image from 'next/image';
import { TransitionLink as Link } from '@/components/page-transition';
import { projectsPageCopy } from '@/lib/content/projects/page';
import { getPublishedProjects, resolveFeaturedProject } from '@/lib/server/projects-content';
import { ProjectsBrowser } from '@/components/projects-browser';
import { GitHubIcon } from '@/components/brand-icons';

export const metadata: Metadata = {
	title: 'Projects',
	description: projectsPageCopy.seoDescription
};

export default function ProjectsPage() {
	const projects = getPublishedProjects();
	const featured = resolveFeaturedProject(projects);
	return (
		<div className="page-shell">
			<header className="page-header">
				<h1>{projectsPageCopy.title}</h1>
				<p>{projectsPageCopy.description}</p>
			</header>
			{featured && (
				<section className="featured-section" aria-label={projectsPageCopy.featuredLabel}>
					<span className="eyebrow">{projectsPageCopy.featuredLabel}</span>
					<article className="featured-card">
						{featured.imageUrl && (
							<div className="featured-image">
								<Image
									src={featured.imageUrl}
									alt=""
									fill
									sizes="(min-width: 768px) 53vw, 100vw"
									loading="eager"
								/>
							</div>
						)}
						<div className="featured-body">
							<div className="featured-meta">
								<span>{featured.dateLabel}</span>
								<span>{featured.category}</span>
							</div>
							<h2>
								<Link href={`/projects/${featured.slug}`}>{featured.title}</Link>
							</h2>
							<p>{featured.description}</p>
							<div className="chip-row">
								{featured.techStack.slice(0, 4).map((tech) => (
									<span key={tech}>{tech}</span>
								))}
							</div>
							<div className="action-row">
								<Link href={`/projects/${featured.slug}`} className="primary-action">
									{projectsPageCopy.detailButtonLabel}
								</Link>
								{featured.githubUrl && (
									<a
										href={featured.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="secondary-action"
									>
										<GitHubIcon size={17} />
										GitHub
									</a>
								)}
							</div>
						</div>
					</article>
				</section>
			)}
			<section className="pb-14">
				<ProjectsBrowser projects={projects} />
			</section>
		</div>
	);
}
