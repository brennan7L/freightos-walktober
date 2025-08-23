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
		<div className="space-y-8">
			<section>
				<h2 className="text-2xl font-semibold mb-3">Team Leaderboard (Public)</h2>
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
									<Td className="font-medium">{r.team}</Td>
									<Td>{r.region}</Td>
									<Td>{r.steps.toLocaleString()}</Td>
								</Tr>
							))}
						</TBody>
					</Table>
				</div>
			</section>

			<section>
				<h2 className="text-2xl font-semibold mb-3">Individual Leaderboard (Public)</h2>
				<p className="text-sm text-gray-600 mb-2">Users can opt out in production.</p>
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
									<Td className="font-medium">{r.name}</Td>
									<Td>{r.region}</Td>
									<Td>{r.steps.toLocaleString()}</Td>
									<Td>
										<span className={r.bestDay >= 100000 ? "text-emerald-700 font-semibold" : ""}>
											{r.bestDay.toLocaleString()}
										</span>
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
