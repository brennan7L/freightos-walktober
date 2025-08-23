export default function Home() {
	return (
		<section className="section">
			<div className="card">
				<h1>Welcome to Walktober</h1>
				<p className="lede">Log your daily steps throughout October, join a team, and climb the leaderboard.</p>
				<div style={{ display: "flex", gap: ".75rem", marginTop: "1rem" }}>
					<a href="/steps" className="button button--primary">Open Steps</a>
					<a href="/leaderboard" className="button button--secondary">View public leaderboards</a>
				</div>
			</div>
		</section>
	);
}
