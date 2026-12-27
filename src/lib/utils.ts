
import type {
  ASVSRequirement,
  DecisionMap,
} from "../types/asvs";

export { cn } from "cn"

export function getRequirementCount(
  requirements: ASVSRequirement[]
) {
  return requirements.length;
}

export function getSelectedCount(
  decisions: DecisionMap
) {
  return Object.values(decisions).filter(
    (decision) => decision.status === "include"
  ).length;
}

export function exportRequirementsCSV(
  requirements: ASVSRequirement[],
  decisions: DecisionMap
) {
  const selected = requirements.filter(
    (requirement) =>
      decisions[requirement.requirementId]?.status ===
      "include"
  );

  const rows = selected.map((requirement) => ({
    requirement_id: `v5.0.0-${requirement.requirementId}`,
    chapter: requirement.chapterName,
    section: requirement.sectionName,
    level: requirement.level,
    description: requirement.description,
    decision: "Include",
    notes:
      decisions[requirement.requirementId]?.note ?? "",
  }));

  const headers = Object.keys(
    rows[0] ?? {
      requirement_id: "",
      chapter: "",
      section: "",
      level: "",
      description: "",
      decision: "",
      notes: "",
    }
  );

  const escapeCSV = (value: unknown) => {
    const text = String(value ?? "");

    return `"${text.replace(/"/g, '""')}"`;
  };

  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) =>
          escapeCSV(
            row[header as keyof typeof row]
          )
        )
        .join(",")
    ),
  ].join("\n");

  // Protect exported spreadsheet cells from formulas.
  const safeCSV = csv.replace(
    /"([^"]*)"/g,
    (_, value: string) =>
      `"${/^[=+\-@\t\r]/.test(value) ? "'" : ""}${value}"`
  );

  const blob = new Blob(
    ["\uFEFF", safeCSV],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "asvs-5.0.0-selected-requirements.csv";
  link.click();

  URL.revokeObjectURL(url);
}
