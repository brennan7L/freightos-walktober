import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
				<a href="#main" className="skip">Skip to content</a>
				<header className="site-header">
					<div className="container navbar">
						<div className="brand">Walktober</div>
						<nav className="nav">
							<a href="/">Home</a>
							<a href="/steps">Steps</a>
							<a href="/#leaderboards">Leaderboards</a>
							<a href="/admin">Admin</a>
						</nav>
					</div>
				</header>
				<main id="main" className="container" style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem" }}>{children}</main>
			</body>
		</html>
	);
}
