import Image from "next/image";

export default function Home() {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Welcome to Walktober</h2>
			<p>Log your daily steps throughout October, join a team, and climb the leaderboard.</p>
			<div className="flex gap-3">
				<a href="/leaderboard" className="text-[#012d6f] underline">View public leaderboards</a>
				<span className="text-gray-500">(Sign-in will be enabled later)</span>
			</div>
		</div>
	);
}
