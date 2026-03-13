import { AnalysisCard } from "@/components/analysis-card";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { CodeBlock } from "@/components/code-block";
import { DiffBlock } from "@/components/diff-block";
import { NavBar } from "@/components/navbar";
import { ScoreRing } from "@/components/score-ring";
import { SectionTitle } from "@/components/section-title";

const submittedCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }

  if (total > 100) {
    console.log("discount applied");
    total = total * 0.9;
  }

  // TODO: handle tax calculation
  // TODO: handle currency conversion

  return total;
}`;

const issues = [
	{
		variant: "critical" as const,
		badgeLabel: "critical",
		title: "using var instead of const/let",
		description:
			"var is function-scoped and leads to hoisting bugs. use const by default, let when reassignment is needed.",
	},
	{
		variant: "warning" as const,
		badgeLabel: "warning",
		title: "imperative loop pattern",
		description:
			"for loops are verbose and error-prone. use .reduce() or .map() for cleaner, functional transformations.",
	},
	{
		variant: "good" as const,
		badgeLabel: "good",
		title: "clear naming conventions",
		description:
			"calculateTotal and items are descriptive, self-documenting names that communicate intent without comments.",
	},
	{
		variant: "good" as const,
		badgeLabel: "good",
		title: "single responsibility",
		description:
			"the function does one thing well — calculates a total. no side effects, no mixed concerns, no hidden complexity.",
	},
];

const diffLines = [
	{ type: "context" as const, code: "function calculateTotal(items) {" },
	{ type: "removed" as const, code: "  var total = 0;" },
	{
		type: "removed" as const,
		code: "  for (var i = 0; i < items.length; i++) {",
	},
	{ type: "removed" as const, code: "    total = total + items[i].price;" },
	{ type: "removed" as const, code: "  }" },
	{ type: "removed" as const, code: "  return total;" },
	{
		type: "added" as const,
		code: "  return items.reduce((sum, item) => sum + item.price, 0);",
	},
	{ type: "context" as const, code: "}" },
];

export default function ResultsPage() {
	return (
		<div className="min-h-screen bg-bg-page">
			<NavBar.Root>
				<NavBar.Logo />
				<NavBar.Spacer />
				<NavBar.Link href="/leaderboard">leaderboard</NavBar.Link>
			</NavBar.Root>

			<main className="flex flex-col gap-10 px-20 py-10 max-w-screen-xl mx-auto">
				<div className="flex items-center gap-12">
					<ScoreRing score={3.5} />
					<div className="flex flex-col gap-4 flex-1">
						<Badge variant="critical" label="verdict: needs_serious_help" />
						<p className="font-body text-xl text-text-primary leading-relaxed">
							{
								'"this code looks like it was written during a power outage... in 2005."'
							}
						</p>
						<div className="flex items-center gap-4">
							<span className="text-xs text-text-tertiary">
								lang: javascript
							</span>
							<span className="text-xs text-text-tertiary">·</span>
							<span className="text-xs text-text-tertiary">7 lines</span>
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
						<CodeBlock.Header fileName="calculate.js" />
						<CodeBlock.Code code={submittedCode} lang="javascript" />
					</CodeBlock.Root>
				</div>

				<div className="h-px bg-border-primary" />

				<div className="flex flex-col gap-6">
					<SectionTitle label="detailed_analysis" />
					<div className="grid grid-cols-2 gap-5">
						{issues.map((issue) => (
							<AnalysisCard.Root key={issue.title}>
								<Badge variant={issue.variant} label={issue.badgeLabel} />
								<AnalysisCard.Title>{issue.title}</AnalysisCard.Title>
								<AnalysisCard.Description>
									{issue.description}
								</AnalysisCard.Description>
							</AnalysisCard.Root>
						))}
					</div>
				</div>

				<div className="h-px bg-border-primary" />

				<div className="flex flex-col gap-6">
					<SectionTitle label="suggested_fix" />
					<DiffBlock.Root>
						<DiffBlock.Header fileName="your_code.ts → improved_code.ts" />
						<DiffBlock.Body lines={diffLines} />
					</DiffBlock.Root>
				</div>
			</main>
		</div>
	);
}
