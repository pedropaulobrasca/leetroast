"use client";

import NumberFlow from "@number-flow/react";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";

export function HomeStats() {
	const trpc = useTRPC();
	const { data } = useQuery(trpc.submission.getStats.queryOptions());

	return (
		<div className="flex items-center gap-6 justify-center">
			<span className="text-xs font-body text-text-tertiary">
				<NumberFlow
					value={data?.totalSubmissions ?? 0}
					format={{ useGrouping: true }}
					className="font-mono tabular-nums"
				/>{" "}
				codes roasted
			</span>
			<span className="text-xs text-text-tertiary">·</span>
			<span className="text-xs font-body text-text-tertiary">
				avg score:{" "}
				<NumberFlow
					value={data?.avgScore ?? 0}
					format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
					className="font-mono tabular-nums"
				/>
				/10
			</span>
		</div>
	);
}
