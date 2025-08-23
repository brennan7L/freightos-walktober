import type { PropsWithChildren, ReactNode } from "react";

interface CardProps extends PropsWithChildren {
	title?: ReactNode;
	description?: ReactNode;
}

export function Card({ title, description, children }: CardProps) {
	return (
		<div className="rounded-lg border border-gray-200 bg-white shadow-sm">
			{title ? (
				<div className="px-4 py-3 border-b border-gray-200">
					<div className="font-medium text-[#0a2540]">{title}</div>
					{description ? (
						<div className="text-sm text-gray-600 mt-0.5">{description}</div>
					) : null}
				</div>
			) : null}
			<div className="p-4">{children}</div>
		</div>
	);
}
