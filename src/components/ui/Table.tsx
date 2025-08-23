import type { PropsWithChildren } from "react";

export function Table({ children }: PropsWithChildren) {
	return <table className="table">{children}</table>;
}

export function THead({ children }: PropsWithChildren) {
	return <thead>{children}</thead>;
}

export function TBody({ children }: PropsWithChildren) {
	return <tbody>{children}</tbody>;
}

export function Tr({ children }: PropsWithChildren) {
	return <tr>{children}</tr>;
}

export function Th({ children }: PropsWithChildren) {
	return <th>{children}</th>;
}

export function Td({ children }: PropsWithChildren) {
	return <td>{children}</td>;
}
