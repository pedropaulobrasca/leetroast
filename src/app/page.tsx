import Link from "next/link";
import { Button } from "@/components/button";
import { LeaderboardTable } from "@/components/leaderboard-table";
import { NavBar } from "@/components/navbar";
import { RoastForm } from "@/components/roast-form";
import { SectionTitle } from "@/components/section-title";

const leaderboardData = [
	{
		rank: 1,
		score: 1.2,
		codeLines: [
			'eval(prompt("enter code"))',
			"document.write(response)",
			"// trust the user lol",
		],
		language: "javascript",
	},
	{
		rank: 2,
		score: 1.8,
		codeLines: [
			"if (x == true) { return true; }",
			"else if (x == false) { return false; }",
			"else { return !false; }",
		],
		language: "typescript",
	},
	{
		rank: 3,
		score: 2.1,
		codeLines: ["SELECT * FROM users WHERE 1=1", "-- TODO: add authentication"],
		language: "sql",
	},
];

export default function Home() {
	return (
		<div className="min-h-screen bg-bg-page">
			<NavBar.Root>
				<NavBar.Logo />
				<NavBar.Spacer />
				<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
			</NavBar.Root>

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

				<div className="flex items-center gap-6 justify-center">
					<span className="text-xs font-body text-text-tertiary">
						2,847 codes roasted
					</span>
					<span className="text-xs text-text-tertiary">·</span>
					<span className="text-xs font-body text-text-tertiary">
						avg score: 4.2/10
					</span>
				</div>

				<div className="w-full max-w-240 mt-16 flex flex-col gap-6">
					<div className="flex items-center justify-between">
						<SectionTitle label="shame_leaderboard" />
						<Button variant="link" label="view_all" href="/leaderboard" />
					</div>
					<p className="text-code font-body text-text-tertiary">
						{"// the worst code on the internet, ranked by shame"}
					</p>
					<LeaderboardTable.Root>
						<LeaderboardTable.Header />
						{leaderboardData.map((entry) => (
							<LeaderboardTable.Row
								key={entry.rank}
								rank={entry.rank}
								score={entry.score}
								codeLines={entry.codeLines}
								language={entry.language}
							/>
						))}
					</LeaderboardTable.Root>
					<Link
						href="/leaderboard"
						className="text-xs font-body text-text-tertiary text-center hover:text-text-secondary transition-colors"
					>
						{"showing top 3 of 2,847 · view full leaderboard >>"}
					</Link>
				</div>

				<div className="h-16" />
			</main>
		</div>
	);
}
