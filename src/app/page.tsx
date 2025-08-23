export default function Home() {
	return (
		<>
			<section className="section">
				<div className="card">
					<h1>Welcome to Walktober</h1>
					<p className="lede">Log your daily steps throughout October, join a team, and climb the leaderboard.</p>
					<div style={{ display: "flex", gap: ".75rem", marginTop: "1rem" }}>
						<a href="/steps" className="button button--primary">Open Steps</a>
						<a href="#leaderboards" className="button button--secondary">View leaderboards</a>
					</div>
				</div>
			</section>

			<section id="leaderboards" className="section">
				<div className="card" style={{ paddingTop: "1.25rem" }}>
					<h2>Team Leaderboard (Public)</h2>
					<div className="overflow-x-auto">
						{/* SSR-safe import of table content via duplication to keep simple */}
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

				<div className="card" style={{ marginTop: "1.25rem", paddingTop: "1.25rem" }}>
					<h2>Individual Leaderboard (Public)</h2>
					<p className="small">Users can opt out in production.</p>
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
			</section>
		</>
	);
}
