"use client";

import { Menu } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-4 h-14">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="메뉴 열기"
        >
          <Menu size={22} />
        </button>
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Claude AI 학습과정
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
