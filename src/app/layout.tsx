import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./styles.css";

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
			<body className="min-h-screen" style={{ background: "radial-gradient(1200px 800px at 20% -10%, #172047, #0b1020 50%)" }}>
				<div className="container">
					<div className="site-header">
						<h1 className="site-title">Walktober</h1>
						<nav className="nav">
							<a href="/">Home</a>
							<a href="/steps">Steps</a>
							<a href="/leaderboard">Leaderboards</a>
							<a href="/admin">Admin</a>
						</nav>
					</div>
					<main>{children}</main>
				</div>
			</body>
		</html>
	);
}
