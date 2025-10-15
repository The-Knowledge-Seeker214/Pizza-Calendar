# Design Guidelines: Circular Calendar Visualization App

## Design Approach

**Selected System**: Material Design principles adapted for data visualization
**Rationale**: This utility-focused application requires clarity, strong visual feedback, and intuitive data interaction. Material Design's emphasis on elevation, clear typography, and purposeful motion aligns perfectly with a data visualization tool.

**Core Design Principles**:
- Clarity over decoration - every element serves the data visualization
- Purposeful hierarchy - guide users from upload to visualization to interaction
- Responsive precision - circular clock must scale beautifully across devices
- Immediate feedback - all interactions provide clear visual responses

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Background: 220 15% 12% (deep slate)
- Surface: 220 15% 18% (elevated panels)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%
- Borders: 220 10% 25%

**Light Mode**:
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 45%
- Borders: 220 10% 85%

**Accent & Interactive**:
- Primary Action: 220 90% 60% (vibrant blue for CTAs, toggle)
- Success: 145 65% 50% (file upload confirmation)
- Error: 0 75% 60% (validation warnings)

**Data Visualization**:
- Default slice colors provided by color picker (users assign custom colors)
- Clock face: subtle grid lines at 0 0% 30% (dark) / 0 0% 90% (light)
- Hour markers: prominent dividers at 0 0% 50%

### B. Typography

**Font Family**: 
- Primary: 'Inter' from Google Fonts
- Monospace: 'JetBrains Mono' for time displays and data tables

**Hierarchy**:
- Page Title: 2.5rem, font-weight 700
- Section Headers: 1.5rem, font-weight 600
- Clock Labels: 1rem, font-weight 500
- Slice Text: 0.875rem, font-weight 500 (curved along slice arc)
- Body/UI: 0.875rem, font-weight 400
- Captions: 0.75rem, font-weight 400

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing (gaps, padding): p-2, gap-4
- Component spacing: p-6, mb-8
- Section spacing: py-12, my-16

**Layout Structure**:
- Container: max-w-7xl mx-auto
- Upload area: Centered, max-w-2xl
- Circular clock: Takes 85-90% of viewport height/width (whichever is smaller)
- Controls sidebar: Fixed 320px width when needed, otherwise overlay on clock

### D. Component Library

**File Upload Zone**:
- Large drop zone with dashed border (border-2 border-dashed)
- Drag active state: background overlay with primary color at 10% opacity
- File type icons and accepted formats clearly displayed
- Upload progress indicator with percentage

**Circular Clock Visualization**:
- SVG-based rendering for crisp scaling
- 12-hour divisions with clear hour markers
- Center circle with current view label (AM/PM)
- Hover state: slice brightens by 15%, shows tooltip with subject details
- Selected state: slice glows with subtle shadow

**Pizza Slices**:
- Smooth arc paths calculated from time duration
- Subject names follow slice curve (text-path SVG)
- Minimum slice size: 15 degrees (15 minutes) for readability
- Overlapping slices: slight transparency and stacking order by start time

**AM/PM Toggle**:
- Prominent switch at top-center of interface
- Segmented control design (iOS-style)
- Active side: primary color background, white text
- Inactive side: transparent with border, muted text
- Smooth slide animation (200ms ease-out)

**Color Assignment Panel**:
- Floating panel or modal overlay
- List of all subjects with current color swatch
- Click swatch to open color picker
- Visual preview updates in real-time
- Save/Cancel actions clearly separated

**Subject Legend**:
- Compact list positioned at screen edge
- Color dot + subject name
- Clicking legend item highlights corresponding slice
- Scrollable if many subjects

**Data Table View** (optional toggle):
- Tabular display of imported data
- Columns: Subject, Start Date/Time, End Date/Time, Duration
- Sort by any column
- Edit inline for corrections

### E. Interactions & Feedback

**Upload Flow**:
1. Empty state with clear upload instructions
2. File processing loading spinner with progress
3. Success state: smooth transition to clock view
4. Error state: inline message with retry option

**Clock Navigation**:
- Swipe gesture support for mobile (left/right to toggle AM/PM)
- Keyboard shortcuts: Arrow keys to toggle, 'E' to edit colors
- Zoom controls for clock (+ - buttons, scroll wheel)

**Slice Interactions**:
- Hover: Tooltip with full subject details (start, end, duration)
- Click: Opens detail panel or color picker
- Right-click: Context menu (edit, delete, change color)

**Animations** (minimal, purposeful):
- Clock transition: Fade + slight scale (300ms ease-in-out)
- Slice appearance: Stagger by 50ms, draw from center outward
- Toggle switch: Slide animation (200ms)
- Color change: Smooth transition (150ms)

---

## Images

**No hero image required** - this is a functional tool, not a marketing page.

**Icon Assets**:
- Use Heroicons for UI elements (upload, edit, settings, etc.)
- Clock hour markers: simple tick marks, not icons
- File type indicators: SVG icons for .xlsx, .ics, .csv

**Empty States**:
- Upload zone: Simple illustration of calendar/clock (can be SVG graphic)
- No data state: Minimalist clock outline with "Upload data to begin" message

---

## Responsive Behavior

**Desktop (1024px+)**:
- Full circular clock with legend sidebar
- Color picker as floating panel

**Tablet (768-1023px)**:
- Clock scales to fit, legend moves to bottom
- Toggle switch remains top-center

**Mobile (< 768px)**:
- Clock takes full width
- Legend collapses to bottom sheet
- Color picker as full-screen modal
- Swipe gestures for AM/PM toggle