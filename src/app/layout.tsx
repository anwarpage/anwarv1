import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { profile } from '@/lib/config/site';
import { siteSeo } from '@/lib/config/seo';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { InitialLoader } from '@/components/initial-loader';
import { ScrollAnimations } from '@/components/scroll-animations';
import { PageTransitionProvider } from '@/components/page-transition';
import './globals.css';

export const metadata: Metadata = {
	metadataBase: new URL(siteSeo.siteUrl),
	title: { default: siteSeo.defaultTitle, template: `%s - ${profile.name}` },
	description: siteSeo.description,
	alternates: { canonical: './' },
	icons: {
		icon: [
			{ url: '/favicon/favicon.svg', type: 'image/svg+xml' },
			{ url: '/favicon/favicon-96x96.png', sizes: '96x96' }
		],
		shortcut: '/favicon/favicon.ico',
		apple: '/favicon/apple-touch-icon.png'
	},
	manifest: '/favicon/site.webmanifest',
	robots: { index: true, follow: true },
	openGraph: {
		type: 'website',
		locale: siteSeo.locale,
		siteName: profile.name,
		title: siteSeo.defaultTitle,
		description: siteSeo.description,
		url: siteSeo.siteUrl,
		images: [
			{
				url: siteSeo.image,
				width: siteSeo.imageWidth,
				height: siteSeo.imageHeight,
				alt: `Portrait of ${profile.name}`
			}
		]
	},
	twitter: {
		card: 'summary_large_image',
		title: siteSeo.defaultTitle,
		description: siteSeo.description,
		images: [siteSeo.image]
	}
};

export const viewport: Viewport = { themeColor: '#3e86ff', width: 'device-width', initialScale: 1 };

const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': `${siteSeo.siteUrl}/#person`,
			name: profile.name,
			givenName: 'Kaspul',
			familyName: 'Anwar',
			alternateName: siteSeo.aliases,
			url: siteSeo.siteUrl,
			image: new URL(siteSeo.image, siteSeo.siteUrl).toString(),
			jobTitle: profile.role,
			email: `mailto:${profile.email}`,
			sameAs: siteSeo.sameAs,
			knowsAbout: [
				'Machine Learning',
				'Data Analytics',
				'Artificial Intelligence',
				'Data Science',
				'Python',
				'TensorFlow'
			]
		},
		{
			'@type': 'WebSite',
			'@id': `${siteSeo.siteUrl}/#website`,
			url: siteSeo.siteUrl,
			name: profile.name,
			alternateName: 'anwar.page',
			inLanguage: 'en',
			publisher: { '@id': `${siteSeo.siteUrl}/#person` }
		}
	]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className="app-is-loading">
			<body>
				<InitialLoader />
				<ScrollAnimations />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(structuredData).replaceAll('<', '\\u003c')
					}}
				/>
				<PageTransitionProvider>
					<div id="site-content" className="min-h-screen">
						<SiteHeader />
						<main tabIndex={-1}>{children}</main>
						<SiteFooter />
					</div>
				</PageTransitionProvider>
				<Analytics />
				<SpeedInsights />
				<noscript>
					<style>{`html.app-is-loading { overflow-y: auto; } html.app-is-loading body { height: auto; overflow: visible; } .app-loader { display: none !important; }`}</style>
				</noscript>
			</body>
		</html>
	);
}
