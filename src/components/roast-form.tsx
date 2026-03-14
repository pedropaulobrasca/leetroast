"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTRPC } from "@/trpc/client";
import { Button } from "./button";
import { CodeInput } from "./code-input";
import { Toggle } from "./toggle";

const LOADING_MESSAGES = [
	"parsing your sins...",
	"measuring disappointment levels...",
	"consulting the code gods...",
	"calculating shame index...",
	"reviewing your life choices...",
	"generating brutal honesty...",
];

function useRotatingMessage(messages: string[], intervalMs = 3000) {
	const [index, setIndex] = useState(0);
	const [active, setActive] = useState(false);
	const [intervalId, setIntervalId] =
		useState<ReturnType<typeof setInterval>>();

	function start() {
		setIndex(0);
		setActive(true);
		const id = setInterval(() => {
			setIndex((prev) => (prev + 1) % messages.length);
		}, intervalMs);
		setIntervalId(id);
	}

	function stop() {
		setActive(false);
		if (intervalId) clearInterval(intervalId);
	}

	return { message: messages[index], active, start, stop };
}

export function RoastForm() {
	const router = useRouter();
	const [code, setCode] = useState("");
	const [language, setLanguage] = useState("javascript");
	const [roastMode, setRoastMode] = useState(true);
	const loading = useRotatingMessage(LOADING_MESSAGES);

	const trpc = useTRPC();
	const submit = useMutation(
		trpc.submission.submit.mutationOptions({
			onMutate() {
				loading.start();
			},
			onSuccess(data) {
				loading.stop();
				router.push(`/results/${data.id}`);
			},
			onError() {
				loading.stop();
			},
		}),
	);

	function handleSubmit() {
		submit.mutate({ code, language, roastMode });
	}

	return (
		<>
			<div className="w-full max-w-195 relative">
				<CodeInput onChange={setCode} onLanguageChange={setLanguage} />
				{submit.isPending && (
					<div className="absolute inset-0 bg-bg-page/80 flex items-center justify-center rounded-lg backdrop-blur-sm">
						<div className="flex flex-col items-center gap-3">
							<div className="size-6 border-2 border-accent-green border-t-transparent rounded-full animate-spin" />
							<span className="text-sm font-body text-accent-green animate-pulse">
								{loading.message}
							</span>
						</div>
					</div>
				)}
			</div>

			<div className="flex items-center justify-between w-full max-w-195">
				<div className="flex items-center gap-4">
					<Toggle
						label="roast mode"
						defaultChecked
						onCheckedChange={setRoastMode}
					/>
					<span className="text-xs font-body text-text-tertiary">
						{"// maximum sarcasm enabled"}
					</span>
				</div>
				<Button
					variant="primary"
					label={submit.isPending ? "roasting..." : "roast_my_code"}
					disabled={code.trim().length === 0 || submit.isPending}
					onClick={handleSubmit}
				/>
			</div>

			{submit.isError && (
				<p className="text-xs font-body text-red-400">
					{"// error: failed to roast. try again."}
				</p>
			)}
		</>
	);
}
