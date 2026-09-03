import type { Metadata } from 'next';
import Image from 'next/image';
import { homeSectionCopy, homeTechStackItems } from '@/lib/content/home';
import { siteSeo } from '@/lib/config/seo';
import { HomeHero } from '@/components/home-hero';

export const metadata: Metadata = {
	title: { absolute: siteSeo.defaultTitle },
	description: siteSeo.description
};

export default function HomePage() {
	return (
		<>
			<HomeHero />
			<div className="mx-auto max-w-6xl px-7 md:px-9 lg:px-10">
				<section className="py-10 sm:py-12">
					<h2 className="type-section-title">{homeSectionCopy.techStackTitle}</h2>
					<div className="tech-grid">
						{homeTechStackItems.map((item) => (
							<div key={item.name} className="tech-stack-item">
								<div className="tech-icon-shell">
									<Image
										src={item.icon}
										alt={item.name}
										width={26}
										height={26}
										unoptimized
										style={{ transform: `scale(${item.scale ?? 1})` }}
									/>
									<span>{item.fallback}</span>
								</div>
								<p>{item.name}</p>
							</div>
						))}
					</div>
				</section>
			</div>
		</>
	);
}
