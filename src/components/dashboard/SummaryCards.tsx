
import { Card, CardContent } from "../../components/ui/card";

interface SummaryCardsProps {
  total: number;
  included: number;
  excluded: number;
  review: number;
  undecided: number;
}

export function SummaryCards({
  total,
  included,
  excluded,
  review,
  undecided,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "Total requirements",
      value: total,
    },
    {
      label: "Included",
      value: included,
    },
    {
      label: "Excluded",
      value: excluded,
    },
    {
      label: "Needs review",
      value: review,
    },
    {
      label: "Undecided",
      value: undecided,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              {card.label}
            </p>

            <p className="mt-2 text-2xl font-semibold">
              {card.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
