import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

// Turbopack's dev runtime can evaluate code for HMR; production stays strict.
// Only `next dev` sets NODE_ENV before this config is evaluated, so an
// explicit development check keeps builds and `next start` free of eval.
const scriptSources = [
	"'self'",
	"'unsafe-inline'",
	'https://va.vercel-scripts.com',
	'https://vitals.vercel-insights.com',
	...(isDev ? ["'unsafe-eval'"] : [])
].join(' ');

const connectSources = [
	"'self'",
	'https://vitals.vercel-insights.com',
	'https://va.vercel-scripts.com',
	...(isDev ? ['ws:', 'wss:'] : [])
].join(' ');

const cspDirectives = [
	"default-src 'self'",
	"img-src 'self' data: https:",
	"style-src 'self' 'unsafe-inline'",
	`script-src ${scriptSources}`,
	`connect-src ${connectSources}`,
	'frame-src https://www.youtube.com https://www.youtube-nocookie.com',
	"frame-ancestors 'none'",
	"form-action 'self'",
	"object-src 'none'",
	"base-uri 'self'",
	...(isDev ? [] : ['upgrade-insecure-requests'])
].join('; ');

const staticAssetCacheHeaders = [
	{
		key: 'Cache-Control',
		value: 'public, max-age=31536000, immutable'
	}
];

const nextConfig: NextConfig = {
	async headers() {
		// Matching rules merge; same-key entries are last-wins, so the
		// static asset Cache-Control rules below are preserved by the security rule.
		// Keep immutable caching disabled in dev so edited assets reload immediately,
		// and restrict `/projects/*` to static asset extensions so `/projects` and
		// `/projects/[slug]` HTML routes are never marked immutable.
		return [
			...(isDev
				? []
				: [
						{ source: '/hero/:path*', headers: staticAssetCacheHeaders },
						{ source: '/profile/:path*', headers: staticAssetCacheHeaders },
						{
							source: '/projects/:path(.+\\.(?:avif|webp|png|jpg|jpeg|svg|gif|ico))',
							headers: staticAssetCacheHeaders
						},
						{ source: '/logos/:path*', headers: staticAssetCacheHeaders }
					]),
			{
				source: '/:path*',
				headers: [
					{ key: 'Content-Security-Policy', value: cspDirectives },
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
					{ key: 'X-Frame-Options', value: 'DENY' },
					...(isDev
						? []
						: [
								{
									key: 'Strict-Transport-Security',
									value: 'max-age=63072000; includeSubDomains'
								}
							]),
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
