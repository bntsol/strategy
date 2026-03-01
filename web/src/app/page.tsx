import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";
import { getAllStepsGroupedByPart } from "@/lib/content";
import AppShell from "@/components/layout/AppShell";
import Hero from "@/components/home/Hero";
import CurriculumOverview from "@/components/home/CurriculumOverview";

export default function Home() {
  const groups = getAllStepsGroupedByPart();

  return (
    <AppShell groups={groups} currentStep={null}>
      <Hero />
      <CurriculumOverview groups={groups} />

      {/* FAQ link */}
      <div className="max-w-4xl mx-auto px-4 pt-2 pb-8">
        <Link
          href="/faq"
          className="flex items-center justify-between px-5 py-3.5 rounded-xl border border-amber-200/80 dark:border-amber-800/40 bg-amber-50/50 dark:bg-amber-950/20 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/40">
              <HelpCircle size={16} className="text-amber-600 dark:text-amber-400" />
            </span>
            <div>
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                자주 겪는 문제와 해결법
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500 ml-2 hidden sm:inline">
                바로 쓸 수 있는 해결 프롬프트 6가지
              </span>
            </div>
          </div>
          <ArrowRight
            size={16}
            className="text-gray-300 dark:text-gray-600 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors shrink-0"
          />
        </Link>
      </div>
    </AppShell>
  );
}
