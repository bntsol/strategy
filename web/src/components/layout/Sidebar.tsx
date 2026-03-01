"use client";

import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { PartGroup, SectionHeading } from "@/lib/types";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SidebarPartGroup from "./SidebarPartGroup";

interface SidebarProps {
  groups: PartGroup[];
  currentStep: number | null;
  sections?: SectionHeading[];
}

export default function Sidebar({ groups, currentStep, sections }: SidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col w-[280px] h-screen fixed left-0 top-0 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <Link href="/" className="block">
          <h1 className="text-sm font-bold text-gray-900 dark:text-gray-100">
            Claude AI 학습과정
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            경영전략 연구자를 위한
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto sidebar-scroll px-2 pb-4 space-y-1">
        {groups.map((g) => (
          <SidebarPartGroup
            key={g.part}
            group={g}
            currentStep={currentStep}
            sections={sections}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800 space-y-2">
        <Link
          href="/faq"
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
        >
          <HelpCircle size={16} />
          자주 겪는 문제
        </Link>
        <ThemeToggle />
      </div>
    </aside>
  );
}
