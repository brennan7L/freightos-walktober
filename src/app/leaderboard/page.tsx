export default function LeaderboardPage() {
	const teamRows = [
		{ team: "Fast Walkers", region: "EMEA", steps: 512345 },
		{ team: "Step Masters", region: "Americas", steps: 498765 },
		{ team: "APAC Pacers", region: "APAC", steps: 456321 },
	];

	const indivRows = [
		{ name: "Alex", region: "EMEA", steps: 12000, bestDay: 101234 },
		{ name: "Sam", region: "Americas", steps: 115000, bestDay: 98000 },
		{ name: "Rin", region: "APAC", steps: 110500, bestDay: 105000 },
	];

	return (
		<div className="space-y-8">
			<section>
				<h2 className="text-2xl font-semibold mb-3">Team Leaderboard (Public)</h2>
				<div className="overflow-x-auto">
					<table className="min-w-full text-left border">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-3 py-2">Rank</th>
								<th className="px-3 py-2">Team</th>
								<th className="px-3 py-2">Region</th>
								<th className="px-3 py-2">Total Steps</th>
							</tr>
						</thead>
						<tbody>
							{teamRows.map((r, i) => (
								<tr key={r.team} className="border-t">
									<td className="px-3 py-2">{i + 1}</td>
									<td className="px-3 py-2 font-medium">{r.team}</td>
									<td className="px-3 py-2">{r.region}</td>
									<td className="px-3 py-2">{r.steps.toLocaleString()}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section>
				<h2 className="text-2xl font-semibold mb-3">Individual Leaderboard (Public)</h2>
				<p className="text-sm text-gray-600 mb-2">Users can opt out in production.</p>
				<div className="overflow-x-auto">
					<table className="min-w-full text-left border">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-3 py-2">Rank</th>
								<th className="px-3 py-2">Name</th>
								<th className="px-3 py-2">Region</th>
								<th className="px-3 py-2">Total Steps</th>
								<th className="px-3 py-2">Best Day</th>
							</tr>
						</thead>
						<tbody>
							{indivRows.map((r, i) => (
								<tr key={r.name} className="border-t">
									<td className="px-3 py-2">{i + 1}</td>
									<td className="px-3 py-2 font-medium">{r.name}</td>
									<td className="px-3 py-2">{r.region}</td>
									<td className="px-3 py-2">{r.steps.toLocaleString()}</td>
									<td className="px-3 py-2">
										<span className={r.bestDay >= 100000 ? "text-emerald-700 font-semibold" : ""}>
											{r.bestDay.toLocaleString()}
										</span>
										{r.bestDay >= 100000 ? (
											<span className="ml-2 text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">100k+ day</span>
										) : null}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	);
}
