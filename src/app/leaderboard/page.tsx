export const dynamic = "force-dynamic";

import type { BundledLanguage } from "shiki";
import { CodeBlock } from "@/components/code-block";
import { LeaderboardEntry } from "@/components/leaderboard-entry";
import { NavBar } from "@/components/navbar";
import { HydrateClient, trpc } from "@/trpc/server";

export default async function LeaderboardPage() {
	const { entries, stats } = await trpc.submission.leaderboard({ limit: 50 });

	return (
		<HydrateClient>
			<div className="min-h-screen bg-bg-page">
				<NavBar.Root>
					<NavBar.Logo />
					<NavBar.Spacer />
					<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
				</NavBar.Root>

				<main className="flex flex-col gap-10 px-20 py-10 max-w-screen-xl mx-auto">
					<div className="flex flex-col gap-4">
						<div className="flex items-center gap-3">
							<span className="text-3xl font-bold text-accent-green">
								{">"}
							</span>
							<h1 className="text-[28px] font-bold">shame_leaderboard</h1>
						</div>
						<p className="font-body text-sm text-text-secondary">
							{"// the most roasted code on the internet"}
						</p>
						<div className="flex items-center gap-2">
							<span className="text-xs font-body text-text-tertiary">
								{stats.totalSubmissions.toLocaleString()} submissions
							</span>
							<span className="text-xs font-body text-text-tertiary">·</span>
							<span className="text-xs font-body text-text-tertiary">
								avg score: {stats.avgScore.toFixed(1)}/10
							</span>
						</div>
					</div>

					<div className="flex flex-col gap-5">
						{entries.map((entry, i) => (
							<LeaderboardEntry.Root key={entry.id}>
								<LeaderboardEntry.Header
									rank={i + 1}
									score={entry.score}
									language={entry.language}
									lineCount={entry.lineCount}
								/>
								<CodeBlock.Root>
									<CodeBlock.Code
										code={entry.code}
										lang={entry.language as BundledLanguage}
									/>
								</CodeBlock.Root>
							</LeaderboardEntry.Root>
						))}
					</div>
				</main>
			</div>
		</HydrateClient>
	);
}
