import { Metadata } from "next";
import { getAllStepsGroupedByPart } from "@/lib/content";
import AppShell from "@/components/layout/AppShell";
import FaqList from "./FaqList";

export const metadata: Metadata = {
  title: "자주 겪는 문제와 해결법 | Claude AI 학습과정",
};

export default function FaqPage() {
  const groups = getAllStepsGroupedByPart();

  return (
    <AppShell groups={groups} currentStep={null}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="mb-10">
          <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 mb-3">
            실전 가이드
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
            자주 겪는 문제와 해결법
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
            AI를 연구에 활용하면서 자주 겪는 6가지 문제와 그 해결 프롬프트를
            정리했습니다. 해결법의 프롬프트를 복사하여 바로 사용하세요.
          </p>
        </div>

        <FaqList />
      </div>
    </AppShell>
  );
}
