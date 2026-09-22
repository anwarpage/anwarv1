import type { Metadata } from 'next';
import { siteSeo } from '@/content/seo';
import { HomeHero } from '@/components/sections/home-hero';
import { HomeAbout, HomeTechStack } from '@/components/sections/home-sections';
import { HomeProjects, HomeWriting } from '@/components/sections/home-highlights';
import { getPublishedProjects } from '@/lib/projects-content';
import { getPublishedBlogPosts } from '@/lib/blog-content';
import ui from '@/components/styles/home-ui.module.css';

export const metadata: Metadata = {
	title: { absolute: siteSeo.defaultTitle },
	description: siteSeo.description
};

export default function HomePage() {
	const projects = getPublishedProjects();
	const posts = getPublishedBlogPosts();
	return (
		<>
			<HomeHero />
			<div className={ui.sections}>
				<HomeAbout projectCount={projects.length} postCount={posts.length} />
				<HomeTechStack />
				<HomeProjects projects={projects} />
				<HomeWriting posts={posts} />
			</div>
		</>
	);
}
