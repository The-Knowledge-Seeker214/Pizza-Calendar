import { useMemo, useState } from "react";
import { ParsedEvent } from "@shared/schema";
import { getContrastTextColor } from "@/lib/color-utils";

interface CircularClockProps {
  events: ParsedEvent[];
  period: "AM" | "PM";
  onEventClick?: (subject: string) => void;
}

interface ClockSlice {
  subject: string;
  startAngle: number;
  endAngle: number;
  color: string;
  startTime: string;
  endTime: string;
}

export function CircularClock({ events, period, onEventClick }: CircularClockProps) {
  const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);

  const slices = useMemo(() => {
    const sliceData: ClockSlice[] = [];

    events.forEach(event => {
      const startHour = event.startDateTime.getHours();
      const startMinute = event.startDateTime.getMinutes();
      const endHour = event.endDateTime.getHours();
      const endMinute = event.endDateTime.getMinutes();

      // Convert to 12-hour format for calculations
      const start12Hour = period === "AM" ? startHour : startHour - 12;
      const end12Hour = period === "AM" ? endHour : endHour - 12;

      // Only show events in the current period
      if (period === "AM" && (startHour >= 12 || endHour > 12)) return;
      if (period === "PM" && (startHour < 12 || endHour <= 12)) return;

      // Calculate angles (12 o'clock is 0 degrees, clockwise)
      const startAngle = ((start12Hour % 12) * 30 + startMinute * 0.5) - 90;
      const endAngle = ((end12Hour % 12) * 30 + endMinute * 0.5) - 90;

      sliceData.push({
        subject: event.subject,
        startAngle,
        endAngle: endAngle <= startAngle ? endAngle + 360 : endAngle,
        color: event.color,
        startTime: event.startDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        endTime: event.endDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    });

    return sliceData;
  }, [events, period]);

  const size = 600;
  const center = size / 2;
  const outerRadius = 260;
  const textRadius = outerRadius * 0.65; // Position text at 65% of radius

  const polarToCartesian = (angle: number, radius: number) => {
    const angleInRadians = (angle * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(angleInRadians),
      y: center + radius * Math.sin(angleInRadians),
    };
  };

  const createSlicePath = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(startAngle, outerRadius);
    const end = polarToCartesian(endAngle, outerRadius);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    // Complete pizza slice: from center to edge and back
    return `
      M ${center} ${center}
      L ${start.x} ${start.y}
      A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${end.x} ${end.y}
      Z
    `;
  };

  const getTextPosition = (startAngle: number, endAngle: number) => {
    const midAngle = (startAngle + endAngle) / 2;
    return polarToCartesian(midAngle, textRadius);
  };

  const getTextRotation = (startAngle: number, endAngle: number) => {
    const midAngle = (startAngle + endAngle) / 2;
    // Rotate text to align along the radius (from center outward)
    return midAngle;
  };

  // Hour markers
  const hourMarkers = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30) - 90;
    const start = polarToCartesian(angle, outerRadius + 10);
    const end = polarToCartesian(angle, outerRadius + 20);
    const hour = period === "AM" ? i : i + 12;
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    const textPos = polarToCartesian(angle, outerRadius + 35);

    return (
      <g key={i}>
        <line
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke="currentColor"
          strokeWidth="2"
          className="text-muted-foreground"
        />
        <text
          x={textPos.x}
          y={textPos.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-sm font-medium fill-foreground"
        >
          {displayHour}
        </text>
      </g>
    );
  });

  return (
    <div className="relative w-full max-w-[600px] aspect-square mx-auto">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full"
        data-testid="circular-clock"
      >
        {/* Clock background circle */}
        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-border"
        />

        {/* Center point marker */}
        <circle
          cx={center}
          cy={center}
          r={8}
          fill="currentColor"
          className="text-primary"
        />

        {/* Hour markers */}
        {hourMarkers}

        {/* Event slices */}
        {slices.map((slice, index) => {
          const textPos = getTextPosition(slice.startAngle, slice.endAngle);
          const textRotation = getTextRotation(slice.startAngle, slice.endAngle);
          const isHovered = hoveredSlice === slice.subject;

          return (
            <g key={index}>
              <path
                d={createSlicePath(slice.startAngle, slice.endAngle)}
                fill={slice.color}
                stroke="currentColor"
                strokeWidth="1"
                className="cursor-pointer transition-opacity text-background/20"
                style={{ opacity: isHovered ? 0.9 : 0.7 }}
                onMouseEnter={() => setHoveredSlice(slice.subject)}
                onMouseLeave={() => setHoveredSlice(null)}
                onClick={() => onEventClick?.(slice.subject)}
                data-testid={`slice-${slice.subject.toLowerCase().replace(/\s+/g, '-')}`}
              />
              
              {/* Vertical radial text - oriented from center outward along the radius */}
              <text
                x={textPos.x}
                y={textPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${textRotation}, ${textPos.x}, ${textPos.y})`}
                className="text-xs font-semibold pointer-events-none select-none"
                style={{ 
                  fill: getContrastTextColor(slice.color),
                  textShadow: getContrastTextColor(slice.color) === '#ffffff' 
                    ? '0 1px 3px rgba(0,0,0,0.5)' 
                    : '0 1px 3px rgba(255,255,255,0.5)',
                  letterSpacing: '0.05em'
                }}
              >
                {slice.subject}
              </text>

              {/* Tooltip on hover */}
              {isHovered && (
                <g className="pointer-events-none">
                  <foreignObject
                    x={center - 100}
                    y={20}
                    width="200"
                    height="80"
                  >
                    <div className="bg-popover border border-popover-border rounded-md p-3 shadow-lg">
                      <p className="font-semibold text-sm text-popover-foreground">{slice.subject}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {slice.startTime} - {slice.endTime}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Click to change color
                      </p>
                    </div>
                  </foreignObject>
                </g>
              )}
            </g>
          );
        })}

        {/* Center label - AM/PM indicator */}
        <g style={{ pointerEvents: 'none' }}>
          <circle
            cx={center}
            cy={center}
            r={45}
            fill="currentColor"
            className="text-background"
            opacity="0.95"
          />
          <text
            x={center}
            y={center}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-3xl font-bold fill-foreground"
          >
            {period}
          </text>
        </g>
      </svg>
    </div>
  );
}
