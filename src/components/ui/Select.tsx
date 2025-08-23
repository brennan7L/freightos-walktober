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
		<label className="block">
			{label ? (
				<span className="label-muted block mb-2">{label}</span>
			) : null}
			<select
				id={selectId}
				className={clsx(
					"input",
					error && "border-danger",
					className,
				)}
				{...rest}
			>
				{children}
			</select>
			{error ? (
				<span className="text-small text-danger mt-1 block">{error}</span>
			) : null}
		</label>
	);
}