"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, HelpCircle } from "lucide-react";
import { PartGroup, SectionHeading } from "@/lib/types";
import SidebarPartGroup from "./SidebarPartGroup";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  groups: PartGroup[];
  currentStep: number | null;
  sections?: SectionHeading[];
}

export default function MobileNav({
  isOpen,
  onClose,
  groups,
  currentStep,
  sections,
}: MobileNavProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <nav className="absolute left-0 top-0 bottom-0 w-[300px] bg-white dark:bg-gray-950 shadow-xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">
              Claude AI 학습과정
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              경영전략 연구자를 위한
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="메뉴 닫기"
          >
            <X size={20} />
          </button>
        </div>

        {/* Links */}
        <div
          className="flex-1 overflow-y-auto px-2 pb-4 space-y-1"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) onClose();
          }}
        >
          {groups.map((g) => (
            <SidebarPartGroup
              key={g.part}
              group={g}
              currentStep={currentStep}
              sections={sections}
              onNavigate={onClose}
            />
          ))}

          <div className="px-3 pt-3 border-t border-gray-200 dark:border-gray-700 mt-2">
            <Link
              href="/faq"
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 rounded-md transition-colors"
            >
              <HelpCircle size={16} />
              자주 겪는 문제
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
