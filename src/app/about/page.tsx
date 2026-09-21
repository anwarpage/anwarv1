import type { Metadata } from 'next';
import Image from 'next/image';
import { Bot, Brain, Download, Globe, GraduationCap, MapPin, Server, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
	education,
	experiences,
	expertiseAreas,
	profileData,
	shortDescription,
	aboutPageCopy,
	type ResumeTimelineItem
} from '@/lib/content/resume/page';
import { DescriptionBlock } from '@/components/description-block';
import { DuckNote } from '@/components/duck-note';
import styles from '@/components/interior.module.css';

export const metadata: Metadata = { title: 'About', description: aboutPageCopy.seoDescription };
const icons: Record<string, LucideIcon> = {
	brain: Brain,
	bot: Bot,
	sparkles: Sparkles,
	server: Server
};

function Journey({ title, items }: { title: string; items: readonly ResumeTimelineItem[] }) {
	if (!items.length) return null;
	return (
		<section className={styles.journey}>
			<h2>{title}</h2>
			<div className={styles.timeline}>
				{items.map((item) => (
					<article className={styles.timelineCard} key={item.title + item.period}>
						<p className={styles.meta}>{item.period}</p>
						<div className={styles.timelineTop}>
							{item.logo && <Image src={item.logo} alt="" width={44} height={44} />}
							<div>
								<h3>{item.title}</h3>
								<p>{item.organization}</p>
							</div>
						</div>
						<div className={styles.meta}>
							{[item.location, item.gpa, item.activityType].filter(Boolean).map((value) => (
								<span key={value}>{value}</span>
							))}
						</div>
						<DescriptionBlock description={item.description} />
					</article>
				))}
			</div>
		</section>
	);
}

export default function AboutPage() {
	const facts = [
		{ Icon: MapPin, text: profileData.basedIn },
		{ Icon: GraduationCap, text: profileData.currently },
		{ Icon: Globe, text: profileData.languages }
	];
	return (
		<div className={styles.page}>
			<header className={styles.profile}>
				<div className={styles.portrait}>
					<Image
						src={profileData.photo}
						alt={profileData.name}
						fill
						sizes="(max-width:600px) 288px, 400px"
						loading="eager"
					/>
					<span className={styles.portraitLabel}>A human. Still learning.</span>
				</div>
				<div>
					<p className={styles.label}>A little more about me</p>
					<h1 className={styles.title}>
						I&apos;m Anwar.
						<br />
						<em>Curiosity comes first.</em>
					</h1>
					<p className={styles.intro}>{shortDescription}</p>
					<div className={styles.facts}>
						{facts.map(({ Icon, text }) => (
							<p className={styles.fact} key={text}>
								<Icon size={17} aria-hidden="true" />
								{text}
							</p>
						))}
					</div>
					<a
						href="/documents/resume.pdf"
						download={aboutPageCopy.downloadResumeFileName}
						className={styles.button}
					>
						<Download size={17} aria-hidden="true" />
						Download resume
					</a>
				</div>
			</header>
			<section className={styles.expertise}>
				<div className={styles.sectionHead}>
					<h2>Where I put my curiosity to work.</h2>
				</div>
				<div className={styles.expertiseGrid}>
					{expertiseAreas.map((area) => {
						const Icon = icons[area.icon] ?? Brain;
						return (
							<article key={area.title}>
								<Icon size={24} aria-hidden="true" />
								<div>
									<h3>{area.title}</h3>
									<p>{area.description}</p>
								</div>
							</article>
						);
					})}
				</div>
			</section>
			<Journey title="Experience" items={experiences} />
			<Journey title="Education" items={education} />
			<div className={styles.note}>
				<DuckNote>My rubber duck knows my entire career plan. It has notes.</DuckNote>
			</div>
		</div>
	);
}
