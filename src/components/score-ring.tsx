interface ScoreRingProps {
	score: number;
	maxScore?: number;
}

function getScoreColor(score: number): string {
	if (score <= 3) return "#EF4444";
	if (score <= 6) return "#F59E0B";
	return "#10B981";
}

export function ScoreRing({ score, maxScore = 10 }: ScoreRingProps) {
	const radius = 86;
	const strokeWidth = 4;
	const circumference = 2 * Math.PI * radius;
	const progress = (score / maxScore) * circumference;
	const scoreColor = getScoreColor(score);

	return (
		<div className="relative w-45 h-45">
			<svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
				<circle
					cx="90"
					cy="90"
					r={radius}
					fill="none"
					stroke="#2A2A2A"
					strokeWidth={strokeWidth}
				/>
				<circle
					cx="90"
					cy="90"
					r={radius}
					fill="none"
					stroke={scoreColor}
					strokeWidth={strokeWidth}
					strokeDasharray={`${progress} ${circumference}`}
					strokeLinecap="round"
				/>
			</svg>
			<div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
				<span className="text-5xl font-bold text-text-primary leading-none">
					{score.toFixed(1)}
				</span>
				<span className="text-base text-text-tertiary leading-none">
					/{maxScore}
				</span>
			</div>
		</div>
	);
}
