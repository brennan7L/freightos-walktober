"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/ui/Select";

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

function formatISO(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function loadEntriesFromStorage(targetYear: number): StepEntry[] {
	if (typeof window === "undefined") return [];
	try {
		const store = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
		return getOctoberDatesForYear(targetYear).map((d) => {
			const key = formatISO(d);
			const entry = store[key] || {};
			return {
				date: d,
				steps: Number(entry.steps) || 0,
				locked: Boolean(entry.locked)
			};
		});
	} catch {
		return getOctoberDatesForYear(targetYear).map(d => ({ date: d, steps: 0, locked: false }));
	}
}

export default function StepsPage() {
	const now = new Date();
	const currentYear = now.getFullYear();
	const [year, setYear] = useState<number>(currentYear);

	const days = useMemo(() => getOctoberDatesForYear(year), [year]);
	const weeks = useMemo(() => getCalendarGrid(year), [year]);
	const [entries, setEntries] = useState<StepEntry[]>(days.map((d) => ({ date: d, steps: 0, locked: false })));

	const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	const totalSteps = entries.reduce((sum, e) => sum + e.steps, 0);

	// Load entries on mount and year change
	useEffect(() => {
		setEntries(loadEntriesFromStorage(year));
	}, [year]);

	// Update total in DOM
	useEffect(() => {
		const $total = document.getElementById("total-steps");
		if ($total) $total.textContent = totalSteps.toLocaleString();
	}, [totalSteps]);

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-semibold">Daily Steps (October {year})</h2>
			<div className="controls">
				<Select value={year} onChange={(e) => setYear(Number(e.target.value))} label="Year" className="w-28">
					<option value={currentYear - 1}>{currentYear - 1}</option>
					<option value={currentYear}>{currentYear}</option>
					<option value={currentYear + 1}>{currentYear + 1}</option>
				</Select>
				<span className="text-sm text-gray-500">Local timezone</span>
			</div>

			<div className="total-bar" aria-live="polite" id="total-bar">
				<div className="total-bar__title">Total Steps (Month)</div>
				<div className="total-bar__value nums"><span id="total-steps">0</span></div>
			</div>

			<div className="calendar">
				{weekdayLabels.map((d) => (
					<div key={d} className="weekday">{d}</div>
				))}
				{weeks.flat().map((cell, i) => {
					if (!cell) return <div key={`b-${i}`} style={{ visibility: "hidden" }} />;
					const idx = cell.getDate() - 1;
					const entry = entries[idx];
					const dayNum = cell.getDate();
					const isWeekend = cell.getDay() === 0 || cell.getDay() === 6;
					const isToday = new Date().toDateString() === cell.toDateString();
					const isoDate = `${year}-10-${String(dayNum).padStart(2, "0")}`;
					return (
						<div key={dayNum}>
							<article className={`day-card ${entry.locked ? "is-locked" : ""}`} data-date={isoDate}>
								<div className="card3d">
									<section className="face face--front">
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
												aria-label={`Steps for Oct ${dayNum}`}
												defaultValue={String(entry.steps || "")}
											/>
										</label>
										<div className="actions">
											<button className="btn btn-primary save-lock" type="button">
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
											>
												🔒
											</button>
										</header>
										<div className="locked-steps">
											<div className="locked-label">Steps</div>
											<div className="value" data-display>{entry.steps.toString()}</div>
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