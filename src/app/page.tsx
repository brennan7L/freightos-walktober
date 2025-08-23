export default function Home() {
	return (
		<>
			<section className="hero">
				<div className="container">
					<div className="hero__content">
						<h1>Track your steps, challenge your team</h1>
						<p className="lede">Log your daily steps throughout October, join a team, and climb the leaderboard. Every step counts towards your team's success.</p>
						<div className="hero__actions">
							<a href="/steps" className="button button--primary">Start Logging</a>
							<a href="#leaderboards" className="button button--secondary">View Leaderboards</a>
						</div>
					</div>
				</div>
			</section>

			<section className="section" style={{ paddingTop: 0 }}>
				<div className="container">
					<div className="grid grid-cols-3" style={{ gap: "var(--sp-6)" }}>
						<div className="feature-card">
							<h3>Log Daily</h3>
							<p>Enter your step count each day. The app saves your progress automatically.</p>
						</div>
						<div className="feature-card">
							<h3>Lock In</h3>
							<p>Save and lock your steps when you're done. Your team's total updates instantly.</p>
						</div>
						<div className="feature-card">
							<h3>Compete</h3>
							<p>Watch your team climb the leaderboard as everyone contributes their steps.</p>
						</div>
					</div>
				</div>
			</section>

			<section id="leaderboards" className="section">
				<div className="container">
					<div className="card" style={{ marginBottom: "var(--sp-6)" }}>
						<h2>Team Leaderboard</h2>
						<div className="overflow-x-auto">
							<table className="table">
								<thead>
									<tr>
										<th>Rank</th>
										<th>Team</th>
										<th>Region</th>
										<th>Total Steps</th>
									</tr>
								</thead>
								<tbody>
									<tr><td>1</td><td>Fast Walkers</td><td>EMEA</td><td className="num">512,345</td></tr>
									<tr><td>2</td><td>Step Masters</td><td>Americas</td><td className="num">498,765</td></tr>
									<tr><td>3</td><td>APAC Pacers</td><td>APAC</td><td className="num">456,321</td></tr>
								</tbody>
							</table>
						</div>
					</div>

					<div className="card">
						<h2>Individual Leaderboard</h2>
						<p className="text-small text-muted" style={{ marginBottom: "var(--sp-4)" }}>Users can opt out in production.</p>
						<div className="overflow-x-auto">
							<table className="table">
								<thead>
									<tr>
										<th>Rank</th>
										<th>Name</th>
										<th>Region</th>
										<th>Total Steps</th>
										<th>Best Day</th>
									</tr>
								</thead>
								<tbody>
									<tr><td>1</td><td>Alex</td><td>EMEA</td><td className="num">12,000</td><td className="num">101,234</td></tr>
									<tr><td>2</td><td>Sam</td><td>Americas</td><td className="num">115,000</td><td className="num">98,000</td></tr>
									<tr><td>3</td><td>Rin</td><td>APAC</td><td className="num">110,500</td><td className="num">105,000</td></tr>
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}