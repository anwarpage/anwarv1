import type { Metadata } from 'next';
import Image from 'next/image';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Building2, Globe } from 'lucide-react';
import { getPublishedProjectBySlug, getPublishedProjectEntries } from '@/lib/projects-content';
import { parseExternalUrl } from '@/lib/external-url';
import { projectDetailCopyByLocale } from '@/content/projects';
import { MarkdownContent } from '@/components/ui/markdown-content';
import { GitHubIcon } from '@/components/ui/brand-icons';
import { ProjectContributors } from '@/components/projects/project-contributors';
import { LocaleText } from '@/hooks/use-locale';
import styles from '@/styles/project-detail.module.css';
import { ConfirmLink } from '@/components/ui/confirm-link';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
	return getPublishedProjectEntries();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const project = getPublishedProjectBySlug((await params).slug);
	if (!project) return {};
	return {
		title: project.title,
		description: project.description,
		alternates: { canonical: `/projects/${project.slug}` },
		...(project.imageUrl
			? {
					openGraph: {
						title: project.title,
						description: project.description,
						url: `/projects/${project.slug}`,
						images: [{ url: project.imageUrl, width: 1600, height: 900, alt: project.title }]
					},
					twitter: {
						card: 'summary_large_image',
						title: project.title,
						description: project.description,
						images: [project.imageUrl]
					}
				}
			: {})
	};
}

export default async function ProjectPage({ params }: Props) {
	const { slug } = await params;
	const project = getPublishedProjectBySlug(slug);
	if (!project) notFound();

	const projectHref = project.liveUrl;
	const projectDomain = projectHref ? parseExternalUrl(projectHref)?.domain : undefined;
	const en = projectDetailCopyByLocale.en;
	const id = projectDetailCopyByLocale.id;

	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.contentWrapper}>
				<div className={styles.projectLayout}>
					{/* Left Column: Sticky Project Briefing Rail (Architectural Inspector) */}
					<aside className={styles.sidebar} aria-label="Project briefing and metadata">
						<div className={styles.inspectorCard}>
							{/* 1. Description */}
							<div className={styles.inspectorSection}>
								<div className={styles.inspectorSectionHeader}>
									<span className={styles.metaLabel}>
										<LocaleText en={en.descriptionHeading} id={id.descriptionHeading} />
									</span>
								</div>
								<p className={styles.sidebarDescription}>
									<LocaleText en={project.description} id={project.descriptionId} />
								</p>
							</div>

							{/* 2. Links */}
							{(projectHref || project.githubLinks.length > 0) && (
								<div className={styles.inspectorSection}>
									<div className={styles.inspectorSectionHeader}>
										<span className={styles.metaLabel}>
											<LocaleText en={en.linksHeading} id={id.linksHeading} />
										</span>
									</div>
									<div className={styles.actionGroup}>
										{projectHref && (
											<ConfirmLink
												href={projectHref}
												label={project.title}
												className={styles.btnPrimary}
											>
												<span className={styles.btnLead}>
													<Globe size={15} aria-hidden="true" />
													<span className={styles.btnLabelStack}>
														<span>
															<LocaleText en={en.viewProjectLabel} id={id.viewProjectLabel} />
														</span>
														{projectDomain && <span className={styles.btnDomain}>{projectDomain}</span>}
													</span>
												</span>
												<span className={styles.btnIconBox} aria-hidden="true">
													<ArrowUpRight size={14} />
												</span>
											</ConfirmLink>
										)}
										{project.githubLinks.map((link, index) => (
											<ConfirmLink
												key={link.url}
												href={link.url}
												label={link.label ? `${project.title} (${link.label})` : project.title}
												className={styles.btnSecondary}
											>
												<span className={styles.btnLead}>
													<GitHubIcon size={15} aria-hidden="true" />
													<span>
														{link.label ? (
															link.label
														) : project.githubLinks.length > 1 ? (
															<LocaleText
																en={`${en.viewGithubLabel} ${index + 1}`}
																id={`${id.viewGithubLabel} ${index + 1}`}
															/>
														) : (
															<LocaleText en={en.viewGithubLabel} id={id.viewGithubLabel} />
														)}
													</span>
												</span>
												<span className={styles.btnIconBoxSecondary} aria-hidden="true">
													<ArrowUpRight size={13} />
												</span>
											</ConfirmLink>
										))}
									</div>
								</div>
							)}

							{/* 3. Contributors */}
							{project.team.length > 0 && (
								<div className={styles.inspectorSection}>
									<ProjectContributors team={project.team} />
								</div>
							)}

							{/* 4. Affiliated Institution */}
							<div className={styles.inspectorSection}>
								<div className={styles.inspectorSectionHeader}>
									<span className={styles.metaLabel}>
										<LocaleText en={en.institutionHeading} id={id.institutionHeading} />
									</span>
									{project.institution.length > 1 && (
										<span className={styles.metaCountBadge}>{project.institution.length}</span>
									)}
								</div>
								{project.institution.length > 0 ? (
									<ul className={styles.institutionList} aria-label="Affiliated institutions">
										{project.institution.map((inst, index) => (
											<li key={inst} className={styles.institutionItem}>
												<span className={styles.institutionIconWrap} aria-hidden="true">
													<Building2 size={13} />
												</span>
												<span className={styles.institutionName}>
													<LocaleText en={inst} id={project.institutionId[index] ?? inst} />
												</span>
											</li>
										))}
									</ul>
								) : (
									<span className={styles.institutionEmpty}>-</span>
								)}
							</div>

							{/* 5. Tech Stack */}
							{project.techStack.length > 0 && (
								<div className={styles.inspectorSection}>
									<div className={styles.inspectorSectionHeader}>
										<span className={styles.metaLabel}>
											<LocaleText en={en.techStackHeading} id={id.techStackHeading} />
										</span>
										<span className={styles.metaCountBadge}>{project.techStack.length}</span>
									</div>
									<div className={styles.techTagList}>
										{project.techStack.map((tech) => (
											<span key={tech} className={styles.techTag}>
												<span className={styles.techTagDot} aria-hidden="true" />
												<span>{tech}</span>
											</span>
										))}
									</div>
								</div>
							)}
						</div>
					</aside>

					{/* Right Column: Main Grid (Navigation, Title, Metadata Row, Visual Showcase & Narrative Canvas) */}
					<div className={styles.canvas}>
						{/* Project Header & Top Navigation in Main Grid */}
						<header className={styles.canvasHeader}>
							<div className={styles.canvasTopNav}>
								<Link href="/projects" className={styles.backLink}>
									<span className={styles.backIconWrap} aria-hidden="true">
										<ArrowLeft size={13} />
									</span>
									<span>
										<LocaleText en={en.backLabel} id={id.backLabel} />
									</span>
								</Link>
								<span className={styles.breadcrumbDivider} aria-hidden="true">
									/
								</span>
								<span className={styles.breadcrumbCurrent}>{project.category}</span>
							</div>

							<h1 className={styles.projectTitle}>{project.title}</h1>

							{/* Unboxed Metadata Row: Plain Publish Date on Left, Category & Type Badges on Right */}
							<div className={styles.metaRow} aria-label="Project specifications">
								<div className={styles.publishMeta}>
									<span className={styles.publishKey}>
										<LocaleText en={en.publishKey} id={id.publishKey} />
									</span>
									<time dateTime={project.date} className={styles.publishVal}>
										{project.dateLabel}
									</time>
								</div>

								<div className={styles.badgeGroup}>
									<span className={styles.metaBadge}>
										<span className={styles.badgeKey}>
											<LocaleText en={en.categoryKey} id={id.categoryKey} />
										</span>
										<span className={styles.badgeVal}>{project.category}</span>
									</span>
									<span className={`${styles.metaBadge} ${styles.metaBadgeAccent}`}>
										<span className={styles.badgeKey}>
											<LocaleText en={en.typeKey} id={id.typeKey} />
										</span>
										<span className={styles.badgeVal}>{project.projectType}</span>
									</span>
								</div>
							</div>
						</header>

						{/* Cinematic Showcase Hero Image */}
						{project.imageUrl && (
							<figure className={styles.showcaseFigure}>
								<Image
									src={project.imageUrl}
									alt={`${project.title} preview`}
									width={1600}
									height={900}
									preload
									sizes="(min-width: 1200px) 62rem, 100vw"
									className={styles.showcaseImage}
								/>
							</figure>
						)}

						{/* Editorial Case Study Content */}
						<article className={styles.caseStudySection}>
							<MarkdownContent html={project.contentHtml} />
						</article>

						{/* Modern SaaS Indexed Tags Footer */}
						{project.tags.length > 0 && (
							<footer className={styles.articleFooterTags} aria-label="Project tags">
								<div className={styles.tagsHeader}>
									<span className={styles.tagsHeadingLabel}>
										<LocaleText en={en.tagsHeading} id={id.tagsHeading} />
									</span>
									<span className={styles.tagsHeadingLine} aria-hidden="true" />
								</div>
								<div className={styles.modernTagList}>
									{project.tags.map((tag) => (
										<span key={tag} className={styles.modernTagPill}>
											<span className={styles.modernTagHash} aria-hidden="true">
												#
											</span>
											<span>{tag}</span>
										</span>
									))}
								</div>
							</footer>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
