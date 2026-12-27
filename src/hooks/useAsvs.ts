
import { useEffect, useMemo, useState } from "react";

import { loadASVSRequirements } from "../lib/csv";

import type {
    ASVSRequirement,
    DecisionMap,
    RequirementFilters,
    RequirementStatus,
} from "../types/asvs";

const initialFilters: RequirementFilters = {
    search: "",
    chapter: "all",
    level: "all",
    status: "all",
};

export function useAsvs() {
    const [requirements, setRequirements] =
        useState<ASVSRequirement[]>([]);

    const [decisions, setDecisions] =
        useState<DecisionMap>(() => {
            try {
                const saved = localStorage.getItem(
                    "asvs-security-decisions"
                );

                return saved ? JSON.parse(saved) : {};
            } catch {
                return {};
            }
        });

    useEffect(() => {
        localStorage.setItem(
            "asvs-security-decisions",
            JSON.stringify(decisions)
        );
    }, [decisions]);

    const [filters, setFilters] =
        useState<RequirementFilters>(initialFilters);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const data = await loadASVSRequirements();

                setRequirements(data);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load ASVS data."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    const chapters = useMemo(() => {
        return Array.from(
            new Set(
                requirements.map((item) => item.chapterName)
            )
        ).sort();
    }, [requirements]);

    const filteredRequirements = useMemo(() => {
        return requirements.filter((item) => {
            const search = filters.search.toLowerCase();

            const matchesSearch =
                !search ||
                item.requirementId.toLowerCase().includes(search) ||
                item.chapterName.toLowerCase().includes(search) ||
                item.sectionName.toLowerCase().includes(search) ||
                item.description.toLowerCase().includes(search);

            const matchesChapter =
                filters.chapter === "all" ||
                item.chapterName === filters.chapter;

            const matchesLevel =
                filters.level === "all" ||
                item.level <= Number(filters.level);

            const decision =
                decisions[item.requirementId];

            const matchesStatus =
                filters.status === "all" ||
                (filters.status === "undecided" && !decision) ||
                decision?.status === filters.status;

            return (
                matchesSearch &&
                matchesChapter &&
                matchesLevel &&
                matchesStatus
            );
        });
    }, [requirements, filters, decisions]);

    function updateFilter(
        key: keyof RequirementFilters,
        value: string
    ) {
        setFilters((previous) => ({
            ...previous,
            [key]: value,
        }));
    }

    function updateDecision(
        requirementId: string,
        status: RequirementStatus
    ) {
        setDecisions((previous) => ({
            ...previous,
            [requirementId]: {
                status,
                note: previous[requirementId]?.note ?? "",
            },
        }));
    }

    function updateNote(
        requirementId: string,
        note: string
    ) {
        setDecisions((previous) => ({
            ...previous,
            [requirementId]: {
                status:
                    previous[requirementId]?.status ?? "review",
                note,
            },
        }));
    }

    function clearFilters() {
        setFilters(initialFilters);
    }

    const includedCount = Object.values(decisions).filter(
        (item) => item.status === "include"
    ).length;

    const excludedCount = Object.values(decisions).filter(
        (item) => item.status === "exclude"
    ).length;

    const reviewCount = Object.values(decisions).filter(
        (item) => item.status === "review"
    ).length;

    const undecidedCount =
        requirements.length -
        includedCount -
        excludedCount -
        reviewCount;

    return {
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
        setDecisions,
    };
}
