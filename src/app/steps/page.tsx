"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/ui/Select";
import "./steps.css";

type StepEntry = {
	date: Date;
	steps: number;
	locked?: boolean;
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

function loadEntriesFromStorage(year: number): StepEntry[] {
	if (typeof window === 'undefined') return [];
	
	try {
		const store = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
		const dates = getOctoberDatesForYear(year);
		
		return dates.map(date => {
			const isoDate = `${year}-10-${String(date.getDate()).padStart(2, '0')}`;
			const stored = store[isoDate];
			return {
				date,
				steps: stored?.steps ? parseInt(stored.steps, 10) : 0,
				locked: stored?.locked || false
			};
		});
	} catch (err) {
		console.error('Failed to load entries:', err);
		return getOctoberDatesForYear(year).map(date => ({ date, steps: 0, locked: false }));
	}
}

export default function StepsPage() {
	const now = new Date();
	const currentYear = now.getFullYear();
	const [year, setYear] = useState<number>(currentYear);
	const [isLoading, setIsLoading] = useState(true);

	const days = useMemo(() => getOctoberDatesForYear(year), [year]);
	const weeks = useMemo(() => getCalendarGrid(year), [year]);
	const [entries, setEntries] = useState<StepEntry[]>(days.map((d) => ({ date: d, steps: 0, locked: false })));

	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);

	// Load entries on mount and year change
	useEffect(() => {
		setIsLoading(true);
		const loadedEntries = loadEntriesFromStorage(year);
		setEntries(loadedEntries);
		setIsLoading(false);
	}, [year]);

	// Update total in DOM
	useEffect(() => {
		const $total = document.getElementById("total-steps");
		if ($total) $total.textContent = totalSteps.toLocaleString();
	}, [totalSteps]);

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
								className={`day-card ${entry.locked ? "is-locked" : ""}`} 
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
												defaultValue={String(entry.steps || "")}
												disabled={isLoading}
											/>
										</label>
										<div className="actions">
											<button 
												className="btn btn-primary save-lock" 
												type="button"
												onClick={() => {/* handled by client script */}}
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
												onClick={() => {/* handled by client script */}}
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

			<script dangerouslySetInnerHTML={{ __html: `
(() => {
  const STORAGE_KEY = "walktober:steps:v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } };
  const save = (obj) => localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  const store = load();

  function parseNum(v){ return Number(String(v||"").replace(/\\D/g,"")) || 0; }

  function computeTotal(){
    let sum = 0;
    document.querySelectorAll(".day-card").forEach(card => {
      const dateKey = card.getAttribute("data-date");
      const locked = store[dateKey]?.locked;
      const input = card.querySelector(".steps-input");
      const display = card.querySelector("[data-display]");
      if (locked) {
        sum += parseNum(store[dateKey]?.steps || display?.textContent);
      } else {
        sum += parseNum(input?.value);
      }
    });
    const $total = document.getElementById("total-steps");
    if ($total) $total.textContent = sum.toLocaleString();
  }

  document.querySelectorAll(".day-card").forEach(card => {
    const dateKey = card.getAttribute("data-date") || "";
    const input   = card.querySelector(".steps-input");
    const saveBtn = card.querySelector(".save-lock");
    const toggle  = card.querySelector(".lock-toggle");
    const display = card.querySelector("[data-display]");

    if (!input || !saveBtn || !toggle || !display) return;

    // digits only (≤5)
    input.addEventListener("input", e => {
      const v = e.target.value.replace(/\\D/g,"").slice(0,5);
      e.target.value = v;
      computeTotal();
    });

    // hydrate
    if (store[dateKey]?.locked) {
      card.classList.add("is-locked");
      display.textContent = store[dateKey].steps || "0";
      toggle.setAttribute("aria-pressed","true");
      toggle.setAttribute("aria-label", \`Unlock \${dateKey}\`);
    } else {
      input.value = store[dateKey]?.steps || "";
      toggle.setAttribute("aria-pressed","false");
      toggle.setAttribute("aria-label", \`Lock \${dateKey}\`);
    }

    // Save & Lock: set number then show back face
    saveBtn.addEventListener("click", () => {
      const raw = (input.value || "").replace(/\\D/g,"").slice(0,5);
      const steps = raw ? String(parseInt(raw,10)) : "0";
      display.textContent = steps;
      display.setAttribute("aria-label", \`\${parseInt(steps, 10).toLocaleString()} steps\`);

      card.classList.add("is-locked");
      toggle.setAttribute("aria-pressed","true");
      toggle.setAttribute("aria-label", \`Unlock \${dateKey}\`);

      store[dateKey] = { steps, locked: true };
      save(store);
      computeTotal();
    });

    // Unlock: show front face and focus input
    toggle.addEventListener("click", () => {
      card.classList.remove("is-locked");
      toggle.setAttribute("aria-pressed","false");
      toggle.setAttribute("aria-label", \`Lock \${dateKey}\`);
      input.value = store[dateKey]?.steps || "";
      store[dateKey] = { steps: input.value || "0", locked: false };
      save(store);
      setTimeout(() => input.focus({ preventScroll:true }), 0);
      computeTotal();
    });
  });

  computeTotal(); // initial
})();
			` }} />
		</div>
	);
}