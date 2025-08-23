"use client";

import { useMemo, useState } from "react";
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
		dates.push(new Date(year, 9, day));
	}
	return dates;
}

function getCalendarGrid(year: number) {
	const dates = getOctoberDatesForYear(year);
	const firstWeekday = new Date(year, 9, 1).getDay(); // 0=Sun..6=Sat
	const leadingEmpty = Array.from({ length: firstWeekday }, () => null as Date | null);
	const cells: (Date | null)[] = [...leadingEmpty, ...dates];
	while (cells.length % 7 !== 0) cells.push(null);
	const weeks: (Date | null)[][] = [];
	for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
	return weeks;
}

export default function StepsPage() {
	const now = new Date();
	const currentYear = now.getFullYear();
	const [year, setYear] = useState<number>(currentYear);

	const days = useMemo(() => getOctoberDatesForYear(year), [year]);
	const weeks = useMemo(() => getCalendarGrid(year), [year]);
	const [entries, setEntries] = useState<StepEntry[]>(days.map((d) => ({ date: d, steps: 0 })));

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
	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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

			<div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
				<div className="grid grid-cols-7 bg-gray-50 text-sm text-gray-600">
					{weekdayLabels.map((d) => (
						<div key={d} className="px-3 py-2 font-medium border-r last:border-r-0 border-gray-200">{d}</div>
					))}
				</div>
				<div className="grid grid-cols-7 gap-0">
					{weeks.map((week, wi) => (
						<div key={wi} className="contents">
							{week.map((cell, ci) => {
								if (!cell) return <div key={`${wi}-${ci}`} className="h-32 border-r border-b border-gray-200 bg-gray-50 last:border-r-0" />;
								const idx = cell.getDate() - 1;
								const entry = entries[idx];
								const isHundredK = entry.steps >= 100000;
								const dayNum = cell.getDate();
								return (
									<div key={dayNum} className="h-32 border-r border-b border-gray-200 last:border-r-0 p-3">
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm font-medium">Oct {dayNum}</span>
											{isHundredK ? (<Badge variant="success">100k+ day</Badge>) : null}
										</div>
										<Input
											type="number"
											min={0}
											max={125000}
											step={100}
											value={entry.steps}
											onChange={(e) => handleChange(idx, e.target.value)}
											aria-label={`Steps for Oct ${dayNum}`}
											className="w-full"
										/>
									</div>
								);
							})}
						</div>
					))}
				</div>
			</div>

			<div className="flex items-center justify-between border-t pt-4">
				<div className="text-sm text-gray-600">Total steps</div>
				<div className="text-lg font-semibold">{totalSteps.toLocaleString()}</div>
			</div>
			<div className="flex gap-3">
				<button onClick={() => alert("This is a prototype. Data is in-memory only.")} className="bg-[#635bff] text-white px-4 py-2 rounded-md">Save</button>
				<button onClick={() => setEntries(days.map((d) => ({ date: d, steps: 0 })))} className="border px-4 py-2 rounded-md">Reset</button>
			</div>
		</div>
	);
}


