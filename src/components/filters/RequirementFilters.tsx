
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

import type { RequirementFilters as Filters } from "../../types/asvs";

interface RequirementFiltersProps {
  filters: Filters;
  chapters: string[];
  onFilterChange: (
    key: keyof Filters,
    value: string
  ) => void;
  onClear: () => void;
}

export function RequirementFilters({
  filters,
  chapters,
  onFilterChange,
  onClear,
}: RequirementFiltersProps) {
  const selectClass =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

  return (
    <div className="space-y-3 rounded-xl border bg-card p-4">
      <div>
        <h2 className="font-semibold">
          Search and filters
        </h2>

        <p className="text-sm text-muted-foreground">
          Find requirements relevant to your application.
        </p>
      </div>

      <Input
        placeholder="Search ID, chapter, section, or description..."
        value={filters.search}
        onChange={(event) =>
          onFilterChange("search", event.target.value)
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select
          className={selectClass}
          value={filters.level}
          onChange={(event) =>
            onFilterChange("level", event.target.value)
          }
        >
          <option value="all">All levels</option>
          <option value="1">Level 1 and below</option>
          <option value="2">Level 2 and below</option>
          <option value="3">Level 3 and below</option>
        </select>

        <select
          className={selectClass}
          value={filters.chapter}
          onChange={(event) =>
            onFilterChange("chapter", event.target.value)
          }
        >
          <option value="all">All chapters</option>

          {chapters.map((chapter) => (
            <option key={chapter} value={chapter}>
              {chapter}
            </option>
          ))}
        </select>

        <select
          className={selectClass}
          value={filters.status}
          onChange={(event) =>
            onFilterChange("status", event.target.value)
          }
        >
          <option value="all">All decisions</option>
          <option value="undecided">Undecided</option>
          <option value="include">Included</option>
          <option value="exclude">Excluded</option>
          <option value="review">Needs review</option>
        </select>
      </div>

      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
        >
          Clear filters
        </Button>
      </div>
    </div>
  );
}
