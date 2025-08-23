import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";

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
		<div className="section">
			<section className="card" style={{ paddingTop: "1.25rem" }}>
				<h2>Team Leaderboard (Public)</h2>
				<div className="overflow-x-auto">
					<Table>
						<THead>
							<Tr>
								<Th>Rank</Th>
								<Th>Team</Th>
								<Th>Region</Th>
								<Th>Total Steps</Th>
							</Tr>
						</THead>
						<TBody>
							{teamRows.map((r, i) => (
								<Tr key={r.team}>
									<Td>{i + 1}</Td>
									<Td>{r.team}</Td>
									<Td>{r.region}</Td>
									<Td className="num">{r.steps.toLocaleString()}</Td>
								</Tr>
							))}
						</TBody>
					</Table>
				</div>
			</section>

			<section className="card" style={{ marginTop: "1.25rem", paddingTop: "1.25rem" }}>
				<h2>Individual Leaderboard (Public)</h2>
				<p className="small">Users can opt out in production.</p>
				<div className="overflow-x-auto">
					<Table>
						<THead>
							<Tr>
								<Th>Rank</Th>
								<Th>Name</Th>
								<Th>Region</Th>
								<Th>Total Steps</Th>
								<Th>Best Day</Th>
							</Tr>
						</THead>
						<TBody>
							{indivRows.map((r, i) => (
								<Tr key={r.name}>
									<Td>{i + 1}</Td>
									<Td>{r.name}</Td>
									<Td>{r.region}</Td>
									<Td className="num">{r.steps.toLocaleString()}</Td>
									<Td>
										<span className="num">{r.bestDay.toLocaleString()}</span>
										{r.bestDay >= 100000 ? (
											<Badge variant="success">100k+ day</Badge>
										) : null}
									</Td>
								</Tr>
							))}
						</TBody>
					</Table>
				</div>
			</section>
		</div>
	);
}
