import Image from "next/image";

export default function Home() {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-press-start)" }}>Welcome to Walktober</h2>
			<p className="max-w-2xl">Log your daily steps throughout October, join a team, and climb the leaderboard. Enjoy the crisp, retro fall vibes.</p>
			<div className="flex gap-3">
				<a href="/steps" className="text-white bg-[#012d6f] px-4 py-2 rounded">Open Steps</a>
				<a href="/leaderboard" className="text-[#012d6f] underline">View public leaderboards</a>
			</div>
		</div>
	);
}
