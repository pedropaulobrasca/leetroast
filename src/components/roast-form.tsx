"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { trpc } from "@/trpc/client";
import { Button } from "./button";
import { CodeInput } from "./code-input";
import { Toggle } from "./toggle";

export function RoastForm() {
	const router = useRouter();
	const [code, setCode] = useState("");
	const [language, setLanguage] = useState("javascript");
	const [roastMode, setRoastMode] = useState(true);

	const submit = trpc.submission.submit.useMutation({
		onSuccess(data) {
			router.push(`/results/${data.id}`);
		},
	});

	function handleSubmit() {
		submit.mutate({ code, language, roastMode });
	}

	return (
		<>
			<div className="w-full max-w-195">
				<CodeInput onChange={setCode} onLanguageChange={setLanguage} />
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
		</>
	);
}
