import Image from 'next/image';
import { NeuralNetwork } from '@/components/neural-network';
import { DuckNote } from '@/components/duck-note';
import { ArrowUpRight, Code2, Layers3, Wrench } from 'lucide-react';
import { TransitionLink as Link } from '@/components/page-transition';
import { profile, socialLinks } from '@/lib/config/site';
import { homeTechGroups, homeTechStackItems } from '@/lib/content/home';
import styles from './home-sections.module.css';
import ui from './home-ui.module.css';

export function HomeAbout({
	projectCount,
	mediumCount
}: {
	projectCount: number;
	mediumCount: number;
}) {
	const medium = socialLinks.find((link) => link.icon === 'medium');
	return (
		<section className={styles.about} aria-labelledby="home-about-title">
			<h2 id="home-about-title" className={`${ui.title} ${styles.aboutTitle}`} data-aos="fade-up">
				A little <em>about me.</em>
			</h2>
			<div className={styles.aboutCopy} data-aos="fade-up">
				<p>
					I&apos;m {profile.name}, an <em>Information Technology student</em> at Universitas Islam
					Negeri Antasari Banjarmasin, exploring the intersection of machine learning, data, and
					artificial intelligence.
				</p>
				<p>
					My work revolves around building data-driven systems, experimenting with machine learning,
					and turning complex data into practical insights. I&apos;m particularly interested in how
					AI can move beyond experiments and become useful solutions for real-world problems.
				</p>
				<Link href={profile.about} className={ui.link}>
					More about me <ArrowUpRight size={17} aria-hidden="true" />
				</Link>
			</div>
			<NeuralNetwork />
			<dl className={styles.stats} data-aos="fade-up">
				<div className={styles.stat}>
					<dt>
						<Link href="/projects">
							Featured Projects <ArrowUpRight size={15} aria-hidden="true" />
						</Link>
					</dt>
					<dd>{String(projectCount).padStart(2, '0')}</dd>
				</div>
				<div className={styles.stat}>
					<dt>
						{medium ? (
							<a href={medium.url} target="_blank" rel="noopener noreferrer">
								Articles on Medium <ArrowUpRight size={15} aria-hidden="true" />
								<span className="sr-only"> (opens in a new tab)</span>
							</a>
						) : (
							'Articles on Medium'
						)}
					</dt>
					<dd>{String(mediumCount).padStart(2, '0')}</dd>
				</div>
			</dl>
		</section>
	);
}

const groupIcons = { languages: Code2, frameworks: Layers3, tools: Wrench };

export function HomeTechStack() {
	return (
		<section className={styles.stack} aria-labelledby="home-stack-title">
			<div className={styles.stackHeading} data-aos="fade-up">
				<h2 id="home-stack-title" className={ui.title}>
					My everyday <em>toolkit.</em>
				</h2>
				<p className={ui.intro}>
					The languages, frameworks, and tools I use to move between data, models, and the web.
				</p>
			</div>
			<div className={styles.groups}>
				{homeTechGroups.map((group, index) => {
					const Icon = groupIcons[group.id];
					return (
						<article
							key={group.id}
							className={styles.group}
							data-aos="fade-up"
							data-aos-delay={index * 75}
						>
							<div className={styles.groupHeading}>
								<span className={styles.groupIcon}>
									<Icon size={23} strokeWidth={1.6} aria-hidden="true" />
								</span>
								<h3>{group.title}</h3>
								<p>{group.description}</p>
							</div>
							<ul className={styles.techList}>
								{homeTechStackItems
									.filter((item) => item.group === group.id)
									.map((item) => (
										<li key={item.name}>
											<span className={styles.techIcon}>
												<Image
													src={item.icon}
													alt=""
													width={23}
													height={23}
													unoptimized
													style={{ transform: `scale(${item.scale ?? 1})` }}
												/>
											</span>
											<span>{item.name}</span>
										</li>
									))}
							</ul>
						</article>
					);
				})}
			</div>
			<div className={styles.stackNote} data-aos="fade">
				<DuckNote>My debugging partner has zero dependencies. And a beak.</DuckNote>
			</div>
		</section>
	);
}
