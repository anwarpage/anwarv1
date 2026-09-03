'use client';

export default function ErrorPage({
	reset
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	return (
		<div className="error-page">
			<p className="eyebrow">Something went wrong</p>
			<h1>Unable to load this page</h1>
			<p>Please try again. If the problem continues, return to the home page.</p>
			<button type="button" className="primary-action" onClick={reset}>
				Try again
			</button>
		</div>
	);
}
