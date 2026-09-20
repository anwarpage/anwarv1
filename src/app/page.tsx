import type { Metadata } from 'next';
import { siteSeo } from '@/lib/config/seo';
import { HomeHero } from '@/components/home-hero';
import { HomeAbout, HomeTechStack } from '@/components/home-sections';
import { HomeProjects, HomeWriting } from '@/components/home-highlights';
import { getPublishedProjects } from '@/lib/server/projects-content';
import { getPublishedBlogPosts } from '@/lib/server/blog-content';
import ui from '@/components/home-ui.module.css';

export const metadata: Metadata = {
	title: { absolute: siteSeo.defaultTitle },
	description: siteSeo.description
};

export default function HomePage() {
	// The owner confirms the Blog archive mirrors all of their Medium articles.
	const projects = getPublishedProjects();
	const posts = getPublishedBlogPosts();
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
