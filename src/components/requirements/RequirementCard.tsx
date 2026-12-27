
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Card, CardContent } from "../../components/ui/card";

import type {
  ASVSRequirement,
  RequirementDecision,
  RequirementStatus,
} from "../../types/asvs";

interface RequirementCardProps {
  requirement: ASVSRequirement;
  decision?: RequirementDecision;

  onDecisionChange: (
    id: string,
    status: RequirementStatus
  ) => void;

  onNoteChange: (
    id: string,
    note: string
  ) => void;
}

export function RequirementCard({
  requirement,
  decision,
  onDecisionChange,
  onNoteChange,
}: RequirementCardProps) {
  const status = decision?.status;

  const statusColors: Record<
    RequirementStatus,
    string
  > = {
    include: "bg-green-100 text-green-800",
    exclude: "bg-red-100 text-red-800",
    review: "bg-yellow-100 text-yellow-800",
  };

  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold">
              {requirement.requirementId}
            </h3>

            <Badge variant="outline">
              Level {requirement.level}
            </Badge>
          </div>

          {status && (
            <Badge className={statusColors[status]}>
              {status.toUpperCase()}
            </Badge>
          )}
        </div>

        <div>
          <p className="text-sm font-medium">
            {requirement.chapterName}
          </p>

          <p className="text-sm text-muted-foreground">
            {requirement.sectionName}
          </p>
        </div>

        <p className="text-sm leading-6">
          {requirement.description}
        </p>

        <div className="space-y-2">
          <p className="text-sm font-medium">
            Your decision
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={
                status === "include"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                onDecisionChange(
                  requirement.requirementId,
                  "include"
                )
              }
            >
              Include
            </Button>

            <Button
              size="sm"
              variant={
                status === "exclude"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                onDecisionChange(
                  requirement.requirementId,
                  "exclude"
                )
              }
            >
              Exclude
            </Button>

            <Button
              size="sm"
              variant={
                status === "review"
                  ? "default"
                  : "outline"
              }
              onClick={() =>
                onDecisionChange(
                  requirement.requirementId,
                  "review"
                )
              }
            >
              Review
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">
            Design notes / Reason
          </p>

          <Textarea
            placeholder="Explain why this requirement is included, excluded, or needs further investigation..."
            value={decision?.note ?? ""}
            onChange={(event) =>
              onNoteChange(
                requirement.requirementId,
                event.target.value
              )
            }
            rows={2}
          />
        </div>
      </CardContent>
    </Card>
  );
}
