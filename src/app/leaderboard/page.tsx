export default function LeaderboardPage() {
	if (typeof window !== "undefined") {
		window.location.replace("/#leaderboards");
	}
	return (
		<div className="section">
			<div className="card">
				<h2>Leaderboards moved</h2>
				<p className="small">Leaderboards are now on the Home page.</p>
				<a className="button button--primary" href="/#leaderboards">Go to Home</a>
			</div>
		</div>
	);
}
