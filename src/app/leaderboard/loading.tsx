export default function LeaderboardLoading() {
	return (
		<main className="flex flex-col gap-10 px-20 py-10 max-w-7xl mx-auto">
			<div className="flex flex-col gap-4">
				<div className="flex items-center gap-3">
					<span className="text-3xl font-bold text-accent-green">{">"}</span>
					<h1 className="text-[28px] font-bold">shame_leaderboard</h1>
				</div>
				<p className="font-body text-sm text-text-secondary">
					{"// the most roasted code on the internet"}
				</p>
				<div className="flex items-center gap-2">
					<span className="inline-block w-28 h-3 bg-bg-elevated animate-pulse rounded-sm" />
					<span className="text-xs font-body text-text-tertiary">·</span>
					<span className="inline-block w-24 h-3 bg-bg-elevated animate-pulse rounded-sm" />
				</div>
			</div>

			<div className="flex flex-col gap-5">
				{Array.from({ length: 5 }).map((_, index) => (
					<div
						key={`skeleton-${index.toString()}`}
						className="flex flex-col border border-border-primary overflow-hidden"
					>
						<div className="flex items-center justify-between h-12 px-5 border-b border-border-primary">
							<div className="flex items-center gap-4">
								<div className="flex items-center gap-1.5">
									<span className="inline-block w-3 h-3 bg-bg-elevated animate-pulse rounded-sm" />
									<span className="inline-block w-4 h-3 bg-bg-elevated animate-pulse rounded-sm" />
								</div>
								<div className="flex items-center gap-1.5">
									<span className="inline-block w-10 h-3 bg-bg-elevated animate-pulse rounded-sm" />
									<span className="inline-block w-6 h-3 bg-bg-elevated animate-pulse rounded-sm" />
								</div>
							</div>
							<div className="flex items-center gap-3">
								<span className="inline-block w-16 h-3 bg-bg-elevated animate-pulse rounded-sm" />
								<span className="inline-block w-14 h-3 bg-bg-elevated animate-pulse rounded-sm" />
							</div>
						</div>
						<div className="flex flex-col gap-2 p-4">
							<span className="inline-block w-4/5 h-3 bg-bg-elevated animate-pulse rounded-sm" />
							<span className="inline-block w-3/5 h-3 bg-bg-elevated animate-pulse rounded-sm" />
							<span className="inline-block w-2/3 h-3 bg-bg-elevated animate-pulse rounded-sm" />
							<span className="inline-block w-1/2 h-3 bg-bg-elevated animate-pulse rounded-sm" />
						</div>
					</div>
				))}
			</div>
		</main>
	);
}
