"use client";

import { useState } from "react";
import { Button } from "./button";
import { CodeInput } from "./code-input";
import { Toggle } from "./toggle";

export function RoastForm() {
	const [code, setCode] = useState("");

	return (
		<>
			<div className="w-full max-w-195">
				<CodeInput onChange={setCode} />
			</div>

			<div className="flex items-center justify-between w-full max-w-195">
				<div className="flex items-center gap-4">
					<Toggle label="roast mode" defaultChecked />
					<span className="text-xs font-body text-text-tertiary">
						{"// maximum sarcasm enabled"}
					</span>
				</div>
				<Button
					variant="primary"
					label="roast_my_code"
					disabled={code.trim().length === 0}
				/>
			</div>
		</>
	);
}
