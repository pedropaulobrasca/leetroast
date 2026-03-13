"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createHighlighter } from "shiki/bundle/web";

interface CodeInputProps {
	placeholder?: string;
	onChange?: (code: string) => void;
}

const highlighterPromise = createHighlighter({
	themes: ["vesper"],
	langs: ["javascript", "typescript", "python", "sql", "java", "html", "css"],
});

export function CodeInput({ placeholder = "", onChange }: CodeInputProps) {
	const [code, setCode] = useState(placeholder);
	const [highlightedHtml, setHighlightedHtml] = useState("");
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const highlightRef = useRef<HTMLDivElement>(null);
	const lineNumbersRef = useRef<HTMLDivElement>(null);
	const lines = code.split("\n");

	function handleChange(value: string) {
		setCode(value);
		onChange?.(value);
	}

	function handleScroll() {
		const textarea = textareaRef.current;
		if (!textarea) return;
		if (highlightRef.current) {
			highlightRef.current.scrollTop = textarea.scrollTop;
			highlightRef.current.scrollLeft = textarea.scrollLeft;
		}
		if (lineNumbersRef.current) {
			lineNumbersRef.current.scrollTop = textarea.scrollTop;
		}
	}

	useLayoutEffect(() => {
		highlighterPromise.then((highlighter) => {
			const html = highlighter.codeToHtml(code, {
				lang: "javascript",
				theme: "vesper",
			});
			setHighlightedHtml(html);
		});
	}, [code]);

	return (
		<div className="border border-border-primary bg-bg-input overflow-hidden">
			<div className="flex items-center gap-2 h-10 px-4 border-b border-border-primary">
				<div className="w-3 h-3 rounded-full bg-accent-red" />
				<div className="w-3 h-3 rounded-full bg-accent-amber" />
				<div className="w-3 h-3 rounded-full bg-accent-green" />
			</div>
			<div className="flex h-80">
				<div
					ref={lineNumbersRef}
					className="flex flex-col py-4 px-3 bg-bg-surface border-r border-border-primary w-12 items-end select-none overflow-hidden shrink-0"
				>
					{lines.map((_, i) => (
						<span
							key={i}
							className="text-code text-text-tertiary leading-[1.7]"
						>
							{i + 1}
						</span>
					))}
				</div>
				<div className="relative flex-1">
					<div
						ref={highlightRef}
						className="absolute inset-0 overflow-auto text-code [&_pre]:p-4 [&_pre]:bg-transparent! [&_code]:font-mono [&_pre]:m-0 [&_.line]:leading-[1.7]"
						dangerouslySetInnerHTML={{ __html: highlightedHtml }}
						aria-hidden
					/>
					<textarea
						ref={textareaRef}
						value={code}
						onChange={(e) => handleChange(e.target.value)}
						onScroll={handleScroll}
						spellCheck={false}
						className="absolute inset-0 w-full h-full bg-transparent text-transparent caret-text-primary text-code p-4 resize-none outline-none font-mono leading-[1.7] selection:bg-white/15"
					/>
				</div>
			</div>
		</div>
	);
}
