function Root({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex flex-col gap-3 border border-border-primary p-5">
			{children}
		</div>
	);
}

function Title({ children }: { children: React.ReactNode }) {
	return (
		<span className="text-code font-medium text-text-primary">{children}</span>
	);
}

function Description({ children }: { children: React.ReactNode }) {
	return (
		<p className="text-xs font-body text-text-secondary leading-normal">
			{children}
		</p>
	);
}

export const AnalysisCard = { Root, Title, Description };
