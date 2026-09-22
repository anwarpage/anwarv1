import type { Metadata } from 'next';
import Image from 'next/image';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { getPublishedProjectBySlug, getPublishedProjectEntries } from '@/lib/projects-content';
import { projectDetailCopy } from '@/content/projects/copy';
import { MarkdownContent } from '@/components/ui/markdown-content';
import { GitHubIcon } from '@/components/ui/brand-icons';
import 'highlight.js/styles/github.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return getPublishedProjectEntries();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const project = getPublishedProjectBySlug((await params).slug);
	return project ? { title: `${project.title} - Projects`, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
	const project = getPublishedProjectBySlug((await params).slug);
	if (!project) notFound();
	const projectHref = project.liveUrl;
	return (
		<div className="detail-shell">
			<Link href="/projects" className="back-link">
				<ArrowLeft size={16} />
				{projectDetailCopy.backLabel}
			</Link>
			<header className="detail-header">
				<h1>{project.title}</h1>
				<div className="detail-meta">
					<span>
						<CalendarDays size={14} />
						{project.dateLabel}
					</span>
					<span>{project.category}</span>
					<span>{project.projectType}</span>
				</div>
			</header>
			<div className="detail-grid">
				<aside className="detail-side">
					{(projectHref || project.githubUrl) && (
						<section>
							<h3>{projectDetailCopy.linksHeading}</h3>
							<div className="action-row">
								{projectHref && (
									<a
										href={projectHref}
										target={projectHref.startsWith('http') ? '_blank' : undefined}
										rel={projectHref.startsWith('http') ? 'noopener noreferrer' : undefined}
										className="primary-action"
									>
										{projectDetailCopy.viewProjectLabel}
										<ArrowUpRight size={15} />
									</a>
								)}
								{project.githubUrl && (
									<a
										href={project.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="secondary-action"
									>
										{projectDetailCopy.viewGithubLabel}
										<GitHubIcon size={15} />
									</a>
								)}
							</div>
						</section>
					)}
					{project.team.length > 0 && (
						<section>
							<h3>{projectDetailCopy.teamHeading}</h3>
							<p>{project.team.join(', ')}</p>
						</section>
					)}
					{project.tags.length > 0 && (
						<section>
							<h3>{projectDetailCopy.tagsHeading}</h3>
							<div className="chip-row">
								{project.tags.map((tag) => (
									<span key={tag}>{tag}</span>
								))}
							</div>
						</section>
					)}
					{project.techStack.length > 0 && (
						<section>
							<h3>{projectDetailCopy.techStackHeading}</h3>
							<div className="chip-row">
								{project.techStack.map((tech) => (
									<span key={tech}>{tech}</span>
								))}
							</div>
						</section>
					)}
				</aside>
				<article className="detail-article">
					{project.imageUrl && (
						<figure className="detail-cover">
							<Image
								src={project.imageUrl}
								alt={`${project.title} preview`}
								width={1600}
								height={900}
								sizes="(min-width: 1024px) 75vw, 100vw"
								loading="eager"
							/>
						</figure>
					)}
					<MarkdownContent html={project.contentHtml} />
				</article>
			</div>
		</div>
	);
}
