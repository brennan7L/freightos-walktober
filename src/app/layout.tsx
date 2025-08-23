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
			<body className="min-h-screen bg-[#f6f9fc] text-[#0a2540]">
				<header className="w-full border-b border-gray-200 bg-white shadow-sm">
					<div className="max-w-5xl mx-auto flex items-center justify-between py-4 px-4">
						<h1 className="text-2xl font-semibold tracking-tight">Walktober</h1>
						<nav className="flex items-center gap-6 text-sm text-[#0a2540]">
							<a href="/" className="hover:underline">Home</a>
							<a href="/steps" className="hover:underline">Steps</a>
							<a href="/leaderboard" className="hover:underline">Leaderboards</a>
							<a href="/admin" className="hover:underline">Admin</a>
						</nav>
					</div>
				</header>
				<main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
			</body>
		</html>
	);
}
