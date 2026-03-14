import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { Button } from "@/components/button";
import { RoastForm } from "@/components/roast-form";
import { SectionTitle } from "@/components/section-title";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";
import { HomeLeaderboard } from "./home-leaderboard";
import { HomeLeaderboardSkeleton } from "./home-leaderboard-skeleton";
import { HomeStats } from "./home-stats";

export default async function Home() {
	"use cache";
	cacheLife({ revalidate: 3600, expire: 86400 });

	prefetch(trpc.submission.getStats.queryOptions());

	return (
		<main className="flex flex-col items-center gap-8 px-10 pt-20">
			<div className="flex flex-col items-center gap-3">
				<h1 className="text-4xl font-bold">
					<span className="text-accent-green">$ </span>
					paste your code. get roasted.
				</h1>
				<p className="font-body text-sm text-text-secondary">
					{
						"// drop your code below and we'll rate it — brutally honest or full roast mode"
					}
				</p>
			</div>

			<RoastForm />

			<Suspense>
				<HydrateClient>
					<HomeStats />
				</HydrateClient>
			</Suspense>

			<div className="w-full max-w-240 mt-16 flex flex-col gap-6">
				<div className="flex items-center justify-between">
					<SectionTitle label="shame_leaderboard" />
					<Button variant="link" label="view_all" href="/leaderboard" />
				</div>
				<p className="text-code font-body text-text-tertiary">
					{"// the worst code on the internet, ranked by shame"}
				</p>

				<Suspense fallback={<HomeLeaderboardSkeleton />}>
					<HomeLeaderboard />
				</Suspense>
			</div>

			<div className="h-16" />
		</main>
	);
}
