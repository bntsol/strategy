import { ReactNode } from "react";
import { Info, AlertTriangle, Lightbulb } from "lucide-react";

interface BlockquoteProps {
  children?: ReactNode;
}

type Variant = "info" | "warning" | "tip" | "default";

const VARIANT_MAP: { keywords: string[]; variant: Variant }[] = [
  { keywords: ["참고", "처음"], variant: "info" },
  { keywords: ["중요", "주의"], variant: "warning" },
  { keywords: ["권장", "핵심", "원리"], variant: "tip" },
];

const STYLES: Record<
  Variant,
  { border: string; bg: string; icon: ReactNode | null }
> = {
  info: {
    border: "border-l-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    icon: <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />,
  },
  warning: {
    border: "border-l-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    icon: (
      <AlertTriangle
        size={18}
        className="text-amber-500 shrink-0 mt-0.5"
      />
    ),
  },
  tip: {
    border: "border-l-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    icon: (
      <Lightbulb size={18} className="text-emerald-500 shrink-0 mt-0.5" />
    ),
  },
  default: {
    border: "border-l-gray-300 dark:border-l-gray-600",
    bg: "bg-gray-50 dark:bg-gray-800/50",
    icon: null,
  },
};

function detectVariant(children: ReactNode): Variant {
  const text = extractFirstText(children);
  for (const { keywords, variant } of VARIANT_MAP) {
    if (keywords.some((kw) => text.includes(kw))) return variant;
  }
  return "default";
}

function extractFirstText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(extractFirstText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const el = node as { props: { children?: ReactNode } };
    return extractFirstText(el.props.children);
  }
  return "";
}

export default function Blockquote({ children }: BlockquoteProps) {
  const variant = detectVariant(children);
  const style = STYLES[variant];

  return (
    <blockquote
      className={`my-6 border-l-4 ${style.border} ${style.bg} rounded-r-lg px-4 py-3`}
    >
      <div className="flex gap-3">
        {style.icon}
        <div className="text-[0.9rem] leading-[1.7] text-gray-700 dark:text-gray-300 [&>p]:my-1 [word-break:keep-all]">
          {children}
        </div>
      </div>
    </blockquote>
  );
}
