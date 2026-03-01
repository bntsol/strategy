"use client";

import Link from "next/link";
import { Check, Lock, Circle } from "lucide-react";
import { PartGroup } from "@/lib/types";
import { useProgressContext } from "@/providers/ProgressProvider";

interface CurriculumOverviewProps {
  groups: PartGroup[];
}

const PART_STYLES: Record<
  number,
  { accent: string; badge: string; bg: string; hoverBg: string; border: string }
> = {
  1: {
    accent: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300",
    bg: "bg-gradient-to-br from-blue-50/80 to-white dark:from-blue-950/20 dark:to-gray-900/60",
    hoverBg: "hover:bg-blue-50/60 dark:hover:bg-blue-950/20",
    border: "border-blue-200/70 dark:border-blue-800/40",
  },
  2: {
    accent: "text-violet-600 dark:text-violet-400",
    badge: "bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300",
    bg: "bg-gradient-to-br from-violet-50/80 to-white dark:from-violet-950/20 dark:to-gray-900/60",
    hoverBg: "hover:bg-violet-50/60 dark:hover:bg-violet-950/20",
    border: "border-violet-200/70 dark:border-violet-800/40",
  },
  3: {
    accent: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300",
    bg: "bg-gradient-to-br from-emerald-50/80 to-white dark:from-emerald-950/20 dark:to-gray-900/60",
    hoverBg: "hover:bg-emerald-50/60 dark:hover:bg-emerald-950/20",
    border: "border-emerald-200/70 dark:border-emerald-800/40",
  },
  4: {
    accent: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300",
    bg: "bg-gradient-to-br from-amber-50/80 to-white dark:from-amber-950/20 dark:to-gray-900/60",
    hoverBg: "hover:bg-amber-50/60 dark:hover:bg-amber-950/20",
    border: "border-amber-200/70 dark:border-amber-800/40",
  },
};

export default function CurriculumOverview({ groups }: CurriculumOverviewProps) {
  const { isCompleted, isLoaded } = useProgressContext();

  return (
    <section className="px-4 py-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.map((group) => {
          const s = PART_STYLES[group.part];
          return (
            <div
              key={group.part}
              className={`rounded-xl border ${s.border} ${s.bg} p-5`}
            >
              {/* Part header */}
              <div className="flex items-baseline gap-2.5 mb-3">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${s.badge}`}>
                  Part {group.part}
                </span>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {group.partTitle}
                </span>
              </div>

              {/* Step list */}
              <ul className="space-y-1">
                {group.steps.map((step) => {
                  const completed = isLoaded && isCompleted(step.step);
                  const icon = !step.available ? (
                    <Lock size={14} className="text-gray-300 dark:text-gray-600" />
                  ) : completed ? (
                    <Check size={14} className="text-emerald-500" />
                  ) : (
                    <Circle size={14} className="text-gray-300 dark:text-gray-600" />
                  );

                  const label = (
                    <>
                      <span className={`font-medium ${s.accent} mr-1`}>
                        {step.step}.
                      </span>
                      <span className={
                        !step.available
                          ? "text-gray-400 dark:text-gray-600"
                          : "text-gray-700 dark:text-gray-300"
                      }>
                        {step.title}
                      </span>
                      {!step.available && (
                        <span className="text-xs text-gray-400 dark:text-gray-600 ml-1">
                          (준비 중)
                        </span>
                      )}
                    </>
                  );

                  if (!step.available) {
                    return (
                      <li
                        key={step.step}
                        className="flex items-center gap-2.5 text-[0.9rem] py-1.5 px-2 rounded-lg"
                      >
                        {icon}
                        <span className="leading-snug">{label}</span>
                      </li>
                    );
                  }

                  return (
                    <li key={step.step}>
                      <Link
                        href={`/step/${step.step}`}
                        className={`flex items-center gap-2.5 text-[0.9rem] py-1.5 px-2 rounded-lg ${s.hoverBg} transition-colors`}
                      >
                        {icon}
                        <span className="leading-snug">{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
