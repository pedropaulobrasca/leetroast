"use client";

import { type ClipboardEvent, useLayoutEffect, useRef, useState } from "react";
import type { BundledLanguage } from "shiki/bundle/web";
import { createHighlighter } from "shiki/bundle/web";
import { useLanguageDetection } from "@/hooks/use-language-detection";

const SHIKI_LANGS = [
	"javascript",
	"typescript",
	"python",
	"sql",
	"java",
	"html",
	"css",
	"c",
	"cpp",
	"bash",
] as const;

const SUPPORTED_LANGS = [
	"javascript",
	"typescript",
	"python",
	"sql",
	"java",
	"go",
	"rust",
	"html",
	"css",
	"c",
	"cpp",
	"bash",
] as const;

const SHIKI_LANG_SET = new Set<string>(SHIKI_LANGS);

type SupportedLang = (typeof SUPPORTED_LANGS)[number];

interface CodeInputProps {
	onChange?: (code: string) => void;
	onLanguageChange?: (lang: string) => void;
}

const highlighterPromise = createHighlighter({
	themes: ["vesper"],
	langs: [...SHIKI_LANGS],
});

export function CodeInput({ onChange, onLanguageChange }: CodeInputProps) {
	const [code, setCode] = useState("");
	const [language, setLanguage] = useState<SupportedLang | "auto">("auto");
	const [detectedLang, setDetectedLang] = useState<string>("javascript");
	const [highlightedHtml, setHighlightedHtml] = useState("");
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const highlightRef = useRef<HTMLDivElement>(null);
	const lineNumbersRef = useRef<HTMLDivElement>(null);
	const { detect, detectDebounced } = useLanguageDetection();
	const lines = code.split("\n");

	const rawLang = language === "auto" ? detectedLang : language;
	const activeLang = SHIKI_LANG_SET.has(rawLang) ? rawLang : "javascript";

	function handleLanguageDetected(lang: string) {
		setDetectedLang(lang);
		onLanguageChange?.(lang);
	}

	function handleChange(value: string) {
		setCode(value);
		onChange?.(value);
		if (language === "auto") {
			detectDebounced(value, handleLanguageDetected);
		}
	}

	function handlePaste(e: ClipboardEvent<HTMLTextAreaElement>) {
		const pasted = e.clipboardData.getData("text");
		if (language === "auto" && pasted.trim()) {
			const lang = detect(pasted);
			if (lang) handleLanguageDetected(lang);
		}
	}

	function handleLanguageSelect(lang: SupportedLang | "auto") {
		setLanguage(lang);
		if (lang !== "auto") {
			setDetectedLang(lang);
			onLanguageChange?.(lang);
		} else if (code.trim()) {
			const detected = detect(code);
			if (detected) handleLanguageDetected(detected);
		}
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
			const html = highlighter.codeToHtml(code || " ", {
				lang: activeLang as BundledLanguage,
				theme: "vesper",
			});
			setHighlightedHtml(html);
		});
	}, [code, activeLang]);

	return (
		<div className="border border-border-primary bg-bg-input overflow-hidden">
			<div className="flex items-center gap-2 h-10 px-4 border-b border-border-primary">
				<div className="w-3 h-3 rounded-full bg-accent-red" />
				<div className="w-3 h-3 rounded-full bg-accent-amber" />
				<div className="w-3 h-3 rounded-full bg-accent-green" />
				<div className="flex-1" />
				<select
					value={language}
					onChange={(e) =>
						handleLanguageSelect(e.target.value as SupportedLang | "auto")
					}
					className="bg-transparent text-xs text-text-tertiary font-mono outline-none cursor-pointer appearance-none hover:text-text-secondary transition-colors"
				>
					<option value="auto">
						auto{language === "auto" && code.trim() ? ` (${detectedLang})` : ""}
					</option>
					{SUPPORTED_LANGS.map((lang) => (
						<option key={lang} value={lang}>
							{lang}
						</option>
					))}
				</select>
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
						onPaste={handlePaste}
						onScroll={handleScroll}
						spellCheck={false}
						placeholder="paste your code here..."
						className="absolute inset-0 w-full h-full bg-transparent text-transparent caret-text-primary text-code p-4 resize-none outline-none font-mono leading-[1.7] selection:bg-white/15 placeholder:text-text-muted"
					/>
				</div>
			</div>
		</div>
	);
}
