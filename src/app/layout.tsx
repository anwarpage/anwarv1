import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { profile } from '@/content/site';
import { siteSeo, structuredData } from '@/content/seo';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { InitialLoader } from '@/components/layout/initial-loader';
import { RevealProvider } from '@/components/layout/reveal';
import { PageTransitionProvider } from '@/components/layout/page-transition';
import { escapeScriptJson } from '@/lib/jsonld';
import { ibmPlexMono, ibmPlexSans, spaceGrotesk } from '@/lib/fonts';
import { getSiteVersion } from '@/lib/site-version';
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="en"
			className={`app-is-loading ${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
		>
			<body>
				<InitialLoader />
				<RevealProvider />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: escapeScriptJson(JSON.stringify(structuredData))
					}}
				/>
				<PageTransitionProvider>
					<div id="site-content" className="min-h-screen">
						<SiteHeader />
						<main tabIndex={-1}>{children}</main>
						<SiteFooter version={getSiteVersion()} />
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
