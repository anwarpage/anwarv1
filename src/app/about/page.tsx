import type { Metadata } from 'next';
import Image from 'next/image';
import { Bot, Brain, Download, Globe, MapPin, Server, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
	aboutPageCopy,
	education,
	experiences,
	expertiseAreas,
	profileCards,
	shortDescription,
	type ResumeTimelineItem
} from '@/content/about';
import { profile } from '@/content/site';
import { DescriptionBlock } from '@/components/about/description-block';
import { ProfileCardDeck } from '@/components/about/profile-card-deck';
import { DuckNote } from '@/components/ui/duck-note';
import styles from '@/styles/interior.module.css';

export const metadata: Metadata = {
	title: 'About',
	description: aboutPageCopy.seoDescription,
	alternates: { canonical: '/about' }
};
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
				{items.map((item) => {
					const secondaryMeta = [item.location, item.gpa, item.activityType].filter(
						(value): value is string => Boolean(value)
					);
					return (
						<article className={styles.timelineCard} key={item.title + item.period}>
							<div className={styles.timelineHeader}>
								<p className={styles.timelinePeriod}>{item.period}</p>
								<div className={styles.timelineTop}>
									{item.logo && <Image src={item.logo} alt="" width={44} height={44} />}
									<div>
										<h3>{item.title}</h3>
										<p>{item.organization}</p>
									</div>
								</div>
							</div>
							{secondaryMeta.length > 0 && (
								<ul className={styles.timelineMetaList}>
									{secondaryMeta.map((value) => (
										<li key={value}>{value}</li>
									))}
								</ul>
							)}
							<DescriptionBlock description={item.description} />
						</article>
					);
				})}
			</div>
		</section>
	);
}

export default function AboutPage() {
	const facts = [
		{ Icon: MapPin, text: profile.basedIn },
		{ Icon: Globe, text: profile.languages }
	];

	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<header className={styles.profile}>
				<ProfileCardDeck cards={profileCards} />

				<div className={styles.profileCopy}>
					<p className={styles.label}>{aboutPageCopy.label}</p>
					<h1 className={styles.title}>
						{aboutPageCopy.titleLead}
						<br />
						<em>{aboutPageCopy.titleEmphasis}</em>
					</h1>
					<p className={styles.intro}>{shortDescription}</p>
					<div className={styles.facts}>
						{facts.map(({ Icon, text }) => (
							<p className={styles.fact} key={text}>
								<Icon size={17} aria-hidden="true" />
								<span>{text}</span>
							</p>
						))}
					</div>
					<a
						href="/documents/resume.pdf"
						download={aboutPageCopy.downloadResumeFileName}
						className={styles.button}
					>
						<Download size={17} aria-hidden="true" />
						{aboutPageCopy.resumeButtonLabel}
					</a>
				</div>
			</header>

			<section className={styles.expertise}>
				<div className={styles.sectionHead}>
					<h2>{aboutPageCopy.expertiseHeading}</h2>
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

			<Journey title={aboutPageCopy.journeyTitles.education} items={education} />
			<Journey title={aboutPageCopy.journeyTitles.experience} items={experiences} />

			<div className={styles.note}>
				<DuckNote mood="wink">{aboutPageCopy.duckNote}</DuckNote>
			</div>
		</div>
	);
}
