import { Button } from "@/components/ui/button";

interface PeriodToggleProps {
  period: "AM" | "PM";
  onPeriodChange: (period: "AM" | "PM") => void;
}

export function PeriodToggle({ period, onPeriodChange }: PeriodToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-muted rounded-md">
      <Button
        variant={period === "AM" ? "default" : "ghost"}
        size="sm"
        onClick={() => onPeriodChange("AM")}
        className="flex-1 transition-all"
        data-testid="button-am"
      >
        AM
      </Button>
      <Button
        variant={period === "PM" ? "default" : "ghost"}
        size="sm"
        onClick={() => onPeriodChange("PM")}
        className="flex-1 transition-all"
        data-testid="button-pm"
      >
        PM
      </Button>
    </div>
  );
}
