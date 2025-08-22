import Image from "next/image";

export default function Home() {
	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Welcome to Walktober</h2>
			<p>Log your daily steps throughout October, join a team, and climb the leaderboard.</p>
			<div className="flex gap-3">
				<a href="/api/auth/signin" className="text-white bg-[#012d6f] px-4 py-2 rounded">Sign in with Google</a>
				<a href="/leaderboard" className="text-[#012d6f] underline">View public leaderboards</a>
			</div>
		</div>
	);
}
