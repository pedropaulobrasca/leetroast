import { eq } from "drizzle-orm";
import { ImageResponse } from "next/og";
import { db } from "@/db/index";
import { submissions } from "@/db/schema";

export const alt = "LeetRoast Score";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const VERDICT_COLORS: Record<string, string> = {
	needs_serious_help: "#EF4444",
	bad: "#EF4444",
	mediocre: "#F59E0B",
	decent: "#10B981",
	good: "#10B981",
};

function getScoreColor(score: number) {
	if (score <= 4) return "#F59E0B";
	if (score <= 6) return "#F59E0B";
	return "#10B981";
}

export default async function OGImage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const rows = await db
		.select()
		.from(submissions)
		.where(eq(submissions.id, id))
		.limit(1);

	const submission = rows[0];

	if (!submission) {
		return new ImageResponse(
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					width: "100%",
					height: "100%",
					backgroundColor: "#0A0A0A",
					fontFamily: "monospace",
					color: "#FAFAFA",
					fontSize: 32,
				}}
			>
				leetroast — not found
			</div>,
			{ ...size },
		);
	}

	const verdictColor = VERDICT_COLORS[submission.verdict] ?? "#F59E0B";
	const scoreColor = getScoreColor(submission.score);

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				width: "100%",
				height: "100%",
				backgroundColor: "#0A0A0A",
				padding: 64,
				gap: 28,
				fontFamily: "monospace",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 8,
				}}
			>
				<span
					style={{
						fontSize: 24,
						fontWeight: 700,
						color: "#10B981",
					}}
				>
					{">"}
				</span>
				<span
					style={{
						fontSize: 20,
						fontWeight: 500,
						color: "#FAFAFA",
					}}
				>
					leetroast
				</span>
			</div>

			<div
				style={{
					display: "flex",
					alignItems: "flex-end",
					gap: 4,
				}}
			>
				<span
					style={{
						fontSize: 160,
						fontWeight: 900,
						color: scoreColor,
						lineHeight: 1,
					}}
				>
					{submission.score.toFixed(1)}
				</span>
				<span
					style={{
						fontSize: 56,
						fontWeight: 400,
						color: "#4B5563",
						lineHeight: 1,
					}}
				>
					/10
				</span>
			</div>

			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 8,
				}}
			>
				<div
					style={{
						width: 12,
						height: 12,
						borderRadius: "50%",
						backgroundColor: verdictColor,
					}}
				/>
				<span
					style={{
						fontSize: 20,
						color: verdictColor,
					}}
				>
					{submission.verdict}
				</span>
			</div>

			<span
				style={{
					fontSize: 16,
					color: "#4B5563",
				}}
			>
				lang: {submission.language} · {submission.lineCount} lines
			</span>

			<span
				style={{
					fontSize: 22,
					color: "#FAFAFA",
					textAlign: "center",
					lineHeight: 1.5,
					maxWidth: 800,
				}}
			>
				{`"${submission.roastQuote}"`}
			</span>
		</div>,
		{ ...size },
	);
}
