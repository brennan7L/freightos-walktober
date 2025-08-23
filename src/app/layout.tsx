import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const pressStart = Press_Start_2P({
	variable: "--font-press-start",
	weight: "400",
	subsets: ["latin"],
	preload: true,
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
		<html lang="en" className={`${pressStart.variable} ${geistSans.variable} ${geistMono.variable}`}>
			<body className="min-h-screen text-[#1b2b42] bg-[linear-gradient(180deg,#fff7e6_0%,#ffe5b4_100%)]">
				<div className="pointer-events-none fixed inset-0 overflow-hidden">
					<div className="leaves" />
				</div>
				<header className="relative z-10 w-full border-b border-[rgba(27,43,66,0.1)] bg-[rgba(255,255,255,0.7)] backdrop-blur">
					<div className="max-w-5xl mx-auto flex items-center justify-between py-4 px-4">
						<h1 className="text-xl" style={{ fontFamily: "var(--font-press-start)" }}>Walktober</h1>
						<nav className="flex items-center gap-4 text-sm">
							<a href="/" className="hover:underline">Home</a>
							<a href="/steps" className="hover:underline">Steps</a>
							<a href="/leaderboard" className="hover:underline">Leaderboards</a>
							<a href="/admin" className="hover:underline">Admin</a>
						</nav>
					</div>
				</header>
				<main className="relative z-10 max-w-5xl mx-auto px-4 py-6">{children}</main>
			</body>
		</html>
	);
}
