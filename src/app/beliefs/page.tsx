import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { beliefsByLocale, beliefsPageCopy, beliefsPageCopyByLocale } from '@/content/beliefs';
import { profile, type Locale } from '@/content/site';
import { HomeArtwork } from '@/components/home/home-artwork';
import { TransitionLink as Link } from '@/components/layout/page-transition';
import { DuckNote } from '@/components/ui/duck-note';
import { LocaleText } from '@/hooks/use-locale';
import interiorStyles from '@/styles/interior.module.css';
import styles from './beliefs.module.css';

export const metadata: Metadata = {
	title: beliefsPageCopy.seoTitle,
	description: beliefsPageCopy.seoDescription,
	alternates: { canonical: '/beliefs' }
};

function BeliefsBody({ locale }: { locale: Locale }) {
	const copy = beliefsPageCopyByLocale[locale];
	const beliefs = beliefsByLocale[locale];

	return (
		<>
			<header className={`${interiorStyles.header} ${interiorStyles.blogHeader}`}>
				<div className={interiorStyles.headerCopy}>
					<p className={interiorStyles.label}>{copy.label}</p>
					<h1 className={interiorStyles.title}>
						{copy.headingLead}
						<br />
						<em>{copy.headingEmphasis}</em>
					</h1>
					<p className={interiorStyles.intro}>{copy.intro}</p>
				</div>
				<div className={`${interiorStyles.headerArt} ${interiorStyles.blogArt}`}>
					<HomeArtwork kind="beliefs" />
				</div>
			</header>

			<div className={styles.topBar}>
				<Link href={profile.about} className={styles.backLink}>
					<ArrowLeft size={15} aria-hidden="true" />
					<span>{copy.backToAboutLabel}</span>
				</Link>
			</div>

			<article className={styles.article} aria-label={copy.listAriaLabel}>
				{beliefs.map((group) => (
					<section key={group.id} className={styles.group}>
						<h2>{group.title}</h2>
						<ul>
							{group.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
					</section>
				))}
			</article>

			<div className={`${interiorStyles.note} ${styles.footerNote}`}>
				<DuckNote mood="wink">{copy.duckNote}</DuckNote>
			</div>
		</>
	);
}

export default function BeliefsPage() {
	return (
		<div className={`${interiorStyles.page} ${interiorStyles.pageWide}`}>
			<div className={interiorStyles.gridBackground} aria-hidden="true" />
			<LocaleText en={<BeliefsBody locale="en" />} id={<BeliefsBody locale="id" />} />
		</div>
	);
}
