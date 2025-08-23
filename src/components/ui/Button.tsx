import clsx from "clsx";
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = PropsWithChildren<
	ButtonHTMLAttributes<HTMLButtonElement> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
	}
>;

export function Button({
	children,
	className,
	variant = "primary",
	size = "md",
	...rest
}: ButtonProps) {
	const base = "inline-flex items-center justify-center rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60";
	const variants: Record<ButtonVariant, string> = {
		primary: "bg-[#635bff] text-white hover:bg-[#5848ff] focus:ring-[#635bff]",
		outline: "border border-gray-300 text-[#0a2540] hover:bg-white focus:ring-gray-300",
		ghost: "text-[#0a2540] hover:bg-white focus:ring-gray-200",
	};
	const sizes: Record<ButtonSize, string> = {
		sm: "px-3 py-1.5 text-sm",
		md: "px-4 py-2 text-sm",
		lg: "px-5 py-2.5 text-base",
	};
	return (
		<button className={clsx(base, variants[variant], sizes[size], className)} {...rest}>
			{children}
		</button>
	);
}
