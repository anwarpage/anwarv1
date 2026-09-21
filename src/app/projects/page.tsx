import type { Metadata } from 'next';
import { getPublishedProjects, resolveFeaturedProject } from '@/lib/server/projects-content';
import { projectsPageCopy } from '@/lib/content/projects/page';
import { ProjectsBrowser } from '@/components/projects-browser';
import { HomeArtwork } from '@/components/home-artwork';
import styles from '@/components/interior.module.css';

export const metadata: Metadata = {
	title: 'Projects',
	description: projectsPageCopy.seoDescription
};

export default function ProjectsPage() {
	const projects = getPublishedProjects();
	const featured = resolveFeaturedProject(projects);
	const ordered = featured
		? [featured, ...projects.filter((p) => p.slug !== featured.slug)]
		: projects;
	return (
		<div className={styles.page}>
			<header className={styles.header}>
				<div className={styles.headerCopy}>
					<p className={styles.label}>Projects</p>
					<h1 className={styles.title}>
						Built with curiosity.
						<br />
						<em>Made to be useful.</em>
					</h1>
					<p className={styles.intro}>
						A collection of applications, experiments, and lessons learned along the way. From
						working with data to putting ideas into people&apos;s hands.
					</p>
				</div>
				<div className={styles.headerArt}>
					<HomeArtwork kind="project" />
				</div>
			</header>
			<ProjectsBrowser projects={ordered} />
		</div>
	);
}
