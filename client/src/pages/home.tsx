import { useState, useMemo } from "react";
import { ParsedEvent } from "@shared/schema";
import { FileUpload } from "@/components/file-upload";
import { CircularClock } from "@/components/circular-clock";
import { EventLegend } from "@/components/event-legend";
import { ColorPicker } from "@/components/color-picker";
import { PeriodToggle } from "@/components/period-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadIcon } from "lucide-react";

export default function Home() {
  const [events, setEvents] = useState<ParsedEvent[]>([]);
  const [period, setPeriod] = useState<"AM" | "PM">("AM");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [colorPickerOpen, setColorPickerOpen] = useState(false);

  // Get unique subjects with their colors
  const subjects = useMemo(() => {
    const subjectMap = new Map<string, string>();
    events.forEach(event => {
      subjectMap.set(event.subject, event.color);
    });
    return Array.from(subjectMap.entries()).map(([subject, color]) => ({
      subject,
      color,
    }));
  }, [events]);

  const handleColorChange = (subject: string) => {
    setSelectedSubject(subject);
    setColorPickerOpen(true);
  };

  const handleColorSave = (newColor: string) => {
    if (selectedSubject) {
      setEvents(prevEvents =>
        prevEvents.map(event =>
          event.subject === selectedSubject
            ? { ...event, color: newColor }
            : event
        )
      );
    }
  };

  const handleReset = () => {
    setEvents([]);
    setPeriod("AM");
  };

  const currentSubjectColor = useMemo(() => {
    if (!selectedSubject) return "#000000";
    const event = events.find(e => e.subject === selectedSubject);
    return event?.color || "#000000";
  }, [selectedSubject, events]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">CircleCal</h1>
          <p className="text-muted-foreground">
            Visualize your schedule in a beautiful circular calendar
          </p>
        </div>

        {events.length === 0 ? (
          /* Upload State */
          <div className="max-w-2xl mx-auto">
            <FileUpload onEventsUploaded={setEvents} />
          </div>
        ) : (
          /* Visualization State */
          <div className="grid lg:grid-cols-[1fr_360px] gap-8">
            {/* Clock Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4">
                <PeriodToggle period={period} onPeriodChange={setPeriod} />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  className="gap-2"
                  data-testid="button-reset"
                >
                  <UploadIcon className="w-4 h-4" />
                  Upload New File
                </Button>
              </div>
              
              <CircularClock
                events={events}
                period={period}
                onEventClick={handleColorChange}
              />

              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground">
                  Click on any slice to change its color
                </p>
                <p className="text-xs text-muted-foreground">
                  Colors are automatically assigned based on subject names
                </p>
              </div>
            </div>

            {/* Legend Section */}
            <Card>
              <CardHeader>
                <CardTitle>Subjects ({subjects.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <EventLegend
                  subjects={subjects}
                  onColorChange={handleColorChange}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Color Picker Dialog */}
        {selectedSubject && (
          <ColorPicker
            open={colorPickerOpen}
            onClose={() => setColorPickerOpen(false)}
            subject={selectedSubject}
            currentColor={currentSubjectColor}
            onColorChange={handleColorSave}
          />
        )}
      </div>
    </div>
  );
}
