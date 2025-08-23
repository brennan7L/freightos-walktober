import clsx from "clsx";
import type { PropsWithChildren } from "react";

type BadgeVariant = "default" | "success" | "warning" | "muted";

export function Badge({ children, variant = "default" }: PropsWithChildren<{ variant?: BadgeVariant }>) {
	const styles: Record<BadgeVariant, string> = {
		default: "bg-gray-100 text-gray-800",
		success: "bg-emerald-100 text-emerald-700",
		warning: "bg-amber-100 text-amber-700",
		muted: "bg-gray-50 text-gray-600",
	};
	return (
		<span className={clsx("inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", styles[variant])}>
			{children}
		</span>
	);
}
