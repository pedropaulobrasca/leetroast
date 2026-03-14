"use client";

import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import css from "highlight.js/lib/languages/css";
import go from "highlight.js/lib/languages/go";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import rust from "highlight.js/lib/languages/rust";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import { useCallback, useRef } from "react";

hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("sql", sql);
hljs.registerLanguage("java", java);
hljs.registerLanguage("go", go);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("c", c);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("html", xml);
hljs.registerLanguage("css", css);
hljs.registerLanguage("bash", bash);

const HLJS_TO_SHIKI: Record<string, string> = {
	javascript: "javascript",
	typescript: "typescript",
	python: "python",
	sql: "sql",
	java: "java",
	go: "go",
	rust: "rust",
	c: "c",
	cpp: "cpp",
	html: "html",
	xml: "html",
	css: "css",
	bash: "bash",
};

export function useLanguageDetection() {
	const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

	const detect = useCallback((code: string): string | null => {
		if (!code.trim()) return null;
		const result = hljs.highlightAuto(code);
		if (result.language && result.relevance > 5) {
			return HLJS_TO_SHIKI[result.language] ?? null;
		}
		return null;
	}, []);

	const detectDebounced = useCallback(
		(code: string, onDetect: (lang: string) => void) => {
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
			timeoutRef.current = setTimeout(() => {
				const lang = detect(code);
				if (lang) onDetect(lang);
			}, 500);
		},
		[detect],
	);

	return { detect, detectDebounced };
}
