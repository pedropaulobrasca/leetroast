import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "LeetRoast Score";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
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
						color: "#F59E0B",
						lineHeight: 1,
					}}
				>
					3.5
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
						backgroundColor: "#EF4444",
					}}
				/>
				<span
					style={{
						fontSize: 20,
						color: "#EF4444",
					}}
				>
					needs_serious_help
				</span>
			</div>

			<span
				style={{
					fontSize: 16,
					color: "#4B5563",
				}}
			>
				lang: javascript · 7 lines
			</span>

			<span
				style={{
					fontSize: 22,
					color: "#FAFAFA",
					textAlign: "center",
					lineHeight: 1.5,
				}}
			>
				{'"this code was written during a power outage..."'}
			</span>
		</div>,
		{ ...size },
	);
}
