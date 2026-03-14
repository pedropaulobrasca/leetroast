import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import { asc, avg, count, eq } from "drizzle-orm";
import { z } from "zod/v4";
import { type languageEnum, submissions } from "@/db/schema";
import { publicProcedure, router } from "../init";

const VALID_LANGUAGES = new Set([
	"javascript",
	"typescript",
	"python",
	"sql",
	"java",
	"html",
	"css",
	"go",
	"rust",
]);

type Analysis = {
	score: number;
	roastQuote: string;
	issues: {
		severity: "critical" | "warning" | "good";
		title: string;
		description: string;
	}[];
	suggestedFix: { type: "context" | "added" | "removed"; code: string }[];
};

function getVerdict(score: number) {
	if (score <= 2) return "needs_serious_help" as const;
	if (score <= 4) return "bad" as const;
	if (score <= 6) return "mediocre" as const;
	if (score <= 8) return "decent" as const;
	return "good" as const;
}

function normalizeLanguage(
	lang: string,
): (typeof languageEnum.enumValues)[number] {
	const lower = lang.toLowerCase();
	if (VALID_LANGUAGES.has(lower))
		return lower as (typeof languageEnum.enumValues)[number];
	return "other";
}

export const submissionRouter = router({
	getStats: publicProcedure.query(async ({ ctx }) => {
		const statsRows = await ctx.db
			.select({
				total: count(),
				avg: avg(submissions.score),
			})
			.from(submissions);

		return {
			totalSubmissions: statsRows[0]?.total ?? 0,
			avgScore: Number(statsRows[0]?.avg ?? 0),
		};
	}),

	submit: publicProcedure
		.input(
			z.object({
				code: z.string().min(1).max(10000),
				language: z.string(),
				roastMode: z.boolean(),
			}),
		)
		.mutation(async ({ input, ctx }) => {
			const lineCount = input.code.split("\n").length;
			const language = normalizeLanguage(input.language);

			const ollama = createOpenAI({
				baseURL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434/v1",
				apiKey: "ollama",
			});

			const { text } = await generateText({
				model: ollama(process.env.OLLAMA_MODEL ?? "gemma3:4b"),
				prompt: `You are a code reviewer for "leetroast", a platform that roasts people's code.
Analyze the following ${language} code.

${input.roastMode ? "ROAST MODE IS ON: Be extra savage and funny in the roast quote. Really go in on them." : "Be witty but not too mean in the roast quote."}

You MUST respond with ONLY a valid JSON object, no markdown, no explanation. Use this exact format:
{
  "score": <number 0-10>,
  "roastQuote": "<funny roast quote in lowercase>",
  "issues": [
    {"severity": "critical"|"warning"|"good", "title": "<short title>", "description": "<brief explanation>"}
  ],
  "suggestedFix": [
    {"type": "context"|"added"|"removed", "code": "<line of code>"}
  ]
}

Rules:
- score: number from 0 to 10 with one decimal
- issues: 3-6 items mixing problems and good practices
- suggestedFix: a diff with context (unchanged), removed (original), added (improved) lines
- All text in lowercase

Code to analyze:
\`\`\`${language}
${input.code}
\`\`\`

Respond with ONLY the JSON object:`,
			});

			const jsonMatch = text.match(/\{[\s\S]*\}/);
			if (!jsonMatch) throw new Error("Failed to parse AI response");
			const analysis: Analysis = JSON.parse(jsonMatch[0]);

			const score = Math.round(analysis.score * 10) / 10;
			const verdict = getVerdict(score);

			const [row] = await ctx.db
				.insert(submissions)
				.values({
					code: input.code,
					language,
					lineCount,
					score,
					verdict,
					roastQuote: analysis.roastQuote,
					roastMode: input.roastMode,
					issues: analysis.issues,
					suggestedFix: analysis.suggestedFix,
				})
				.returning({ id: submissions.id });

			return { id: row.id };
		}),

	getById: publicProcedure
		.input(z.object({ id: z.string().uuid() }))
		.query(async ({ input, ctx }) => {
			const rows = await ctx.db
				.select()
				.from(submissions)
				.where(eq(submissions.id, input.id))
				.limit(1);
			return rows[0] ?? null;
		}),

	leaderboard: publicProcedure
		.input(
			z.object({
				limit: z.number().min(1).max(50).default(10),
			}),
		)
		.query(async ({ input, ctx }) => {
			const [entries, [{ total }]] = await Promise.all([
				ctx.db
					.select()
					.from(submissions)
					.orderBy(asc(submissions.score))
					.limit(input.limit),
				ctx.db.select({ total: count() }).from(submissions),
			]);

			return {
				entries: entries.map((entry, index) => ({
					...entry,
					rank: index + 1,
				})),
				totalCount: total,
			};
		}),
});
