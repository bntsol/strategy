import fs from "fs";
import path from "path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { StepData, StepFrontmatter, PartGroup, SectionHeading } from "./types";
import { ALL_STEPS } from "./constants";

const CONTENT_DIR = path.join(process.cwd(), "..");

function getStepFilePath(id: number): string {
  return path.join(CONTENT_DIR, `step${id}.md`);
}

export function getAllStepIds(): number[] {
  return ALL_STEPS.map((s) => s.step).filter((id) =>
    fs.existsSync(getStepFilePath(id))
  );
}

export function getStepContent(id: number): StepData | null {
  const filePath = getStepFilePath(id);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    frontmatter: data as StepFrontmatter,
    content,
    sections: extractSections(content),
  };
}

/**
 * Extract ## headings from markdown content.
 * Uses a GithubSlugger instance (same as rehype-slug) for exact ID matching,
 * including duplicate heading deduplication (e.g., -1, -2 suffixes).
 * Skips headings inside fenced code blocks.
 */
function extractSections(content: string): SectionHeading[] {
  const slugger = new GithubSlugger();
  const lines = content.split("\n");
  const sections: SectionHeading[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (/^```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^## (.+)$/);
    if (match) {
      const title = match[1].trim();
      sections.push({ id: slugger.slug(title), title });
    }
  }
  return sections;
}

export function getAllStepsGroupedByPart(): PartGroup[] {
  const availableIds = new Set(getAllStepIds());
  const groups: Map<number, PartGroup> = new Map();

  for (const step of ALL_STEPS) {
    if (!groups.has(step.part)) {
      groups.set(step.part, {
        part: step.part,
        partTitle: step.partTitle,
        steps: [],
      });
    }
    groups.get(step.part)!.steps.push({
      ...step,
      available: availableIds.has(step.step),
    });
  }

  return Array.from(groups.values()).sort((a, b) => a.part - b.part);
}

export function getAdjacentSteps(id: number): {
  prev: StepFrontmatter | null;
  next: StepFrontmatter | null;
} {
  const availableIds = getAllStepIds();
  const currentIdx = availableIds.indexOf(id);

  return {
    prev:
      currentIdx > 0
        ? ALL_STEPS.find((s) => s.step === availableIds[currentIdx - 1]) ?? null
        : null,
    next:
      currentIdx < availableIds.length - 1
        ? ALL_STEPS.find((s) => s.step === availableIds[currentIdx + 1]) ?? null
        : null,
  };
}
