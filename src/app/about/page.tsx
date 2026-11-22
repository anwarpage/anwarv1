import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Bot, Brain, Download, Globe, MapPin, Server, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import {
	aboutPageCopy,
	aboutPageCopyByLocale,
	expertiseAreasByLocale,
	getEducation,
	getExperiences,
	profileCards,
	shortDescriptionByLocale,
	type ResumeTimelineItem
} from '@/content/about';
import { profile, type Locale } from '@/content/site';
import { DescriptionBlock } from '@/components/about/description-block';
import { ProfileCardDeck } from '@/components/about/profile-card-deck';
import { DuckNote } from '@/components/ui/duck-note';
import { LocaleText } from '@/hooks/use-locale';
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

function AboutBody({ locale }: { locale: Locale }) {
	const copy = aboutPageCopyByLocale[locale];
	const areas = expertiseAreasByLocale[locale];
	const edu = getEducation(locale);
	const exp = getExperiences(locale);

	return (
		<>
			<header className={styles.profile}>
				<ProfileCardDeck cards={profileCards} />

				<div className={styles.profileCopy}>
					<p className={styles.label}>{copy.label}</p>
					<h1 className={styles.title}>
						{copy.titleLead}
						<br />
						<em>{copy.titleEmphasis}</em>
					</h1>
					<p className={styles.intro}>{shortDescriptionByLocale[locale]}</p>
					<div className={styles.facts}>
						<p className={styles.fact}>
							<MapPin size={17} aria-hidden="true" />
							<span>{profile.basedIn}</span>
						</p>
						<p className={styles.fact}>
							<Globe size={17} aria-hidden="true" />
							<span>{copy.languagesValue}</span>
						</p>
					</div>
					<div className={styles.profileActions}>
						<a
							href="/documents/resume.pdf"
							download={copy.downloadResumeFileName}
							className={styles.button}
						>
							<Download size={17} aria-hidden="true" />
							{copy.resumeButtonLabel}
						</a>
						<Link href={profile.beliefs} className={`${styles.button} ${styles.buttonOutline}`}>
							{copy.beliefsButtonLabel}
							<ArrowUpRight size={16} aria-hidden="true" />
						</Link>
					</div>
				</div>
			</header>

			<section className={styles.expertise}>
				<div className={styles.sectionHead}>
					<h2>{copy.expertiseHeading}</h2>
				</div>
				<div className={styles.expertiseGrid}>
					{areas.map((area) => {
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

			<Journey title={copy.journeyTitles.education} items={edu} />
			<Journey title={copy.journeyTitles.experience} items={exp} />

			<div className={styles.note}>
				<DuckNote mood="wink">{copy.duckNote}</DuckNote>
			</div>
		</>
	);
}

export default function AboutPage() {
	return (
		<div className={`${styles.page} ${styles.pageWide}`}>
			<div className={styles.gridBackground} aria-hidden="true" />
			<LocaleText en={<AboutBody locale="en" />} id={<AboutBody locale="id" />} />
		</div>
	);
}
