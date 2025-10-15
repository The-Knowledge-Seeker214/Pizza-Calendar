# CircleCal - Circular Calendar Visualization App

## Overview

CircleCal is a web application that transforms schedule data into beautiful circular calendar visualizations. Upload calendar files (Excel, CSV, or ICS formats) and view your daily events displayed on an intuitive circular clock interface with smart color coding and customizable colors for different subjects.

## Key Features

### Smart Color Coding
The app automatically assigns predefined colors to frequently used subjects:
- **GYM**: Red (#ef4444)
- **F1 Visa, Study Permit Application, Math, Physics**: Purple (#a855f7)
- **Karate**: Blue (#3b82f6)
- **Archery**: Orange (#f97316)
- **Sleeping**: Yellow (#eab308)
- **Software, Digital**: Dark Pink (#ec4899)
- **To-Do**: Pink (#f472b6)
- **Other subjects**: Green (#22c55e)

### Vertical Radial Text
Subject names are displayed vertically along the radius of each slice, flowing from the center outward. This ensures text stays within slice boundaries and creates a unique, readable visualization.

### Complete Pizza Slices
Each subject is represented as a complete pizza slice with its pointed tip at the center of the circle, creating a clean and intuitive visual representation of time blocks.

### Customizable Colors
While predefined colors are applied automatically, you can click any slice or use the legend to customize the color for any subject. Changes persist during your session.

### AM/PM Toggle
Easily switch between morning (AM) and afternoon/evening (PM) views to see your schedule for different parts of the day.

### Dark Theme
The app features a beautiful dark theme optimized for reduced eye strain and modern aesthetics.

## How to Use

1. **Upload Your Calendar**: Drag and drop or browse for your calendar file (.xlsx, .xls, .csv, or .ics)
2. **View Your Schedule**: The circular clock displays your events as colorful slices
3. **Toggle AM/PM**: Switch between morning and afternoon views
4. **Customize Colors**: Click any slice or use the legend panel to change subject colors
5. **Explore**: Hover over slices to see event details

## File Format

Your calendar file should include these columns:
- **subject**: Name of the event/activity
- **startDate**: Start date (e.g., 2025-01-15)
- **endDate**: End date (e.g., 2025-01-15)
- **startTime**: Start time (e.g., 09:00 AM)
- **endTime**: End time (e.g., 10:30 AM)

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Wouter** for routing
- **TanStack Query** for state management
- **Shadcn/UI** components with Radix UI primitives
- **Tailwind CSS** for styling
- **Custom SVG** circular clock visualization

### File Processing
- **XLSX (SheetJS)** for Excel files
- **PapaParse** for CSV files
- **iCal.js** for ICS calendar files

### Design System
- Dark-first theme with HSL color space
- Material Design principles adapted for data visualization
- Inter font family for UI, JetBrains Mono for time displays
- Consistent spacing and responsive design

## User Preferences

- Preferred communication style: Simple, everyday language
- Dark mode enabled by default
- Predefined color scheme for frequent activities
