import { z } from "zod";

// Predefined color mapping for frequently used subjects
export const SUBJECT_COLOR_MAP: Record<string, string> = {
  // Case-insensitive matching will be handled in the utility function
  'gym': '#ef4444',                      // Red
  'f1 visa': '#a855f7',                  // Purple
  'study permit application': '#a855f7', // Purple
  'karate': '#3b82f6',                   // Blue
  'archery': '#f97316',                  // Orange
  'sleeping': '#eab308',                 // Yellow
  'math': '#a855f7',                     // Purple
  'physics': '#a855f7',                  // Purple
  'software': '#ec4899',                 // Dark Pink
  'digital': '#ec4899',                  // Dark Pink
  'to-do': '#f472b6',                    // Pink
  'todo': '#f472b6',                     // Pink (alternative)
};

export const DEFAULT_COLOR = '#22c55e'; // Green for others

// Parsed event from uploaded files
export interface ParsedEvent {
  subject: string;
  startDateTime: Date;
  endDateTime: Date;
  color: string;
}

// Get predefined color for a subject (case-insensitive)
export function getSubjectColor(subject: string): string {
  const normalizedSubject = subject.toLowerCase().trim();
  return SUBJECT_COLOR_MAP[normalizedSubject] || DEFAULT_COLOR;
}

// Event schema for validation
export const parsedEventSchema = z.object({
  subject: z.string().min(1),
  startDateTime: z.date(),
  endDateTime: z.date(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export type ParsedEventType = z.infer<typeof parsedEventSchema>;
