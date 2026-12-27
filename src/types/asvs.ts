
export interface ASVSRequirement {
  chapterId: string;
  chapterName: string;
  sectionId: string;
  sectionName: string;
  requirementId: string;
  description: string;
  level: 1 | 2 | 3;
}

export type RequirementStatus =
  | "include"
  | "exclude"
  | "review";

export interface RequirementDecision {
  status: RequirementStatus;
  note: string;
}

export type DecisionMap = Record<
  string,
  RequirementDecision
>;

export interface RequirementFilters {
  search: string;
  chapter: string;
  level: string;
  status: string;
}
