import type { PropsWithChildren } from "react";

export function Table({ children }: PropsWithChildren) {
	return <table className="min-w-full text-left border border-gray-200 bg-white rounded-lg overflow-hidden">{children}</table>;
}

export function THead({ children }: PropsWithChildren) {
	return <thead className="bg-gray-50 text-sm text-gray-700">{children}</thead>;
}

export function TBody({ children }: PropsWithChildren) {
	return <tbody className="text-[15px]">{children}</tbody>;
}

export function Tr({ children }: PropsWithChildren) {
	return <tr className="border-t border-gray-200">{children}</tr>;
}

export function Th({ children }: PropsWithChildren) {
	return <th className="px-4 py-2 font-medium">{children}</th>;
}

export function Td({ children }: PropsWithChildren) {
	return <td className="px-4 py-2 align-middle">{children}</td>;
}
