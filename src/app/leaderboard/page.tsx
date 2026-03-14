import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import type { BundledLanguage } from "shiki";
import { CodeBlock } from "@/components/code-block";
import { LeaderboardEntry } from "@/components/leaderboard-entry";
import { LeaderboardEntryCode } from "@/components/leaderboard-entry-code";
import { caller } from "@/trpc/server";

export const metadata: Metadata = {
	title: "Shame Leaderboard — LeetRoast",
	description:
		"The most roasted code on the internet. See the worst-scored submissions ranked by shame.",
};

export default async function LeaderboardPage() {
	"use cache";
	cacheLife({ revalidate: 3600, expire: 86400 });

	const [stats, { entries }] = await Promise.all([
		caller.submission.getStats(),
		caller.submission.leaderboard({ limit: 50 }),
	]);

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
				{entries.map((entry) => (
					<LeaderboardEntry.Root key={entry.id}>
						<LeaderboardEntry.Header
							id={entry.id}
							rank={entry.rank}
							score={entry.score}
							language={entry.language}
							lineCount={entry.lineCount}
						/>
						<LeaderboardEntryCode lineCount={entry.lineCount}>
							<CodeBlock.Root>
								<CodeBlock.Code
									code={entry.code}
									lang={entry.language as BundledLanguage}
								/>
							</CodeBlock.Root>
						</LeaderboardEntryCode>
					</LeaderboardEntry.Root>
				))}
			</div>
		</main>
	);
}
