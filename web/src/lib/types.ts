export interface StepFrontmatter {
  step: number;
  title: string;
  part: number;
  partTitle: string;
}

export interface SectionHeading {
  id: string;
  title: string;
}

export interface StepData {
  frontmatter: StepFrontmatter;
  content: string;
  sections: SectionHeading[];
}

export interface PartGroup {
  part: number;
  partTitle: string;
  steps: (StepFrontmatter & { available: boolean })[];
}

export interface ProgressState {
  completedSteps: number[];
  lastVisited: number | null;
  lastUpdated: string;
}
