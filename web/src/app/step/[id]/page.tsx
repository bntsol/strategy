import { notFound } from "next/navigation";
import {
  getAllStepIds,
  getStepContent,
  getAdjacentSteps,
  getAllStepsGroupedByPart,
} from "@/lib/content";
import AppShell from "@/components/layout/AppShell";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import BottomNav from "@/components/layout/BottomNav";
import ScrollToTop from "@/components/ui/ScrollToTop";
import StepVisitTracker from "./StepVisitTracker";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const ids = getAllStepIds();
  return ids.map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const step = getStepContent(Number(id));
  if (!step) return { title: "Not Found" };
  return {
    title: `Step ${step.frontmatter.step}: ${step.frontmatter.title} | Claude AI 학습과정`,
  };
}

export default async function StepPage({ params }: PageProps) {
  const { id } = await params;
  const numId = Number(id);
  const step = getStepContent(numId);
  if (!step) notFound();

  const { prev, next } = getAdjacentSteps(numId);
  const groups = getAllStepsGroupedByPart();
  const { frontmatter, content, sections } = step;

  return (
    <AppShell groups={groups} currentStep={numId} sections={sections}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Step Header */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 mb-3">
            Part {frontmatter.part}: {frontmatter.partTitle}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
            Step {frontmatter.step}: {frontmatter.title}
          </h1>
        </div>

        <MarkdownRenderer content={content} />
        <BottomNav prev={prev} next={next} />
      </div>
      <ScrollToTop />
      <StepVisitTracker step={numId} />
    </AppShell>
  );
}
