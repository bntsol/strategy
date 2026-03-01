"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StepFrontmatter } from "@/lib/types";

interface BottomNavProps {
  prev: StepFrontmatter | null;
  next: StepFrontmatter | null;
}

export default function BottomNav({ prev, next }: BottomNavProps) {
  return (
    <div className="mt-16 border-t border-gray-200 dark:border-gray-700 pt-8 pb-12">
      <div className="flex justify-between items-center gap-4">
        {prev ? (
          <Link
            href={`/step/${prev.step}`}
            className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
          >
            <ChevronLeft size={18} />
            <div className="text-left">
              <div className="text-sm text-gray-400 dark:text-gray-500">
                이전
              </div>
              <div>Step {prev.step}: {prev.title}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/step/${next.step}`}
            className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-right"
          >
            <div>
              <div className="text-sm text-gray-400 dark:text-gray-500">
                다음
              </div>
              <div>Step {next.step}: {next.title}</div>
            </div>
            <ChevronRight size={18} />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
