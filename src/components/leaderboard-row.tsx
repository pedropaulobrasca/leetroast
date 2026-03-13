function getScoreColor(score: number): string {
	if (score <= 3) return "text-accent-red";
	if (score <= 6) return "text-accent-amber";
	return "text-accent-green";
}

function Root({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex items-center gap-6 px-5 py-4 border-b border-border-primary">
			{children}
		</div>
	);
}

function Rank({ value }: { value: number }) {
	return <span className="text-code text-text-tertiary w-10">#{value}</span>;
}

function Score({ value }: { value: number }) {
	return (
		<span className={`text-code font-bold w-15 ${getScoreColor(value)}`}>
			{value.toFixed(1)}
		</span>
	);
}

function Code({ children }: { children: React.ReactNode }) {
	return (
		<span className="text-xs text-text-secondary flex-1 truncate">
			{children}
		</span>
	);
}

function Language({ children }: { children: React.ReactNode }) {
	return (
		<span className="text-xs text-text-tertiary w-25 text-right">
			{children}
		</span>
	);
}

export const LeaderboardRow = { Root, Rank, Score, Code, Language };
