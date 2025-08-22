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
		<html lang="en">
			<body className="min-h-screen bg-white text-[#012d6f]">
				<header className="w-full border-b border-gray-200">
					<div className="max-w-5xl mx-auto flex items-center justify-between py-4 px-4">
						<h1 className="text-xl font-semibold">First Annual Freightos Walktober</h1>
						<div>
							{/* Auth buttons wired later */}
							<a href="/api/auth/signin" className="text-sm text-white bg-[#012d6f] px-3 py-1.5 rounded">Login</a>
						</div>
					</div>
				</header>
				<main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
			</body>
		</html>
	);
}
