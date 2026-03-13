interface SectionTitleProps {
	label: string;
}

export function SectionTitle({ label }: SectionTitleProps) {
	return (
		<div className="flex items-center gap-2">
			<span className="text-accent-green text-sm font-bold">{"//"}</span>
			<span className="text-text-primary text-sm font-bold">{label}</span>
		</div>
	);
}
