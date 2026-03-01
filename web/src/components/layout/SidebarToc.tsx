"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/lib/types";

interface SidebarTocProps {
  sections: SectionHeading[];
  onNavigate?: () => void;
}

export default function SidebarToc({ sections, onNavigate }: SidebarTocProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onNavigate?.();
  };

  return (
    <div className="space-y-0.5 border-l-2 border-gray-200 dark:border-gray-700 pl-2">
      {sections.map((s) => (
        <button
          key={s.id}
          onClick={() => handleClick(s.id)}
          className={`block w-full text-left px-2 py-1 text-sm rounded transition-colors truncate ${
            activeId === s.id
              ? "text-brand-700 dark:text-brand-300 bg-brand-50/60 dark:bg-brand-950/30 font-medium"
              : "text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
          title={s.title}
        >
          {s.title}
        </button>
      ))}
    </div>
  );
}
