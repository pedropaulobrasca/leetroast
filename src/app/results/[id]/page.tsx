import { notFound } from "next/navigation";
import type { BundledLanguage } from "shiki";
import { AnalysisCard } from "@/components/analysis-card";
import type { BadgeVariant } from "@/components/badge";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { CodeBlock } from "@/components/code-block";
import { DiffBlock } from "@/components/diff-block";
import { NavBar } from "@/components/navbar";
import { ScoreRing } from "@/components/score-ring";
import { SectionTitle } from "@/components/section-title";
import { HydrateClient, trpc } from "@/trpc/server";

function severityToVariant(severity: string): BadgeVariant {
	if (severity === "critical") return "critical";
	if (severity === "warning") return "warning";
	return "good";
}

function getVerdictVariant(verdict: string): BadgeVariant {
	if (verdict === "needs_serious_help" || verdict === "bad") return "critical";
	if (verdict === "mediocre") return "warning";
	return "good";
}

export default async function ResultsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const submission = await trpc.submission.getById({ id });

	if (!submission) notFound();

	const lang = submission.language as BundledLanguage;
	const issues = (submission.issues ?? []) as {
		severity: "critical" | "warning" | "good";
		title: string;
		description: string;
	}[];
	const suggestedFix = (submission.suggestedFix ?? []) as {
		type: "context" | "added" | "removed";
		code: string;
	}[];

	return (
		<HydrateClient>
			<div className="min-h-screen bg-bg-page">
				<NavBar.Root>
					<NavBar.Logo />
					<NavBar.Spacer />
					<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
				</NavBar.Root>

				<main className="flex flex-col gap-10 px-20 py-10 max-w-screen-xl mx-auto">
					<div className="flex items-center gap-12">
						<ScoreRing score={submission.score} />
						<div className="flex flex-col gap-4 flex-1">
							<Badge
								variant={getVerdictVariant(submission.verdict)}
								label={`verdict: ${submission.verdict}`}
							/>
							<p className="font-body text-xl text-text-primary leading-relaxed">
								{submission.roastQuote}
							</p>
							<div className="flex items-center gap-4">
								<span className="text-xs text-text-tertiary">
									lang: {submission.language}
								</span>
								<span className="text-xs text-text-tertiary">·</span>
								<span className="text-xs text-text-tertiary">
									{submission.lineCount} lines
								</span>
							</div>
							<div>
								<Button variant="secondary" label="share_roast" />
							</div>
						</div>
					</div>

					<div className="h-px bg-border-primary" />

					<div className="flex flex-col gap-4">
						<SectionTitle label="your_submission" />
						<CodeBlock.Root>
							<CodeBlock.Header />
							<CodeBlock.Code code={submission.code} lang={lang} />
						</CodeBlock.Root>
					</div>

					<div className="h-px bg-border-primary" />

					{issues.length > 0 && (
						<>
							<div className="flex flex-col gap-6">
								<SectionTitle label="detailed_analysis" />
								<div className="grid grid-cols-2 gap-5">
									{issues.map((issue) => (
										<AnalysisCard.Root key={issue.title}>
											<Badge
												variant={severityToVariant(issue.severity)}
												label={issue.severity}
											/>
											<AnalysisCard.Title>{issue.title}</AnalysisCard.Title>
											<AnalysisCard.Description>
												{issue.description}
											</AnalysisCard.Description>
										</AnalysisCard.Root>
									))}
								</div>
							</div>

							<div className="h-px bg-border-primary" />
						</>
					)}

					{suggestedFix.length > 0 && (
						<div className="flex flex-col gap-6">
							<SectionTitle label="suggested_fix" />
							<DiffBlock.Root>
								<DiffBlock.Header fileName="your_code → improved_code" />
								<DiffBlock.Body lines={suggestedFix} />
							</DiffBlock.Root>
						</div>
					)}
				</main>
			</div>
		</HydrateClient>
	);
}
