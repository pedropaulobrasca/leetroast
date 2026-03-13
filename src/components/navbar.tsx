import Link from "next/link";

function Root({ children }: { children: React.ReactNode }) {
	return (
		<nav className="flex items-center h-14 px-6 bg-bg-page border-b border-border-primary">
			{children}
		</nav>
	);
}

function Logo() {
	return (
		<Link href="/" className="flex items-center gap-2">
			<span className="text-xl font-bold text-accent-green">{">"}</span>
			<span className="text-lg font-medium text-text-primary">leetroast</span>
		</Link>
	);
}

function Spacer() {
	return <div className="flex-1" />;
}

function NavLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			className="text-code text-text-secondary hover:text-text-primary transition-colors"
		>
			{children}
		</Link>
	);
}

export const NavBar = { Root, Logo, Spacer, Link: NavLink };
