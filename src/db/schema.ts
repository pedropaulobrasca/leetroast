import {
	boolean,
	index,
	integer,
	jsonb,
	pgEnum,
	pgTable,
	real,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";

export const verdictEnum = pgEnum("verdict", [
	"needs_serious_help",
	"bad",
	"mediocre",
	"decent",
	"good",
]);

export const languageEnum = pgEnum("language", [
	"javascript",
	"typescript",
	"python",
	"sql",
	"java",
	"html",
	"css",
	"go",
	"rust",
	"other",
]);

export const submissions = pgTable(
	"submissions",
	{
		id: uuid().defaultRandom().primaryKey(),
		code: text().notNull(),
		language: languageEnum().notNull(),
		lineCount: integer("line_count").notNull(),
		score: real().notNull(),
		verdict: verdictEnum().notNull(),
		roastQuote: text("roast_quote").notNull(),
		roastMode: boolean("roast_mode").notNull().default(false),
		issues:
			jsonb().$type<
				{
					severity: "critical" | "warning" | "good";
					title: string;
					description: string;
				}[]
			>(),
		suggestedFix:
			jsonb("suggested_fix").$type<
				{
					type: "context" | "added" | "removed";
					code: string;
				}[]
			>(),
		createdAt: timestamp("created_at").notNull().defaultNow(),
	},
	(table) => [
		index("idx_submissions_score").on(table.score),
		index("idx_submissions_created_at").on(table.createdAt),
	],
);
