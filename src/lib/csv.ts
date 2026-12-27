
import Papa from "papaparse";
import type { ASVSRequirement } from "../types/asvs";

export const ASVS_CSV_URL =
  "https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0/5.0/docs_en/OWASP_Application_Security_Verification_Standard_5.0.0_en.csv";

export async function loadASVSRequirements(): Promise<
  ASVSRequirement[]
> {
  const response = await fetch(ASVS_CSV_URL);

  if (!response.ok) {
    throw new Error(
      `Failed to load ASVS CSV: ${response.status}`
    );
  }

  const csvText = await response.text();

  const result = Papa.parse<Record<string, string>>(
    csvText,
    {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) =>
        header.replace(/^\uFEFF/, "").trim(),
    }
  );

  if (result.errors.length > 0) {
    console.warn("CSV parsing warnings:", result.errors);
  }

  return result.data
    .map((row) => {
      const levelValue =
        row.L ??
        row.level ??
        row.Level;

      const level = Number(
        String(levelValue ?? "").trim()
      );

      return {
        chapterId: row.chapter_id?.trim() ?? "",
        chapterName: row.chapter_name?.trim() ?? "",
        sectionId: row.section_id?.trim() ?? "",
        sectionName: row.section_name?.trim() ?? "",
        requirementId: row.req_id?.trim() ?? "",
        description: row.req_description?.trim() ?? "",
        level,
      };
    })
    .filter((item) => {
      return (
        item.requirementId.length > 0 &&
        item.description.length > 0 &&
        [1, 2, 3].includes(item.level)
      );
    }) as ASVSRequirement[];
}
