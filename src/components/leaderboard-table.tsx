function getScoreColor(score: number): string {
	if (score <= 3) return "text-accent-red";
	if (score <= 6) return "text-accent-amber";
	return "text-accent-green";
}

function getRankColor(rank: number): string {
	if (rank === 1) return "text-accent-amber";
	return "text-text-secondary";
}

function Root({ children }: { children: React.ReactNode }) {
	return <div className="border border-border-primary">{children}</div>;
}

function Header() {
	return (
		<div className="flex items-center h-10 px-5 bg-bg-surface border-b border-border-primary">
			<span className="text-xs font-medium text-text-tertiary w-12.5">#</span>
			<span className="text-xs font-medium text-text-tertiary w-17.5">
				score
			</span>
			<span className="text-xs font-medium text-text-tertiary flex-1">
				code
			</span>
			<span className="text-xs font-medium text-text-tertiary w-25">lang</span>
		</div>
	);
}

function Row({
	rank,
	score,
	codeLines,
	language,
}: {
	rank: number;
	score: number;
	codeLines: string[];
	language: string;
}) {
	return (
		<div className="flex items-start px-5 py-4 border-b border-border-primary last:border-b-0">
			<span className={`text-xs w-12.5 pt-0.5 ${getRankColor(rank)}`}>
				{rank}
			</span>
			<span
				className={`text-xs font-bold w-17.5 pt-0.5 ${getScoreColor(score)}`}
			>
				{score.toFixed(1)}
			</span>
			<div className="flex flex-col gap-0.5 flex-1">
				{codeLines.map((line, j) => (
					<span
						key={j}
						className={`text-xs ${line.startsWith("//") || line.startsWith("--") ? "text-code-comment" : "text-text-primary"}`}
					>
						{line}
					</span>
				))}
			</div>
			<span className="text-xs text-text-secondary w-25">{language}</span>
		</div>
	);
}

export const LeaderboardTable = { Root, Header, Row };
