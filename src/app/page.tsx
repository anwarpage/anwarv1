import type { Metadata } from 'next';
import { siteSeo } from '@/lib/config/seo';
import { HomeHero } from '@/components/home-hero';
import { HomeAbout, HomeTechStack } from '@/components/home-sections';
import { HomeProjects, HomeWriting } from '@/components/home-highlights';
import { getPublishedProjects } from '@/lib/server/projects-content';
import { mediumArticles } from '@/lib/content/medium';
import ui from '@/components/home-ui.module.css';

export const metadata: Metadata = {
	title: { absolute: siteSeo.defaultTitle },
	description: siteSeo.description
};

export default function HomePage() {
	const projects = getPublishedProjects();
	const posts = mediumArticles;
	return (
		<>
			<HomeHero />
			<div className={ui.sections}>
				<HomeAbout projectCount={projects.length} mediumCount={posts.length} />
				<HomeTechStack />
				<HomeProjects projects={projects} />
				<HomeWriting posts={posts} />
			</div>
		</>
	);
}
