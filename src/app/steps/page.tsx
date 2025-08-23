"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";

type StepEntry = {
	date: Date;
	steps: number;
};

function getOctoberDatesForYear(year: number): Date[] {
	const dates: Date[] = [];
	for (let day = 1; day <= 31; day += 1) {
		// Use local timezone by constructing with year, month (9 = October), day
		dates.push(new Date(year, 9, day));
	}
	return dates;
}

export default function StepsPage() {
	const now = new Date();
	const currentYear = now.getFullYear();
	const [year, setYear] = useState<number>(currentYear);

	const days = useMemo(() => getOctoberDatesForYear(year), [year]);
	const [entries, setEntries] = useState<StepEntry[]>(
		days.map((d) => ({ date: d, steps: 0 })),
	);

	function handleChange(index: number, value: string) {
		const parsed = Number(value.replace(/[^0-9]/g, ""));
		const clamped = Math.max(0, Math.min(125000, Number.isFinite(parsed) ? parsed : 0));
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], steps: clamped };
			return next;
		});
	}

	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Daily Steps (October {year})</h2>
			<div className="flex gap-3 items-center">
				<Select value={year} onChange={(e) => setYear(Number(e.target.value))} label="Year" className="w-28">
					<option value={currentYear - 1}>{currentYear - 1}</option>
					<option value={currentYear}>{currentYear}</option>
					<option value={currentYear + 1}>{currentYear + 1}</option>
				</Select>
				<span className="text-sm text-gray-500">Local timezone</span>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{entries.map((entry, idx) => {
					const dayNum = idx + 1;
					const isHundredK = entry.steps >= 100000;
					return (
						<Card key={dayNum} title={<div className="flex items-center justify-between w-full"><span className="font-medium">Oct {dayNum}</span>{isHundredK ? (<Badge variant="success">100k+ day</Badge>) : null}</div>}>
							<div className="flex items-center gap-3">
								<Input
									type="number"
									min={0}
									max={125000}
									step={100}
									value={entry.steps}
									onChange={(e) => handleChange(idx, e.target.value)}
									aria-label={`Steps for Oct ${dayNum}`}
									className="w-48"
								/>
							</div>
						</Card>
					);
				})}
			</div>

			<div className="flex items-center justify-between border-t pt-4">
				<div className="text-sm text-gray-600">Total steps</div>
				<div className="text-lg font-semibold">{totalSteps.toLocaleString()}</div>
			</div>
			<div className="flex gap-3">
				<button
					onClick={() => alert("This is a prototype. Data is in-memory only.")}
					className="bg-[#012d6f] text-white px-4 py-2 rounded"
				>
					Save
				</button>
				<button
					onClick={() => setEntries(days.map((d) => ({ date: d, steps: 0 })))}
					className="border px-4 py-2 rounded"
				>
					Reset
				</button>
			</div>
		</div>
	);
}


