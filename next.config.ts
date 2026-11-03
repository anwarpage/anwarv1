import type { NextConfig } from 'next';

// Turbopack's dev runtime can evaluate code for HMR; production stays strict.
// Only `next dev` sets NODE_ENV before this config is evaluated, so an
// explicit development check keeps builds and `next start` free of eval.
const scriptSources = [
	"'self'",
	"'unsafe-inline'",
	'https://va.vercel-scripts.com',
	'https://vitals.vercel-insights.com',
	...(process.env.NODE_ENV === 'development' ? ["'unsafe-eval'"] : [])
].join(' ');

const nextConfig: NextConfig = {
	async headers() {
		// Matching rules merge; same-key entries are last-wins, so the
		// static asset Cache-Control rules below are preserved by the security rule.
		return [
			{
				source: '/hero/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable'
					}
				]
			},
			{
				source: '/profile/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable'
					}
				]
			},
			{
				source: '/projects/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable'
					}
				]
			},
			{
				source: '/logos/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable'
					}
				]
			},
			{
				source: '/:path*',
				headers: [
					{
						key: 'Content-Security-Policy',
						value: `default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src ${scriptSources}; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com; frame-ancestors 'none'; form-action 'self'; object-src 'none'; base-uri 'self'; upgrade-insecure-requests`
					},
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
					{ key: 'X-Frame-Options', value: 'DENY' },
					{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
					{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
				]
			}
		];
	},
	images: {
		remotePatterns: [
			{ protocol: 'https', hostname: 'cdn.jsdelivr.net', pathname: '/gh/devicons/**' },
			{ protocol: 'https', hostname: 'api.iconify.design', pathname: '/**' },
			{ protocol: 'https', hostname: 'img.icons8.com', pathname: '/color/**' }
		]
	}
};

export default nextConfig;
