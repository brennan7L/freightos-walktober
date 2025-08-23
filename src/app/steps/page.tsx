"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/ui/Select";
import "./steps.css";

type StepEntry = {
	date: Date;
	steps: number;
	locked?: boolean;
};

type StorageEntry = {
	steps: string;
	locked: boolean;
};

type StorageData = {
	[key: string]: StorageEntry;
};

const STORAGE_KEY = "walktober:steps:v1";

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

function loadStorage(): StorageData {
	if (typeof window === 'undefined') return {};
	try {
		return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
	} catch {
		return {};
	}
}

function saveStorage(data: StorageData) {
	if (typeof window === 'undefined') return;
	localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function StepsPage() {
	const now = new Date();
	const currentYear = now.getFullYear();
	const [year, setYear] = useState<number>(currentYear);
	const [isLoading, setIsLoading] = useState(true);
	const [storage, setStorage] = useState<StorageData>(loadStorage);

	const days = useMemo(() => getOctoberDatesForYear(year), [year]);
	const weeks = useMemo(() => getCalendarGrid(year), [year]);
	
	const entries = useMemo(() => {
		return days.map(date => {
			const isoDate = `${year}-10-${String(date.getDate()).padStart(2, '0')}`;
			const stored = storage[isoDate];
			return {
				date,
				steps: stored?.steps ? parseInt(stored.steps, 10) : 0,
				locked: stored?.locked || false
			};
		});
	}, [days, year, storage]);

	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);

	// Handle input changes
	const handleStepInput = (dateKey: string, value: string) => {
		const cleanValue = value.replace(/\D/g, '').slice(0, 5);
		setStorage(prev => ({
			...prev,
			[dateKey]: {
				steps: cleanValue,
				locked: false
			}
		}));
	};

	// Handle save and lock
	const handleSaveAndLock = (dateKey: string, value: string) => {
		const cleanValue = value.replace(/\D/g, '').slice(0, 5);
		const steps = cleanValue || '0';
		
		setStorage(prev => {
			const newStorage = {
				...prev,
				[dateKey]: {
					steps,
					locked: true
				}
			};
			saveStorage(newStorage);
			return newStorage;
		});
	};

	// Handle unlock
	const handleUnlock = (dateKey: string) => {
		setStorage(prev => {
			const newStorage = {
				...prev,
				[dateKey]: {
					steps: prev[dateKey]?.steps || '0',
					locked: false
				}
			};
			saveStorage(newStorage);
			return newStorage;
		});
	};

	// Load storage on mount and year change
	useEffect(() => {
		setIsLoading(true);
		setStorage(loadStorage());
		setIsLoading(false);
	}, [year]);

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-semibold">Daily Steps (October {year})</h1>
			
			<div className="controls" role="toolbar" aria-label="Calendar controls">
				<Select 
					value={year} 
					onChange={(e) => setYear(Number(e.target.value))} 
					label="Year" 
					className="w-28"
					aria-label="Select year"
				>
					<option value={currentYear - 1}>{currentYear - 1}</option>
					<option value={currentYear}>{currentYear}</option>
					<option value={currentYear + 1}>{currentYear + 1}</option>
				</Select>
				<span className="text-sm text-gray-500">Local timezone</span>
			</div>

			<div 
				className="total-bar" 
				role="status" 
				aria-live="polite" 
				aria-atomic="true"
				id="total-bar"
			>
				<div className="total-bar__title">Total Steps (Month)</div>
				<div className="total-bar__value nums">
					<span id="total-steps">{totalSteps.toLocaleString()}</span>
				</div>
			</div>

			<div 
				className="calendar" 
				role="grid" 
				aria-label="October calendar"
				aria-busy={isLoading}
			>
				{weekdayLabels.map((d) => (
					<div 
						key={d} 
						className="weekday" 
						role="columnheader"
						aria-label={d}
					>
						{d}
					</div>
				))}
				{weeks.flat().map((cell, i) => {
					if (!cell) return (
						<div 
							key={`empty-${i}`} 
							className="calendar-cell" 
							role="gridcell" 
							aria-hidden="true" 
							style={{ visibility: "hidden" }} 
						/>
					);

					const idx = cell.getDate() - 1;
					const entry = entries[idx];
					const dayNum = cell.getDate();
					const isWeekend = cell.getDay() === 0 || cell.getDay() === 6;
					const isToday = new Date().toDateString() === cell.toDateString();
					const isoDate = `${year}-10-${String(dayNum).padStart(2, "0")}`;
					const dayLabel = `October ${dayNum}${isToday ? " (Today)" : ""}`;

					return (
						<div 
							key={dayNum} 
							className="calendar-cell" 
							role="gridcell" 
							aria-label={dayLabel}
						>
							<article 
								className={`day-card ${entry.locked ? "is-locked" : ""} ${isWeekend ? "day-weekend" : ""} ${isToday ? "day-today" : ""}`}
								data-date={isoDate}
								aria-busy={isLoading}
							>
								<div className="card3d">
									<section 
										className="face face--front"
										aria-label={`Enter steps for ${dayLabel}`}
									>
										<header className="day-head">
											<div className="day-title">Oct {dayNum}</div>
										</header>
										<label className="step-input">
											<span className="label-muted">Steps</span>
											<input
												className="steps-input"
												type="text"
												inputMode="numeric"
												pattern="[0-9]*"
												maxLength={5}
												placeholder="00000"
												aria-label={`Steps for ${dayLabel}`}
												value={storage[isoDate]?.steps || ''}
												onChange={(e) => handleStepInput(isoDate, e.target.value)}
												disabled={isLoading}
											/>
										</label>
										<div className="actions">
											<button 
												className="btn btn-primary save-lock" 
												type="button"
												onClick={() => handleSaveAndLock(isoDate, storage[isoDate]?.steps || '')}
												disabled={isLoading}
												aria-label={`Save and lock steps for ${dayLabel}`}
											>
												Save & Lock
											</button>
										</div>
									</section>

									<section 
										className="face face--back" 
										aria-label={`Locked steps for ${dayLabel}`}
										aria-live="polite"
									>
										<header className="day-head">
											<div className="day-title">Oct {dayNum}</div>
											<button
												className="lock-toggle"
												type="button"
												aria-pressed="true"
												aria-label={`Unlock ${dayLabel}`}
												title="Unlock"
												onClick={() => handleUnlock(isoDate)}
												disabled={isLoading}
											>
												🔒
											</button>
										</header>
										<div className="locked-steps">
											<div className="locked-label">Steps</div>
											<div 
												className="locked-value" 
												data-display
												aria-label={`${entry.steps.toLocaleString()} steps`}
											>
												{entry.steps.toString()}
											</div>
										</div>
									</section>
								</div>
							</article>
						</div>
					);
				})}
			</div>
		</div>
	);
}