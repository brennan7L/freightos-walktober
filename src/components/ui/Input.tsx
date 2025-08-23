import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
	error?: string;
};

export function Input({ label, error, className, id, ...rest }: InputProps) {
	const inputId = id ?? rest.name;
	return (
		<label className="block space-y-1.5">
			{label ? <span className="text-sm text-gray-700">{label}</span> : null}
			<input
				id={inputId}
				className={clsx(
					"w-full rounded border px-3 py-2 text-[15px]",
					error ? "border-red-500" : "border-gray-300",
					className,
				)}
				{...rest}
			/>
			{error ? <span className="text-xs text-red-600">{error}</span> : null}
		</label>
	);
}
