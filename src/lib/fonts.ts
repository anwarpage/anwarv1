import localFont from 'next/font/local';

export const spaceGrotesk = localFont({
	variable: '--font-heading',
	display: 'swap',
	src: [
		{
			path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2',
			weight: '400',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2',
			weight: '500',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff2',
			weight: '600',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2',
			weight: '700',
			style: 'normal'
		}
	]
});

export const ibmPlexSans = localFont({
	variable: '--font-body',
	display: 'swap',
	src: [
		{
			path: '../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2',
			weight: '400',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2',
			weight: '500',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2',
			weight: '600',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2',
			weight: '700',
			style: 'normal'
		}
	]
});

export const ibmPlexMono = localFont({
	variable: '--font-mono',
	display: 'swap',
	preload: false,
	src: [
		{
			path: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
			weight: '400',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
			weight: '500',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2',
			weight: '600',
			style: 'normal'
		},
		{
			path: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-700-normal.woff2',
			weight: '700',
			style: 'normal'
		}
	]
});
