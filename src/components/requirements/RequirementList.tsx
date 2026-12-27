
import { RequirementCard } from "./RequirementCard";

import type {
  ASVSRequirement,
  DecisionMap,
  RequirementStatus,
} from "../../types/asvs";

interface RequirementListProps {
  requirements: ASVSRequirement[];
  decisions: DecisionMap;

  onDecisionChange: (
    id: string,
    status: RequirementStatus
  ) => void;

  onNoteChange: (
    id: string,
    note: string
  ) => void;
}

export function RequirementList({
  requirements,
  decisions,
  onDecisionChange,
  onNoteChange,
}: RequirementListProps) {
  if (requirements.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-12 text-center">
        <p className="font-medium">
          No requirements found
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requirements.map((requirement) => (
        <RequirementCard
          key={requirement.requirementId}
          requirement={requirement}
          decision={decisions[requirement.requirementId]}
          onDecisionChange={onDecisionChange}
          onNoteChange={onNoteChange}
        />
      ))}
    </div>
  );
}
