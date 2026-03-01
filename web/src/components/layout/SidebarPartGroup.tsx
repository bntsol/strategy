"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { PartGroup, SectionHeading } from "@/lib/types";
import { PART_LABELS } from "@/lib/constants";
import SidebarStepItem from "./SidebarStepItem";

interface SidebarPartGroupProps {
  group: PartGroup;
  currentStep: number | null;
  sections?: SectionHeading[];
  onNavigate?: () => void;
}

export default function SidebarPartGroup({
  group,
  currentStep,
  sections,
  onNavigate,
}: SidebarPartGroupProps) {
  const containsCurrent = group.steps.some((s) => s.step === currentStep);
  const [isOpen, setIsOpen] = useState(containsCurrent);

  useEffect(() => {
    if (containsCurrent) setIsOpen(true);
  }, [containsCurrent]);

  return (
    <div>
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
      >
        <span>
          Part {group.part}: {PART_LABELS[group.part]}
        </span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-0" : "-rotate-90"
          }`}
        />
      </button>
      {isOpen && (
        <div className="space-y-0.5 pb-2">
          {group.steps.map((s) => (
            <SidebarStepItem
              key={s.step}
              step={s.step}
              title={s.title}
              available={s.available}
              isCurrent={s.step === currentStep}
              sections={s.step === currentStep ? sections : undefined}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
