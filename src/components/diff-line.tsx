type DiffType = "added" | "removed" | "context";

interface DiffLineProps {
	type: DiffType;
	code: string;
}

const config: Record<
	DiffType,
	{ prefix: string; prefixColor: string; textColor: string; bg: string }
> = {
	removed: {
		prefix: "-",
		prefixColor: "text-accent-red",
		textColor: "text-text-secondary",
		bg: "bg-diff-removed",
	},
	added: {
		prefix: "+",
		prefixColor: "text-accent-green",
		textColor: "text-text-primary",
		bg: "bg-diff-added",
	},
	context: {
		prefix: " ",
		prefixColor: "text-text-tertiary",
		textColor: "text-text-secondary",
		bg: "",
	},
};

export function DiffLine({ type, code }: DiffLineProps) {
	const { prefix, prefixColor, textColor, bg } = config[type];

	return (
		<div className={`flex gap-2 px-4 py-2 ${bg}`}>
			<span className={`text-code ${prefixColor}`}>{prefix}</span>
			<span className={`text-code ${textColor}`}>{code}</span>
		</div>
	);
}
