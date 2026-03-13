type LineType = "context" | "removed" | "added";

interface DiffBlockLine {
	type: LineType;
	code: string;
}

const lineConfig: Record<
	LineType,
	{ prefix: string; prefixColor: string; textColor: string; bg: string }
> = {
	context: {
		prefix: " ",
		prefixColor: "text-text-tertiary",
		textColor: "text-text-primary",
		bg: "",
	},
	removed: {
		prefix: "-",
		prefixColor: "text-accent-red",
		textColor: "text-accent-red",
		bg: "bg-accent-red/8",
	},
	added: {
		prefix: "+",
		prefixColor: "text-accent-green",
		textColor: "text-accent-green",
		bg: "bg-accent-green/8",
	},
};

function Root({ children }: { children: React.ReactNode }) {
	return (
		<div className="border border-border-primary bg-bg-input overflow-hidden">
			{children}
		</div>
	);
}

function Header({ fileName }: { fileName: string }) {
	return (
		<div className="flex items-center h-10 px-4 border-b border-border-primary">
			<span className="text-xs font-medium text-text-secondary">
				{fileName}
			</span>
		</div>
	);
}

function Body({ lines }: { lines: DiffBlockLine[] }) {
	return (
		<div className="flex flex-col py-1">
			{lines.map((line, i) => {
				const { prefix, prefixColor, textColor, bg } = lineConfig[line.type];
				return (
					<div key={i} className={`flex items-center h-7 px-4 ${bg}`}>
						<span className={`text-xs w-5 shrink-0 ${prefixColor}`}>
							{prefix}
						</span>
						<span className={`text-xs ${textColor}`}>{line.code}</span>
					</div>
				);
			})}
		</div>
	);
}

export const DiffBlock = { Root, Header, Body };
