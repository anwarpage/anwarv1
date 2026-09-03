import Link from 'next/link';

export default function NotFound() {
	return (
		<div className="error-page">
			<p className="eyebrow">404</p>
			<h1>Page not found</h1>
			<p>The page you are looking for may have moved or no longer exists.</p>
			<Link href="/" className="primary-action">
				Return home
			</Link>
		</div>
	);
}
