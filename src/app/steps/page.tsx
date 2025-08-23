"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";

type StepEntry = {
	date: Date;
	steps: number;
	locked?: boolean;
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
	const [entries, setEntries] = useState<StepEntry[]>(days.map((d) => ({ date: d, steps: 0, locked: false })));

	function handleChange(index: number, value: string) {
		const parsed = Number(value.replace(/[^0-9]/g, ""));
		const clamped = Math.max(0, Math.min(125000, Number.isFinite(parsed) ? parsed : 0));
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], steps: clamped };
			return next;
		});
	}

	function toggleLock(index: number) {
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], locked: !next[index].locked };
			return next;
		});
	}

	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);
	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Daily Steps (October {year})</h2>
			<div className="controls">
				<Select value={year} onChange={(e) => setYear(Number(e.target.value))} label="Year" className="w-28">
					<option value={currentYear - 1}>{currentYear - 1}</option>
					<option value={currentYear}>{currentYear}</option>
					<option value={currentYear + 1}>{currentYear + 1}</option>
				</Select>
				<span className="text-sm" style={{ color: "var(--muted)" }}>Local timezone</span>
			</div>

			<div className="calendar">
				{weekdayLabels.map((d) => (
					<div key={d} className="weekday">{d}</div>
				))}
				{weeks.flat().map((cell, i) => {
					if (!cell) return <div key={`b-${i}`} className="day" style={{ visibility: "hidden" }} />;
					const idx = cell.getDate() - 1;
					const entry = entries[idx];
					const isHundredK = entry.steps >= 100000;
					const dayNum = cell.getDate();
					const isWeekend = cell.getDay() === 0 || cell.getDay() === 6;
					const isToday = new Date().toDateString() === cell.toDateString();
					return (
						<article key={dayNum} className={`day${isWeekend ? " day-weekend" : ""}${isToday ? " day-today" : ""} ${entry.locked ? "is-locked" : ""}`}>
							<div className="day-inner">
								{/* Front face: editable */}
								<div className="day-face">
									<div className="day-header">
										<div className="day-title">Oct {dayNum}</div>
										{isHundredK ? (<Badge variant="success">100k+ day</Badge>) : null}
									</div>
									<div className="step-input">
										<label htmlFor={`steps-${year}-10-${String(dayNum).padStart(2, "0")}`}>Steps</label>
										<Input
											id={`steps-${year}-10-${String(dayNum).padStart(2, "0")}`}
											type="number"
											min={0}
											max={125000}
											step={100}
											value={entry.steps}
											onChange={(e) => handleChange(idx, e.target.value)}
											aria-label={`Steps for Oct ${dayNum}`}
											className="w-full"
										/>
										<button className="lock-btn" onClick={() => toggleLock(idx)} aria-label="Lock day">
											🔒 Lock
										</button>
									</div>
								</div>
								{/* Back face: locked summary */}
								<div className="day-face day-back">
									<div className="day-header">
										<div className="day-title">Oct {dayNum}</div>
										<Badge variant="muted">Locked</Badge>
									</div>
									<div className="locked-value">{entry.steps.toLocaleString()} steps</div>
									<button className="lock-btn" onClick={() => toggleLock(idx)} aria-label="Unlock day">
										🔓 Unlock
									</button>
								</div>
							</div>
						</article>
					);
				})}
			</div>

			<div className="footer-bar" aria-live="polite">
				<div className="total">Total steps: {totalSteps.toLocaleString()}</div>
				<div style={{ display: "flex", gap: ".5rem" }}>
					<button className="btn btn-primary" onClick={() => alert("This is a prototype. Data is in-memory only.")}>Save</button>
					<button className="btn btn-secondary" onClick={() => setEntries(days.map((d) => ({ date: d, steps: 0 })))}>Reset</button>
				</div>
			</div>
		</div>
	);
}


