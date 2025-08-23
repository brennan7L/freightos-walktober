import clsx from "clsx";
import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
	label?: string;
	error?: string;
	optionsClassName?: string;
};

export function Select({ label, error, className, id, children, ...rest }: SelectProps) {
	const selectId = id ?? rest.name;
	return (
		<label className="block space-y-1.5">
			{label ? <span className="text-sm text-gray-700">{label}</span> : null}
			<select
				id={selectId}
				className={clsx(
					"w-full rounded border px-3 py-2 text-[15px] bg-white",
					error ? "border-red-500" : "border-gray-300",
					className,
				)}
				{...rest}
			>
				{children}
			</select>
			{error ? <span className="text-xs text-red-600">{error}</span> : null}
		</label>
	);
}
