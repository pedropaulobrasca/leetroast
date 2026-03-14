"use server";

import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { redirect } from "next/navigation";
import { db } from "@/db/index";
import { type languageEnum, submissions } from "@/db/schema";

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
	issues: { severity: "critical" | "warning" | "good"; title: string; description: string }[];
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

export async function submitCode(input: {
	code: string;
	language: string;
	roastMode: boolean;
}) {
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

	const [row] = await db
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

	redirect(`/results/${row.id}`);
}
