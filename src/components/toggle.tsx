"use client";

import { Switch } from "@base-ui/react/switch";

interface ToggleProps {
	label: string;
	defaultChecked?: boolean;
	onCheckedChange?: (checked: boolean) => void;
}

export function Toggle({
	label,
	defaultChecked = false,
	onCheckedChange,
}: ToggleProps) {
	return (
		<label className="flex items-center gap-3 cursor-pointer">
			<Switch.Root
				defaultChecked={defaultChecked}
				onCheckedChange={onCheckedChange}
				className="w-10 h-5.5 rounded-full p-0.75 flex items-center transition-colors bg-border-primary data-[checked]:bg-accent-green data-[checked]:justify-end"
			>
				<Switch.Thumb className="w-4 h-4 rounded-full transition-colors bg-text-secondary data-[checked]:bg-bg-page" />
			</Switch.Root>
			<span className="text-xs font-mono text-text-secondary has-[[data-checked]]:text-accent-green">
				{label}
			</span>
		</label>
	);
}
