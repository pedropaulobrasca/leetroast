interface CodeLine {
	tokens: { text: string; color: string }[];
}

function Root({ children }: { children: React.ReactNode }) {
	return (
		<div className="border border-border-primary bg-bg-input max-w-140">
			{children}
		</div>
	);
}

function Header({ fileName }: { fileName: string }) {
	return (
		<div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary">
			<div className="w-2.5 h-2.5 rounded-full bg-accent-red" />
			<div className="w-2.5 h-2.5 rounded-full bg-accent-amber" />
			<div className="w-2.5 h-2.5 rounded-full bg-accent-green" />
			<div className="flex-1" />
			<span className="text-xs text-text-tertiary">{fileName}</span>
		</div>
	);
}

function Body({ lines }: { lines: CodeLine[] }) {
	return (
		<div className="flex">
			<div className="flex flex-col gap-1.5 py-3 px-2.5 bg-bg-surface border-r border-border-primary w-10 items-end">
				{lines.map((_, i) => (
					<span key={i} className="text-code text-text-tertiary leading-tight">
						{i + 1}
					</span>
				))}
			</div>
			<div className="flex flex-col gap-1.5 p-3 flex-1">
				{lines.map((line, i) => (
					<div key={i} className="flex">
						{line.tokens.map((token, j) => (
							<span
								key={j}
								className="text-code leading-tight whitespace-pre"
								style={{ color: token.color }}
							>
								{token.text}
							</span>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

export const CodeEditor = { Root, Header, Body };
