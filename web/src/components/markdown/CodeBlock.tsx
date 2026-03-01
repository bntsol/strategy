"use client";

import { ReactNode } from "react";
import { MessageSquareText } from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";

interface CodeBlockProps {
  className?: string;
  children?: ReactNode;
}

function extractText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const el = node as { props: { children?: ReactNode } };
    return extractText(el.props.children);
  }
  return "";
}

/**
 * Detect if content needs monospace font for proper alignment.
 * Covers: ASCII box drawing, flow diagrams with vertical arrows,
 * Unicode box drawing characters, and alignment-dependent layouts.
 */
function needsMonospace(text: string): boolean {
  const lines = text.split("\n");
  // ASCII box drawing: lines starting with +-- or | (with padding)
  if (lines.some((l) => /^\s*[+|][-+|=\s]{3,}/.test(l))) return true;
  // Unicode box drawing characters
  if (lines.some((l) => /[┌┐└┘├┤┬┴┼│─═║╔╗╚╝╠╣╦╩╬]/.test(l))) return true;
  // Vertical flow arrows: 2+ lines that are just whitespace + | or v or ^
  const arrowLines = lines.filter((l) => /^\s*[|v^↓↑→←]\s*$/.test(l));
  if (arrowLines.length >= 2) return true;
  // Arrow notation like -->  or ->
  if (lines.some((l) => /->/.test(l)) && lines.length > 3) return true;
  return false;
}

/** Check if text contains Korean characters (prompt-like content) */
function hasKoreanText(text: string): boolean {
  return /[가-힣]/.test(text);
}

export default function CodeBlock({ className, children }: CodeBlockProps) {
  const text = extractText(children).replace(/\n$/, "");
  const hasLang = className?.startsWith("language-");
  const mono = needsMonospace(text);
  const isKorean = hasKoreanText(text);

  // === Language-tagged code (programming code with syntax highlighting) ===
  if (hasLang) {
    const lang = className?.replace("language-", "") || "";
    return (
      <div className="not-prose my-6 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          {lang && (
            <span className="text-xs text-gray-500 dark:text-gray-400 font-mono uppercase">
              {lang}
            </span>
          )}
          <CopyButton text={text} />
        </div>
        <pre className="overflow-x-auto p-4 bg-gray-50 dark:bg-gray-900 text-sm leading-relaxed m-0">
          <code className={className}>{children}</code>
        </pre>
      </div>
    );
  }

  // === ASCII diagram (monospace, no Korean — pure technical diagram) ===
  if (mono && !isKorean) {
    return (
      <div className="not-prose my-6 rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
        <div className="flex justify-end px-3 py-1.5 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <CopyButton text={text} />
        </div>
        <pre className="overflow-x-auto p-5 bg-gray-50 dark:bg-gray-900 text-sm leading-relaxed m-0 font-mono whitespace-pre">
          {text}
        </pre>
      </div>
    );
  }

  // === Process flow / diagram with Korean text (prompt flow) ===
  if (mono && isKorean) {
    return (
      <div className="not-prose my-6 rounded-lg border border-brand-200 dark:border-brand-800/60 overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 bg-brand-50/80 dark:bg-brand-950/30 border-b border-brand-100 dark:border-brand-900/40">
          <span className="flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400">
            <MessageSquareText size={14} />
            프롬프트 흐름
          </span>
          <CopyButton text={text} variant="prompt" />
        </div>
        <pre className="overflow-x-auto p-5 bg-brand-50/30 dark:bg-brand-950/10 text-sm leading-relaxed m-0 font-mono whitespace-pre text-gray-800 dark:text-gray-200">
          {text}
        </pre>
      </div>
    );
  }

  // === Prompt / example text (Korean-friendly sans-serif, with label) ===
  return (
    <div className="not-prose my-6 rounded-lg border-l-4 border-brand-500 dark:border-brand-400 bg-brand-50/40 dark:bg-brand-950/20 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-brand-100 dark:border-brand-900/50">
        <span className="flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400">
          <MessageSquareText size={14} />
          프롬프트
        </span>
        <CopyButton text={text} variant="prompt" />
      </div>
      <pre className="p-5 text-[0.9rem] leading-[1.9] m-0 font-sans whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200">
        {text}
      </pre>
    </div>
  );
}
