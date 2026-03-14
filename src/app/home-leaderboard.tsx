import { cacheLife } from "next/cache";
import Link from "next/link";
import type { BundledLanguage } from "shiki";
import { CodeBlock } from "@/components/code-block";
import { LeaderboardEntry } from "@/components/leaderboard-entry";
import { LeaderboardEntryCode } from "@/components/leaderboard-entry-code";
import { caller } from "@/trpc/server";

export async function HomeLeaderboard() {
	"use cache";
	cacheLife({ revalidate: 3600, expire: 86400 });

	const { entries, totalCount } = await caller.submission.leaderboard({
		limit: 3,
	});

	return (
		<>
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

			<p className="text-xs font-body text-text-tertiary text-center">
				showing top {entries.length} of {totalCount.toLocaleString()} ·{" "}
				<Link
					href="/leaderboard"
					className="text-text-secondary hover:text-text-primary transition-colors"
				>
					view full leaderboard {">>"}
				</Link>
			</p>
		</>
	);
}
