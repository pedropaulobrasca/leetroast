"use client";

import { useState } from "react";
import { Button } from "./button";

export function ShareButton() {
	const [copied, setCopied] = useState(false);

	async function handleShare() {
		await navigator.clipboard.writeText(window.location.href);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}

	return (
		<Button
			variant="secondary"
			label={copied ? "link_copied!" : "share_roast"}
			onClick={handleShare}
		/>
	);
}
