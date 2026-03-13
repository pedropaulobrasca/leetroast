function getScoreColor(score: number): string {
	if (score <= 3) return "text-accent-red";
	if (score <= 6) return "text-accent-amber";
	return "text-accent-green";
}

function Root({ children }: { children: React.ReactNode }) {
	return (
		<div className="border border-border-primary overflow-hidden">
			{children}
		</div>
	);
}

function Header({
	rank,
	score,
	language,
	lineCount,
}: {
	rank: number;
	score: number;
	language: string;
	lineCount: number;
}) {
	return (
		<div className="flex items-center justify-between h-12 px-5 border-b border-border-primary">
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-1.5">
					<span className="text-code text-text-tertiary">#</span>
					<span className="text-sm font-bold text-accent-amber">{rank}</span>
				</div>
				<div className="flex items-center gap-1.5">
					<span className="text-xs text-text-tertiary">score</span>
					<span className={`text-sm font-bold ${getScoreColor(score)}`}>
						{score.toFixed(1)}
					</span>
				</div>
			</div>
			<div className="flex items-center gap-3">
				<span className="text-xs text-text-secondary">{language}</span>
				<span className="text-xs text-text-tertiary">{lineCount} lines</span>
			</div>
		</div>
	);
}

export const LeaderboardEntry = { Root, Header };
