"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/ui/Select";
import styles from "./steps.module.css";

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

	const inputRefs = useRef<Record<number, HTMLInputElement | null>>({});

	function formatISO(date: Date): string {
		const y = date.getFullYear();
		const m = String(date.getMonth() + 1).padStart(2, "0");
		const d = String(date.getDate()).padStart(2, "0");
		return `${y}-${m}-${d}`;
	}

	function loadEntriesFromStorage(targetYear: number): StepEntry[] {
		return getOctoberDatesForYear(targetYear).map((d) => {
			const key = `steps:${formatISO(d)}`;
			try {
				const raw = typeof window !== "undefined" ? localStorage.getItem(key) : null;
				if (!raw) return { date: d, steps: 0, locked: false };
				const parsed = JSON.parse(raw) as { steps?: number; locked?: boolean };
				return { date: d, steps: Number(parsed.steps) || 0, locked: Boolean(parsed.locked) };
			} catch {
				return { date: d, steps: 0, locked: false };
			}
		});
	}

	function persistEntry(date: Date, entry: { steps: number; locked: boolean }) {
		if (typeof window === "undefined") return;
		const key = `steps:${formatISO(date)}`;
		localStorage.setItem(key, JSON.stringify(entry));
	}

	function handleChange(index: number, value: string) {
		const digitsOnly = value.replace(/[^0-9]/g, "").slice(0, 5);
		const parsed = digitsOnly.length ? Number(digitsOnly) : 0;
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], steps: parsed };
			persistEntry(next[index].date, { steps: parsed, locked: Boolean(next[index].locked) });
			return next;
		});
	}

	function saveAndLock(index: number) {
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], locked: true };
			persistEntry(next[index].date, { steps: next[index].steps, locked: true });
			return next;
		});
	}

	function unlockAndFocus(index: number) {
		setEntries((prev) => {
			const next = [...prev];
			next[index] = { ...next[index], locked: false };
			persistEntry(next[index].date, { steps: next[index].steps, locked: false });
			return next;
		});
		requestAnimationFrame(() => {
			const el = inputRefs.current[index];
			el?.focus();
			el?.select();
		});
	}

	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);
	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	useEffect(() => {
		setEntries(loadEntriesFromStorage(year));
	}, [year]);

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Daily Steps (October {year})</h2>
			<div className={styles.controls}>
				<Select value={year} onChange={(e) => setYear(Number(e.target.value))} label="Year" className="w-28">
					<option value={currentYear - 1}>{currentYear - 1}</option>
					<option value={currentYear}>{currentYear}</option>
					<option value={currentYear + 1}>{currentYear + 1}</option>
				</Select>
				<span className="text-sm text-gray-500">Local timezone</span>
			</div>

			<div className={styles.calendar}>
				{weekdayLabels.map((d) => (
					<div key={d} className={styles.weekday}>{d}</div>
				))}
				{weeks.flat().map((cell, i) => {
					if (!cell) return <div key={`b-${i}`} className={styles.day} style={{ visibility: "hidden" }} />;
					const idx = cell.getDate() - 1;
					const entry = entries[idx];
					const dayNum = cell.getDate();
					const isWeekend = cell.getDay() === 0 || cell.getDay() === 6;
					const isToday = new Date().toDateString() === cell.toDateString();
					const isoDate = `${year}-10-${String(dayNum).padStart(2, "0")}`;
					return (
						<div key={dayNum} className={`${styles.day} ${isWeekend ? styles["day-weekend"] : ""} ${isToday ? styles["day-today"] : ""}`}>
							<article className={`day-card ${entry.locked ? "is-locked" : ""}`} data-date={isoDate}>
								<div className="card3d">
									<section className="face face--front">
										<header className="day-head">
											<div className="day-title">Oct {dayNum}</div>
										</header>
										<label className="step-input">
											<span className="label-muted">Steps</span>
											<input
												ref={(el) => (inputRefs.current[idx] = el)}
												className="steps-input"
												type="text"
												inputMode="numeric"
												pattern="[0-9]*"
												maxLength={5}
												placeholder="00000"
												aria-label={`Steps for Oct ${dayNum}`}
												value={String(entry.steps || "")}
												onChange={(e) => handleChange(idx, e.target.value)}
											/>
										</label>
										<div className="actions">
											<button className="btn btn-primary save-lock" type="button" onClick={() => saveAndLock(idx)}>
												Save & Lock
											</button>
										</div>
									</section>
									<section className="face face--back" aria-live="polite">
										<header className="day-head">
											<div className="day-title">Oct {dayNum}</div>
											<button
												className="lock-toggle"
												type="button"
												aria-pressed="true"
												aria-label={`Unlock Oct ${dayNum}`}
												title="Unlock"
												onClick={() => unlockAndFocus(idx)}
											>
												🔒
											</button>
										</header>
										<div className="locked-steps">
											<div className="locked-label">Steps</div>
											<div className="locked-value" data-display>{entry.steps.toString()}</div>
										</div>
									</section>
								</div>
							</article>
						</div>
					);
				})}
			</div>

			<div className={styles.footer} aria-live="polite">
				<div className={styles.total}>Total steps: {totalSteps.toLocaleString()}</div>
				<div style={{ display: "flex", gap: ".5rem" }}>
					<button className="btn btn-secondary" onClick={() => {
						setEntries(days.map((d) => ({ date: d, steps: 0, locked: false })));
						if (typeof window !== "undefined") {
							for (const d of days) {
								const y = d.getFullYear();
								const m = String(d.getMonth() + 1).padStart(2, "0");
								const dd = String(d.getDate()).padStart(2, "0");
								localStorage.removeItem(`steps:${y}-${m}-${dd}`);
							}
						}
					}}>Reset</button>
				</div>
			</div>
		</div>
	);
}


