import { CodeBlock } from "@/components/code-block";
import { LeaderboardEntry } from "@/components/leaderboard-entry";
import { NavBar } from "@/components/navbar";

const entries = [
	{
		rank: 1,
		score: 1.2,
		language: "javascript",
		lineCount: 3,
		code: `eval(prompt("enter code"))
document.write(response)
// trust the user lol`,
		lang: "javascript" as const,
	},
	{
		rank: 2,
		score: 1.8,
		language: "typescript",
		lineCount: 3,
		code: `if (x == true) { return true; }
else if (x == false) { return false; }
else { return !false; }`,
		lang: "typescript" as const,
	},
	{
		rank: 3,
		score: 2.1,
		language: "sql",
		lineCount: 2,
		code: `SELECT * FROM users WHERE 1=1
-- TODO: add authentication`,
		lang: "sql" as const,
	},
	{
		rank: 4,
		score: 2.3,
		language: "java",
		lineCount: 3,
		code: `catch (e) {
  // ignore
}`,
		lang: "java" as const,
	},
	{
		rank: 5,
		score: 2.5,
		language: "javascript",
		lineCount: 3,
		code: `const sleep = (ms) =>
  new Date(Date.now() + ms)
  while(new Date() < end) {}`,
		lang: "javascript" as const,
	},
];

export default function LeaderboardPage() {
	return (
		<div className="min-h-screen bg-bg-page">
			<NavBar.Root>
				<NavBar.Logo />
				<NavBar.Spacer />
				<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
			</NavBar.Root>

			<main className="flex flex-col gap-10 px-20 py-10 max-w-screen-xl mx-auto">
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
							2,847 submissions
						</span>
						<span className="text-xs font-body text-text-tertiary">·</span>
						<span className="text-xs font-body text-text-tertiary">
							avg score: 4.2/10
						</span>
					</div>
				</div>

				<div className="flex flex-col gap-5">
					{entries.map((entry) => (
						<LeaderboardEntry.Root key={entry.rank}>
							<LeaderboardEntry.Header
								rank={entry.rank}
								score={entry.score}
								language={entry.language}
								lineCount={entry.lineCount}
							/>
							<CodeBlock.Root>
								<CodeBlock.Code code={entry.code} lang={entry.lang} />
							</CodeBlock.Root>
						</LeaderboardEntry.Root>
					))}
				</div>
			</main>
		</div>
	);
}
