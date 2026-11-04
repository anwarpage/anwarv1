'use client';

import { errorCopyByLocale } from '@/content/error';
import { useLocale } from '@/hooks/use-locale';

export default function ErrorPage({
	reset
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const [locale] = useLocale();
	const copy = errorCopyByLocale[locale];
	return (
		<div className="error-page">
			<p className="eyebrow">{copy.eyebrow}</p>
			<h1>{copy.title}</h1>
			<p>{copy.description}</p>
			<button type="button" className="primary-action" onClick={reset}>
				{copy.retryLabel}
			</button>
		</div>
	);
}
