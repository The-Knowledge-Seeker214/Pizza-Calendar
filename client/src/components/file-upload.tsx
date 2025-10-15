import { useCallback, useState } from "react";
import { Upload, FileSpreadsheet, Calendar, File } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ParsedEvent, getSubjectColor } from "@shared/schema";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import ICAL from "ical.js";

interface FileUploadProps {
  onEventsUploaded: (events: ParsedEvent[]) => void;
}

export function FileUpload({ onEventsUploaded }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const parseExcelFile = useCallback((file: File): Promise<ParsedEvent[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: "array" });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet) as any[];

          const events: ParsedEvent[] = jsonData.map((row) => {
            const subject = row.subject || row.Subject || row.SUBJECT || "";
            const startDate = row.startDate || row["start date"] || row.StartDate || row["Start Date"];
            const endDate = row.endDate || row["end date"] || row.EndDate || row["End Date"];
            const startTime = row.startTime || row["start time"] || row.StartTime || row["Start Time"];
            const endTime = row.endTime || row["end time"] || row.EndTime || row["End Time"];

            const startDateTime = new Date(`${startDate} ${startTime}`);
            const endDateTime = new Date(`${endDate} ${endTime}`);

            return {
              subject,
              startDateTime,
              endDateTime,
              color: getSubjectColor(subject), // Use predefined colors
            };
          });

          resolve(events.filter(e => !isNaN(e.startDateTime.getTime())));
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  }, []);

  const parseCSVFile = useCallback((file: File): Promise<ParsedEvent[]> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        complete: (results) => {
          try {
            const events: ParsedEvent[] = (results.data as any[]).map((row) => {
              const subject = row.subject || row.Subject || row.SUBJECT || "";
              const startDate = row.startDate || row["start date"] || row.StartDate || row["Start Date"];
              const endDate = row.endDate || row["end date"] || row.EndDate || row["End Date"];
              const startTime = row.startTime || row["start time"] || row.StartTime || row["Start Time"];
              const endTime = row.endTime || row["end time"] || row.EndTime || row["End Time"];

              const startDateTime = new Date(`${startDate} ${startTime}`);
              const endDateTime = new Date(`${endDate} ${endTime}`);

              return {
                subject,
                startDateTime,
                endDateTime,
                color: getSubjectColor(subject), // Use predefined colors
              };
            });

            resolve(events.filter(e => !isNaN(e.startDateTime.getTime())));
          } catch (error) {
            reject(error);
          }
        },
        error: reject,
      });
    });
  }, []);

  const parseICSFile = useCallback((file: File): Promise<ParsedEvent[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const icsData = e.target?.result as string;
          const jcalData = ICAL.parse(icsData);
          const comp = new ICAL.Component(jcalData);
          const vevents = comp.getAllSubcomponents("vevent");

          const events: ParsedEvent[] = vevents.map((vevent) => {
            const event = new ICAL.Event(vevent);
            const subject = event.summary;
            
            return {
              subject,
              startDateTime: event.startDate.toJSDate(),
              endDateTime: event.endDate.toJSDate(),
              color: getSubjectColor(subject), // Use predefined colors
            };
          });

          resolve(events);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }, []);

  const handleFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    try {
      let events: ParsedEvent[] = [];

      if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
        events = await parseExcelFile(file);
      } else if (file.name.endsWith(".csv")) {
        events = await parseCSVFile(file);
      } else if (file.name.endsWith(".ics")) {
        events = await parseICSFile(file);
      } else {
        throw new Error("Unsupported file format");
      }

      if (events.length === 0) {
        throw new Error("No valid events found in file");
      }

      onEventsUploaded(events);
      toast({
        title: "Success!",
        description: `Loaded ${events.length} events with smart color coding`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to parse file",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  }, [parseExcelFile, parseCSVFile, parseICSFile, onEventsUploaded, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <Card
      className={`p-12 border-2 border-dashed transition-all ${
        isDragging ? "border-primary bg-primary/5" : "border-border"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      data-testid="drop-zone"
    >
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="p-4 rounded-full bg-primary/10">
          <Upload className="w-12 h-12 text-primary" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">Upload Your Calendar</h2>
          <p className="text-muted-foreground max-w-md">
            Drag and drop your calendar file here, or click to browse
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Excel (.xlsx, .xls)</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <File className="w-4 h-4" />
            <span>CSV (.csv)</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>iCalendar (.ics)</span>
          </div>
        </div>

        <div>
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".xlsx,.xls,.csv,.ics"
            onChange={handleFileInput}
            disabled={isProcessing}
            data-testid="input-file"
          />
          <label htmlFor="file-upload">
            <Button
              asChild
              size="lg"
              disabled={isProcessing}
              data-testid="button-browse"
            >
              <span className="cursor-pointer">
                {isProcessing ? "Processing..." : "Browse Files"}
              </span>
            </Button>
          </label>
        </div>

        <p className="text-xs text-muted-foreground">
          Your file should include columns: subject, start date, end date, start time, end time
        </p>
      </div>
    </Card>
  );
}
