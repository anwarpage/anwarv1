'use client';

import Image from 'next/image';
import { NeuralNetwork } from '@/components/home/neural-network';
import { DuckNote } from '@/components/ui/duck-note';
import { ArrowUpRight, Code2, Layers3, Wrench } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { profile } from '@/content/site';
import {
	homeAboutCopyByLocale,
	homeStackCopyByLocale,
	homeTechGroupsByLocale,
	homeTechStackItems
} from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import styles from './home-sections.module.css';
import ui from '@/styles/home-ui.module.css';

// Renders content strings inline: `{name}` resolves to profile.name,
// `*text*` segments render as <em>. Keeps all copy in src/content.
function renderInline(text: string) {
	const parts = text.split(/(\{name\}|\*[^*]+\*)/g).filter(Boolean);
	return parts.map((part, index) => {
		if (part === '{name}') return profile.name;
		if (part.startsWith('*') && part.endsWith('*')) {
			return <em key={index}>{part.slice(1, -1)}</em>;
		}
		return part;
	});
}

export function HomeAbout({
	projectCount,
	postCount
}: {
	projectCount: number;
	postCount: number;
}) {
	const [locale] = useLocale();
	const copy = homeAboutCopyByLocale[locale];
	return (
		<section className={styles.about} aria-labelledby="home-about-title">
			<h2
				id="home-about-title"
				className={`${ui.title} ${styles.aboutTitle}`}
				data-reveal="fade-up"
			>
				{copy.titleLead} <em>{copy.titleEmphasis}</em>
			</h2>
			<div className={styles.aboutCopy} data-reveal="fade-up">
				{copy.paragraphs.map((paragraph) => (
					<p key={paragraph.slice(0, 24)}>{renderInline(paragraph)}</p>
				))}
				<Link href={profile.about} className={ui.link}>
					{copy.linkLabel} <ArrowUpRight size={17} aria-hidden="true" />
				</Link>
			</div>
			<NeuralNetwork />
			<dl className={styles.stats} data-reveal="fade-up">
				<div className={styles.stat}>
					<dt>
						<Link href="/projects">
							{copy.stats.projectsLabel} <ArrowUpRight size={15} aria-hidden="true" />
						</Link>
					</dt>
					<dd>{String(projectCount).padStart(2, '0')}</dd>
				</div>
				<div className={styles.stat}>
					<dt>
						<Link href="/blog">
							{copy.stats.articlesLabel} <ArrowUpRight size={15} aria-hidden="true" />
						</Link>
					</dt>
					<dd>{String(postCount).padStart(2, '0')}</dd>
				</div>
			</dl>
		</section>
	);
}

const groupIcons = { languages: Code2, frameworks: Layers3, tools: Wrench };

export function HomeTechStack() {
	const [locale] = useLocale();
	const copy = homeStackCopyByLocale[locale];
	const groups = homeTechGroupsByLocale[locale];
	return (
		<section className={styles.stack} aria-labelledby="home-stack-title">
			<div className={styles.stackHeading} data-reveal="fade-up">
				<h2 id="home-stack-title" className={ui.title}>
					{copy.titleLead} <em>{copy.titleEmphasis}</em>
				</h2>
				<p className={ui.intro}>{copy.intro}</p>
			</div>
			<div className={styles.groups}>
				{groups.map((group, index) => {
					const Icon = groupIcons[group.id];
					return (
						<article
							key={group.id}
							className={styles.group}
							data-reveal="fade-up"
							data-reveal-delay={index * 75}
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
			<div className={styles.stackNote} data-reveal="fade">
				<DuckNote>{copy.duckNote}</DuckNote>
			</div>
		</section>
	);
}
