'use client';

import { errorCopy } from '@/content/error';

export default function ErrorPage({
	reset
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<div className="error-page">
			<p className="eyebrow">{errorCopy.eyebrow}</p>
			<h1>{errorCopy.title}</h1>
			<p>{errorCopy.description}</p>
			<button type="button" className="primary-action" onClick={reset}>
				{errorCopy.retryLabel}
			</button>
		</div>
	);
}
