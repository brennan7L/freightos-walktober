import type { Metadata, Viewport } from "next";
import { Inter as FontSans, JetBrains_Mono as FontMono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const fontSans = FontSans({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
	preload: true,
	adjustFontFallback: true,
});

const fontMono = FontMono({
	subsets: ["latin"],
	variable: "--font-mono",
	display: "swap",
	preload: true,
	adjustFontFallback: true,
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
		{ media: "(prefers-color-scheme: dark)", color: "#0b1020" }
	],
};

export const metadata: Metadata = {
	title: "Freightos Walktober",
	description: "Track and compete on steps in October",
	metadataBase: new URL("https://walktober.freightos.com"),
	manifest: "/manifest.json",
	icons: {
		icon: [
			{ url: "/favicon.ico" },
			{ url: "/icon.png", type: "image/png", sizes: "32x32" }
		],
		apple: [
			{ url: "/apple-icon.png", sizes: "180x180" }
		]
	},
	openGraph: {
		title: "Freightos Walktober",
		description: "Track and compete on steps in October",
		images: [{ url: "/og-image.png", width: 1200, height: 630 }],
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html 
			lang="en" 
			className={`${fontSans.variable} ${fontMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<link
					rel="preconnect"
					href="https://fonts.googleapis.com"
					crossOrigin="anonymous"
				/>
				<link
					rel="preload"
					href="/freightos-logo-color.png"
					as="image"
					type="image/png"
				/>
				<link
					rel="preload"
					href="/freightos-logo-white.png"
					as="image"
					type="image/png"
				/>
			</head>
			<body>
				<a href="#main" className="skip-link">Skip to content</a>
				<header className="site-header">
					<div className="container navbar">
						<a href="/" className="brand" style={{ display: 'flex', alignItems: 'center' }}>
							<picture>
								<source srcSet="/freightos-logo-white.png" media="(prefers-color-scheme: dark)" />
								<Image
									src="/freightos-logo-color.png"
									alt="Freightos"
									width={180}
									height={40}
									priority
									style={{ height: '40px', width: 'auto' }}
								/>
							</picture>
							<span className="sr-only">Freightos Walktober</span>
						</a>
						<nav className="nav">
							<a href="/" aria-current={typeof window !== 'undefined' && window.location.pathname === '/' ? 'page' : undefined}>Home</a>
							<a href="/steps" aria-current={typeof window !== 'undefined' && window.location.pathname === '/steps' ? 'page' : undefined}>Steps</a>
							<a href="/#leaderboards" aria-current={typeof window !== 'undefined' && window.location.hash === '#leaderboards' ? 'page' : undefined}>Leaderboards</a>
							<a href="/admin" aria-current={typeof window !== 'undefined' && window.location.pathname === '/admin' ? 'page' : undefined}>Admin</a>
						</nav>
					</div>
				</header>
				<main id="main">{children}</main>
			</body>
		</html>
	);
}