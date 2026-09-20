import Image from 'next/image';
import { NeuralNetwork } from '@/components/neural-network';
import { ArrowUpRight, Code2, Layers3, Wrench } from 'lucide-react';
import { TransitionLink as Link } from '@/components/page-transition';
import { profile, socialLinks } from '@/lib/config/site';
import { homeTechGroups, homeTechStackItems } from '@/lib/content/home';
import styles from './home-sections.module.css';

export function HomeAbout({
	projectCount,
	mediumCount
}: {
	projectCount: number;
	mediumCount: number;
}) {
	const medium = socialLinks.find((link) => link.icon === 'medium')!;
	return (
		<section className={styles.about} aria-labelledby="home-about-title">
			<div className={styles.sectionLabel} data-aos="fade">
				<span className={styles.labelDot} /> A LITTLE ABOUT ME{' '}
				<span className={styles.sectionIndex}>01 / ABOUT</span>
			</div>
			<div className={styles.aboutGrid}>
				<div className={styles.aboutCopy} data-aos="fade-up">
					<h2 id="home-about-title">
						Learning by doing.
						<br />
						<span>Building with purpose.</span>
					</h2>
					<p>
						I&apos;m {profile.name}, an <em>Information Technology student</em> at Universitas Islam
						Negeri Antasari Banjarmasin, interested in machine learning, data, and web development.
					</p>
					<p>
						Over the past few years, I&apos;ve worked on projects involving AI and web development.
						Along the way, I&apos;ve built practical applications and explored how technology can
						solve everyday problems.
					</p>
					<Link href={profile.about} className={styles.textLink}>
						More about me <ArrowUpRight size={17} aria-hidden="true" />
					</Link>
				</div>
				<NeuralNetwork />
			</div>
			<div className={styles.aboutBottom} data-aos="fade-up">
				<p className={styles.aboutNote}>
					Always learning.
					<br />
					Always building something.
				</p>
				<dl className={styles.stats}>
					<div className={styles.stat}>
						<dt>
							<Link href="/projects">
								Featured Projects <ArrowUpRight size={16} aria-hidden="true" />
							</Link>
						</dt>
						<dd>{String(projectCount).padStart(2, '0')}</dd>
					</div>
					<div className={styles.stat}>
						<dt>
							<a href={medium.url} target="_blank" rel="noopener noreferrer">
								Articles on Medium <ArrowUpRight size={16} aria-hidden="true" />
								<span className="sr-only"> (opens in a new tab)</span>
							</a>
						</dt>
						<dd>{String(mediumCount).padStart(2, '0')}</dd>
					</div>
				</dl>
			</div>
		</section>
	);
}

const groupIcons = { languages: Code2, frameworks: Layers3, tools: Wrench };

export function HomeTechStack() {
	return (
		<section className={styles.stack} aria-labelledby="home-stack-title">
			<div className={styles.sectionLabel} data-aos="fade">
				<span className={styles.labelDot} /> THE TOOLKIT{' '}
				<span className={styles.sectionIndex}>02 / TECH STACK</span>
			</div>
			<div className={styles.stackHeading} data-aos="fade-up">
				<h2 id="home-stack-title">
					Good ideas.
					<br />
					<span>The right tools.</span>
				</h2>
				<p>
					A practical stack for exploring data, building intelligent systems, and bringing them to
					the web.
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
							<div className={styles.groupTop}>
								<Icon size={21} strokeWidth={1.5} aria-hidden="true" />
								<span>0{index + 1}</span>
							</div>
							<h3>{group.title}</h3>
							<p>{group.description}</p>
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
			<div className={styles.stackFooter} data-aos="fade">
				<span>FROM EXPERIMENT TO EXPERIENCE</span>
				<span>Built with curiosity. Refined through practice.</span>
			</div>
		</section>
	);
}
