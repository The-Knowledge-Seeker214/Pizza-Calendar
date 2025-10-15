# Design Guidelines: CircleCal - Circular Calendar Visualization App

## Design Approach

**Selected System**: Material Design principles adapted for data visualization with dark-first experience
**Rationale**: This utility-focused data visualization tool requires clarity, strong visual hierarchy, and intuitive data interaction. The circular clock visualization serves as the primary interface element.

**Core Design Principles**:
- **Radial clarity** - Text and data follow the natural circular flow from center outward
- **Dark-optimized contrast** - All elements designed for optimal dark mode readability
- **Purposeful color coding** - Predefined color system for quick subject recognition
- **Immediate visual feedback** - Hover states and interactions provide clear responses

---

## Core Design Elements

### A. Predefined Color Palette

**Subject-Specific Colors (HSL format for dark mode optimization)**:
- **GYM**: 0 85% 60% (Vibrant Red)
- **F1 Visa, Study Permit Application, Math, Physics**: 270 70% 65% (Rich Purple)
- **Karate**: 217 85% 60% (Bright Blue)
- **Archery**: 25 95% 55% (Bold Orange)
- **Sleeping**: 48 90% 50% (Warm Yellow)
- **Software, Digital**: 330 80% 60% (Dark Pink/Magenta)
- **To-Do**: 330 75% 70% (Lighter Pink)
- **Default/Others**: 142 70% 50% (Fresh Green)

**Dark Mode Base Palette** (Primary):
- Background: 220 15% 12% (Deep slate)
- Card/Surface: 220 15% 18% (Elevated slate)
- Text Primary: 0 0% 95% (Near white)
- Text Secondary: 0 0% 70% (Medium gray)
- Borders: 220 10% 25% (Subtle dividers)
- Primary Interactive: 220 90% 60% (Vibrant blue for UI controls)

**Clock Visualization Elements**:
- Hour markers: 0 0% 50% (Mid-tone for visibility)
- Clock outline: 220 10% 25% (Matches border system)
- Center indicator: 220 90% 60% (Primary accent)
- AM/PM label background: 220 15% 12% at 95% opacity

### B. Typography

**Font Families**:
- Primary UI: 'Inter' from Google Fonts
- Monospace (time displays): 'JetBrains Mono'

**Circular Clock Text Hierarchy**:
- **Slice Subject Text**: 0.75rem (12px), font-weight 600, letter-spacing 0.05em
  - Positioned vertically along slice radius from center outward
  - White fill with subtle text-shadow for contrast: 0 1px 3px rgba(0,0,0,0.5)
  - Rotation aligned with slice midpoint angle + 90deg for vertical orientation
- **Hour Labels**: 0.875rem (14px), font-weight 500, fill-foreground
- **AM/PM Center Label**: 2rem (32px), font-weight 700, fill-foreground
- **Tooltip Text**: 0.8125rem (13px), font-weight 500 for subject, 0.75rem for time details

### C. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16

**Layout Structure**:
- **Main Container**: max-w-7xl mx-auto px-6
- **Clock Viewport**: 85-90% of available viewport (whichever dimension is smaller)
- **File Upload Zone**: Centered, max-w-2xl with p-12
- **Legend Sidebar**: Fixed 360px width on desktop, collapsible on tablet/mobile
- **Modal Overlays**: max-w-md for color picker dialog

**Circular Clock Specifications**:
- **SVG Size**: 600x600px base, scales responsively
- **Outer Radius**: 260px (from 300px center point)
- **Inner Radius**: 0px (true pizza slices from center)
- **Text Positioning**: 65% of radius from center along slice midpoint
- **Hour Marker Extension**: Outer radius + 10px to + 20px for tick marks
- **Hour Label Position**: Outer radius + 35px

### D. Component Library

**Circular Clock Visualization**:
- **Pizza Slice Path**: M center → L arc-start → A arc → L center → Z (closed path)
- **Slice Opacity**: 70% default, 90% on hover for subtle depth
- **Slice Borders**: 1px stroke in background color at 20% opacity for separation
- **Text Orientation**: Transform rotate to align with radius, centered at 65% distance
- **Text Constraints**: Max-width limited to slice arc width, truncate with ellipsis if needed
- **Hover State**: Slice brightens by 20%, tooltip appears at top-center (y: 20px)

**AM/PM Toggle**:
- Segmented control at top-center
- Active state: Primary color background (220 90% 60%), dark foreground text
- Inactive state: Transparent background, border in muted color, muted foreground
- Transition: 200ms ease-out with subtle scale (1.02x on active)
- Size: h-12 with px-8 padding per segment

**Color Picker Dialog**:
- Modal overlay with max-w-md
- ChromePicker component centered
- Current color preview: 48px square with rounded-md border
- Button layout: Flex row with gap-3, equal flex-1 distribution
- Cancel button: variant="outline", Apply button: Primary variant

**Subject Legend Panel**:
- Vertical list with 2px gap between items
- Each item: p-3 rounded-md with hover-elevate and active-elevate-2
- Color swatch: 24px square, rounded-sm with 2px border-background
- Subject text: text-sm font-medium, truncate on overflow
- Palette icon button: Ghost variant, 36px size

**File Upload Drop Zone**:
- Border-2 border-dashed border-border default
- Drag active: border-primary bg-primary/5 with transition-all
- Upload icon: 48px in primary/10 background circle
- Accepted formats: Display as chip row with icons (FileSpreadsheet, File, Calendar)
- Browse button: size="lg" variant="default"

### E. Interactions & Micro-animations

**Clock Interactions**:
- **Slice Hover**: Opacity transition 70% → 90% (150ms ease-out), tooltip fades in
- **Slice Click**: Opens color picker dialog with 200ms fade transition
- **Text Rendering**: No animation, instant render for performance
- **AM/PM Toggle**: Slice re-render with 300ms cross-fade between periods

**File Upload Flow**:
1. Drag enter: Border color shift + background tint (200ms)
2. File processing: Replace content with spinner (300ms fade)
3. Success transition: Fade out upload zone, fade in clock visualization (400ms stagger)

**Color Change**:
- Dialog open: Scale from 0.95 to 1 with fade (200ms ease-out)
- Color preview updates: Immediate, no transition
- Apply action: Slice color changes with 150ms transition
- Dialog close: Fade out with slight scale down (200ms)

**Animations Philosophy**: Minimal, purposeful. Only use animation where it clarifies state transitions or provides necessary feedback.

---

## Responsive Behavior

**Desktop (1024px+)**:
- Clock centered at max 600px square
- Legend as fixed right sidebar (360px)
- Color picker as centered dialog overlay

**Tablet (768-1023px)**:
- Clock scales to 80% viewport
- Legend moves to bottom sheet (drawer pattern)
- Swipe gestures enabled for AM/PM toggle

**Mobile (< 768px)**:
- Clock fills 90% of viewport width
- Legend as full-screen modal from bottom
- Color picker as full-screen overlay
- Touch-optimized hit targets (minimum 44px)

---

## Text Rendering Critical Requirements

**Vertical Radial Text Implementation**:
1. Calculate slice midpoint angle: `(startAngle + endAngle) / 2`
2. Position text at 65% radius along midpoint: `polarToCartesian(midAngle, radius * 0.65)`
3. Rotate text to align with radius: `rotate(midAngle + 90, textX, textY)`
4. Apply text-anchor="middle" and dominant-baseline="middle"
5. Constrain text width to prevent overflow beyond slice arc boundaries
6. Use white fill with text-shadow: `0 1px 3px rgba(0,0,0,0.5)` for dark mode contrast

**Text Truncation Strategy**:
- Calculate available arc length at text radius position
- Limit text characters based on arc length (approx 8-10 chars for 30-degree slice)
- Apply SVG textLength attribute for even spacing
- Fallback: CSS text-overflow ellipsis for longer subject names