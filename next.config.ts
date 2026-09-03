import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	async headers() {
		return [
			{
				source: '/hero/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable'
					}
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
