"use client";

import Link from "next/link";
import { useProgressContext } from "@/providers/ProgressProvider";

export default function Hero() {
  const { lastVisited, isLoaded, overallProgress } = useProgressContext();
  const hasProgress = isLoaded && overallProgress.completed > 0;
  const continueStep = lastVisited ?? 1;

  return (
    <section className="pt-10 sm:pt-14 pb-2 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 leading-snug tracking-tight">
          경영전략 연구자를 위한{" "}
          <span className="text-brand-600 dark:text-brand-400">
            Claude AI 활용
          </span>{" "}
          학습과정
        </h1>
        <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          AI 도구 사용법이 아닌, 연구자의 기존 역량에 AI를 결합하는 13단계 커리큘럼
        </p>
        {hasProgress && (
          <div className="pt-2">
            <Link
              href={`/step/${continueStep}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              이어서 학습하기 (Step {continueStep})
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
