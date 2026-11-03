import type { Metadata } from 'next';
import { getPublishedProjects, resolveFeaturedProject } from '@/lib/projects-content';
import { projectsPageCopy } from '@/content/projects';
import { ProjectsBrowser } from '@/components/projects/projects-browser';
import { HomeArtwork } from '@/components/home/home-artwork';
import styles from '@/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'Projects',
	description: projectsPageCopy.seoDescription,
	alternates: { canonical: '/projects' }
};

export default function ProjectsPage() {
	const projects = getPublishedProjects();
	const featured = resolveFeaturedProject(projects);
	const ordered = featured
		? [featured, ...projects.filter((p) => p.slug !== featured.slug)]
		: projects;
	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={`${styles.header} ${styles.projectsHeader}`}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>{projectsPageCopy.label}</p>
					<h1 className={styles.title}>
						{projectsPageCopy.headingLead}
						<br />
						<em>{projectsPageCopy.headingEmphasis}</em>
					</h1>
					<p className={styles.intro}>{projectsPageCopy.intro}</p>
				</div>
				<div className={`${styles.headerArt} ${styles.projectsArt}`}>
					<HomeArtwork kind="project" />
				</div>
			</header>
			<ProjectsBrowser projects={ordered} />
		</div>
	);
}
