import { Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Subject {
  subject: string;
  color: string;
}

interface EventLegendProps {
  subjects: Subject[];
  onColorChange: (subject: string) => void;
}

export function EventLegend({ subjects, onColorChange }: EventLegendProps) {
  if (subjects.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">No subjects yet</p>
        <p className="text-xs mt-2">Upload a calendar file to get started</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[500px] pr-4">
      <div className="space-y-2">
        {subjects.map(({ subject, color }) => (
          <div
            key={subject}
            className="flex items-center justify-between gap-3 p-3 rounded-md hover-elevate active-elevate-2 border border-border"
            data-testid={`legend-item-${subject.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div
                className="w-6 h-6 rounded-sm border-2 border-background flex-shrink-0"
                style={{ backgroundColor: color }}
                data-testid={`color-swatch-${subject.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <span className="text-sm font-medium truncate text-foreground">
                {subject}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onColorChange(subject)}
              className="flex-shrink-0"
              data-testid={`button-color-${subject.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Palette className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
