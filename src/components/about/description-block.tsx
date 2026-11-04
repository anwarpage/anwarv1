'use client';

import {
	aboutPageCopyByLocale,
	type DescriptionBlock as Description
} from '@/content/about';
import { useLocale } from '@/hooks/use-locale';
import styles from '@/styles/interior.module.css';

export function DescriptionBlock({
	description
}: {
	description: string | string[] | Description[];
}) {
	const [locale] = useLocale();
	if (!description.length) return null;
	const blocks: Description[] =
		typeof description === 'string'
			? [description]
			: description.every((item) => typeof item === 'string')
				? [{ bullets: description as string[] }]
				: (description as Description[]);
	return (
		<details className={styles.details}>
			<summary>{aboutPageCopyByLocale[locale].chapterSummaryLabel}</summary>
			{blocks.map((block, index) =>
				typeof block === 'string' ? (
					<p key={index}>{block}</p>
				) : (
					<ul key={index}>
						{block.bullets.map((text, i) => (
							<li key={i}>{text}</li>
						))}
					</ul>
				)
			)}
		</details>
	);
}
