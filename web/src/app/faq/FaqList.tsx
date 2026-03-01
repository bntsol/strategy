"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/faq";
import { ALL_STEPS } from "@/lib/constants";
import CopyButton from "@/components/ui/CopyButton";

export default function FaqList() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <div className="space-y-4">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between px-6 py-4 text-left
                hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-sm font-bold shrink-0">
                  {item.id}
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {item.problem}
                </span>
              </div>
              <ChevronDown
                size={18}
                className={`text-gray-400 transition-transform duration-200 shrink-0 ml-2 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-6 pb-5 pt-0">
                <div className="ml-11">
                  {/* Solution prompt */}
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-3 border border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        해결 프롬프트
                      </span>
                      <CopyButton text={item.solution} variant="prompt" />
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                      {item.solution}
                    </p>
                  </div>

                  {/* Related steps */}
                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <span>관련 Step:</span>
                    {item.relatedSteps.map((stepNum) => {
                      const step = ALL_STEPS.find((s) => s.step === stepNum);
                      return (
                        <Link
                          key={stepNum}
                          href={`/step/${stepNum}`}
                          className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 hover:bg-brand-50 dark:hover:bg-brand-950/30 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                        >
                          Step {stepNum}
                          {step ? `: ${step.title}` : ""}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
