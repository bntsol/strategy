"use client";

import Link from "next/link";
import { Check, Circle, Lock } from "lucide-react";
import { SectionHeading } from "@/lib/types";
import { useProgressContext } from "@/providers/ProgressProvider";
import SidebarToc from "./SidebarToc";

interface SidebarStepItemProps {
  step: number;
  title: string;
  available: boolean;
  isCurrent: boolean;
  sections?: SectionHeading[];
  onNavigate?: () => void;
}

export default function SidebarStepItem({
  step,
  title,
  available,
  isCurrent,
  sections,
  onNavigate,
}: SidebarStepItemProps) {
  const { isCompleted, isLoaded } = useProgressContext();
  const completed = isLoaded && isCompleted(step);

  if (!available) {
    return (
      <div className="flex items-start gap-2.5 px-3 py-2 text-sm text-gray-400 dark:text-gray-600 cursor-default">
        <Lock size={16} className="shrink-0 mt-0.5" />
        <span className="truncate">
          Step {step}: {title}
          <span className="text-sm ml-1">(준비 중)</span>
        </span>
      </div>
    );
  }

  return (
    <div>
      <Link
        href={`/step/${step}`}
        className={`flex items-start gap-2.5 px-3 py-2 text-sm rounded-md transition-colors ${
          isCurrent
            ? "bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 font-medium"
            : completed
            ? "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <span className="shrink-0 mt-0.5">
          {completed ? (
            <Check size={16} className="text-emerald-500" />
          ) : isCurrent ? (
            <Circle
              size={16}
              className="fill-brand-600 dark:fill-brand-400 text-brand-600 dark:text-brand-400"
            />
          ) : (
            <Circle size={16} className="text-gray-400 dark:text-gray-600" />
          )}
        </span>
        <span className="break-words">
          Step {step}: {title}
        </span>
      </Link>

      {/* Section TOC — shown inline below current step */}
      {isCurrent && sections && sections.length > 0 && (
        <div className="ml-7 mt-1 mb-2">
          <SidebarToc sections={sections} onNavigate={onNavigate} />
        </div>
      )}
    </div>
  );
}
