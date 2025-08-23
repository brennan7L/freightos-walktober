import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "Freightos Walktober",
	description: "Track and compete on steps in October",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body>
				<a href="#main" className="skip-link">Skip to content</a>
				<header className="site-header">
					<div className="container navbar">
						<a href="/" className="brand" style={{ display: 'flex', alignItems: 'center' }}>
							<picture style={{ width: '120px', height: '40px' }}>
								<source srcSet="/logo-dark.svg" media="(prefers-color-scheme: dark)" />
								<Image
									src="/logo-light.svg"
									alt="Freightos"
									width={120}
									height={40}
									priority
									style={{ width: '120px', height: '40px' }}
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