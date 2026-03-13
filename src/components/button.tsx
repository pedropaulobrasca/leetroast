import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "link";

interface ButtonBaseProps {
	variant?: ButtonVariant;
	label: string;
	href?: string;
}

type ButtonProps = ButtonBaseProps &
	Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

const variantStyles: Record<ButtonVariant, string> = {
	primary:
		"bg-accent-green text-bg-page font-medium text-code px-6 py-2.5 hover:bg-accent-green/90",
	secondary:
		"text-text-primary font-normal text-xs px-4 py-2 border border-border-primary hover:border-text-secondary",
	link: "text-text-secondary font-normal text-xs px-3 py-1.5 border border-border-primary hover:border-text-secondary",
};

const baseStyles =
	"font-mono cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

export function Button({
	variant = "primary",
	label,
	href,
	className = "",
	...props
}: ButtonProps) {
	const prefix = "$ ";
	const suffix = variant === "link" ? " >>" : "";
	const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

	if (href) {
		return (
			<Link href={href} className={classes}>
				{prefix}
				{label}
				{suffix}
			</Link>
		);
	}

	return (
		<button type="button" className={classes} {...props}>
			{prefix}
			{label}
			{suffix}
		</button>
	);
}
