export type BadgeVariant = "critical" | "warning" | "good";

interface BadgeProps {
	variant: BadgeVariant;
	label: string;
}

const variantStyles: Record<BadgeVariant, string> = {
	critical: "text-accent-red",
	warning: "text-accent-amber",
	good: "text-accent-green",
};

const dotStyles: Record<BadgeVariant, string> = {
	critical: "bg-accent-red",
	warning: "bg-accent-amber",
	good: "bg-accent-green",
};

export function Badge({ variant, label }: BadgeProps) {
	return (
		<div className="flex items-center gap-2">
			<div className={`w-2 h-2 rounded-full ${dotStyles[variant]}`} />
			<span className={`text-xs font-mono ${variantStyles[variant]}`}>
				{label}
			</span>
		</div>
	);
}
