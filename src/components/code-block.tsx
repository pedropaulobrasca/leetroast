import type { BundledLanguage } from "shiki";
import { codeToHtml } from "shiki";

function Root({ children }: { children: React.ReactNode }) {
	return <div className="bg-bg-input overflow-hidden">{children}</div>;
}

function Header({ fileName }: { fileName?: string }) {
	return (
		<div className="flex items-center gap-2 h-10 px-4 border-b border-border-primary">
			<div className="w-3 h-3 rounded-full bg-accent-red" />
			<div className="w-3 h-3 rounded-full bg-accent-amber" />
			<div className="w-3 h-3 rounded-full bg-accent-green" />
			{fileName && (
				<>
					<div className="flex-1" />
					<span className="text-xs text-text-tertiary">{fileName}</span>
				</>
			)}
		</div>
	);
}

async function Code({ code, lang }: { code: string; lang: BundledLanguage }) {
	const html = await codeToHtml(code, {
		lang,
		theme: "vesper",
	});

	return (
		<div
			className="overflow-auto text-code [&_pre]:p-4 [&_pre]:bg-transparent! [&_code]:font-mono"
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}

export const CodeBlock = { Root, Header, Code };
