
import { useAsvs } from "./hooks/useAsvs";

import { SummaryCards } from "./components/dashboard/SummaryCards";
import { RequirementFilters } from "./components/filters/RequirementFilters";
import { RequirementList } from "./components/requirements/RequirementList";

import { Button } from "./components/ui/button";

import { exportRequirementsCSV } from "./lib/utils";

import {
  ShieldCheck,
  Download,
  RefreshCw,
  Loader2,
} from "lucide-react";

function App() {
  const {
    requirements,
    decisions,
    filters,
    chapters,
    filteredRequirements,
    loading,
    error,
    includedCount,
    excludedCount,
    reviewCount,
    undecidedCount,
    updateFilter,
    updateDecision,
    updateNote,
    clearFilters,
  } = useAsvs();

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 md:px-8">

        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary p-3 text-primary-foreground">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                ASVS Security Planner
              </h1>

              <p className="text-sm text-muted-foreground">
                Application Security Verification Standard 5.0.0
              </p>
            </div>
          </div>

          <Button
            disabled={loading || includedCount === 0}
            onClick={() =>
              exportRequirementsCSV(
                requirements,
                decisions
              )
            }
          >
            <Download className="mr-2 h-4 w-4" />
            Export selected CSV
          </Button>
        </header>

        {/* Introduction */}
        <section className="rounded-xl border bg-card p-5">
          <h2 className="font-semibold">
            Application security requirements
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Explore OWASP ASVS requirements, determine
            which security controls are relevant to your
            application, and record your decisions.
            Use the selected requirements as input for
            your application specification and design.
          </p>
        </section>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center gap-3 rounded-xl border bg-card p-12">
            <Loader2 className="animate-spin" />

            <p className="text-sm text-muted-foreground">
              Loading OWASP ASVS requirements...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
            <p className="font-semibold text-destructive">
              Unable to load ASVS data
            </p>

            <p className="mt-2 text-sm">
              {error}
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Check your internet connection or try again
              later.
            </p>
          </div>
        )}

        {/* Main content */}
        {!loading && !error && (
          <>
            {/* Summary */}
            <SummaryCards
              total={requirements.length}
              included={includedCount}
              excluded={excludedCount}
              review={reviewCount}
              undecided={undecidedCount}
            />

            {/* Filters */}
            <RequirementFilters
              filters={filters}
              chapters={chapters}
              onFilterChange={updateFilter}
              onClear={clearFilters}
            />

            {/* Results header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold">
                  ASVS Requirements
                </h2>

                <p className="text-sm text-muted-foreground">
                  Showing {filteredRequirements.length} of{" "}
                  {requirements.length} requirements
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset filters
              </Button>
            </div>

            {/* Requirements */}
            <RequirementList
              requirements={filteredRequirements}
              decisions={decisions}
              onDecisionChange={updateDecision}
              onNoteChange={updateNote}
            />
          </>
        )}

        {/* Footer */}
        <footer className="border-t pt-5 text-center text-xs text-muted-foreground">
          Powered by OWASP ASVS 5.0.0.
          This planner is an independent tool and is not
          an official OWASP application.
        </footer>
      </div>
    </main>
  );
}

export default App;
