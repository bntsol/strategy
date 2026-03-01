"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";

interface CopyButtonProps {
  text: string;
  variant?: "default" | "prompt";
}

export default function CopyButton({ text, variant = "default" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  const base = "flex items-center gap-1.5 text-sm px-2.5 py-1 rounded transition-all duration-200";
  const styles = copied
    ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
    : variant === "prompt"
      ? "text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/40"
      : "text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700";

  return (
    <button
      onClick={handleCopy}
      className={`${base} ${styles}`}
      aria-label={copied ? "복사됨" : "복사"}
    >
      {copied ? (
        <>
          <Check size={14} className="animate-[scale-in_0.15s_ease-out]" />
          <span>복사됨!</span>
        </>
      ) : (
        <>
          <Copy size={14} />
          <span>복사</span>
        </>
      )}
    </button>
  );
}
