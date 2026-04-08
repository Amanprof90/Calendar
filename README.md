# Interactive Wall Calendar Component

A stunning, fully-functional React.js wall calendar component that replicates the aesthetic of a physical wall calendar with modern interactive features. Built with Next.js 16, TypeScript, and Tailwind CSS.

---

Live Link:[Traditional Calendar](https://traditionalcalendar.netlify.app/)

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Component Architecture](#component-architecture)
6. [Detailed Function Documentation](#detailed-function-documentation)
7. [Styling System](#styling-system)
8. [Responsive Design](#responsive-design)
9. [Installation & Setup](#installation--setup)
10. [Usage](#usage)
11. [Customization](#customization)
12. [Performance Considerations](#performance-considerations)
13. [Accessibility](#accessibility)
14. [Browser Support](#browser-support)

---

## Project Overview

### Description

This project implements an interactive wall calendar that mimics the look and feel of a traditional physical wall calendar hanging on a wall. The calendar features:

- A realistic 3D nail with metallic gradients and shadow effects
- Spiral binding at the top simulating real calendar rings
- Monthly hero images that change with each month
- An integrated notes section with lined paper aesthetic
- Date range selection with visual feedback
- Smooth page-flip animations when navigating months

### Design Philosophy

The design follows a skeuomorphic approach, creating a bridge between physical and digital interfaces. Key design decisions include:

1. **Realism**: The nail, shadow, and paper textures create depth and authenticity
2. **Functionality**: Despite the decorative elements, all interactive features are intuitive
3. **Responsiveness**: The calendar adapts gracefully from desktop to mobile
4. **Performance**: Optimized rendering with React hooks and CSS animations

---

## Features

### Core Features

| Feature | Description |
|---------|-------------|
| **Wall Calendar Aesthetic** | Physical calendar appearance with nail, spiral binding, and paper texture |
| **Date Range Selection** | Click to select start date, click again for end date with visual highlighting |
| **Monthly Hero Images** | 12 unique seasonal photographs that change with each month |
| **Integrated Notes Section** | Lined paper notepad for writing monthly notes |
| **Month Navigation** | Forward/backward arrows with page-flip animation |
| **Today Indicator** | Visual ring highlighting the current date |
| **Weekend Highlighting** | Saturday and Sunday displayed in accent color (blue) |

### Visual Features

| Feature | Description |
|---------|-------------|
| **3D Realistic Nail** | Metallic gradient with highlight reflection and shadow |
| **Spiral Binding** | 24 metal rings simulating real calendar binding |
| **Calendar Shadow** | Realistic shadow cast on the wall beneath calendar |
| **Wall Texture** | Subtle noise texture on off-white background |
| **Flip Animation** | CSS perspective-based animation when changing months |
| **Diagonal Overlay** | Modern blue diagonal design element for month/year display |

### Interactive Features

| Feature | Description |
|---------|-------------|
| **Date Range Selection** | Two-click selection for start and end dates |
| **Range Visualization** | Background highlighting for dates within selected range |
| **Clear Selection** | Button to reset date selection |
| **Notes Persistence** | Notes saved per month (in component state) |
| **Hover States** | Visual feedback on interactive elements |

---

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | React framework with App Router |
| React | 19.x | UI component library |
| TypeScript | 5.x | Type safety and developer experience |
| Tailwind CSS | 4.x | Utility-first styling |
| Lucide React | Latest | Icon library (ChevronLeft, ChevronRight) |
| Geist Font | Latest | Typography (Sans and Mono variants) |

---

## Project Structure

```
v0-project/
├── app/
│   ├── globals.css          # Global styles and CSS custom properties
│   ├── layout.tsx           # Root layout with metadata and fonts
│   └── page.tsx             # Home page rendering WallCalendar
├── components/
│   └── wall-calendar.tsx    # Main calendar component (520+ lines)
├── public/
│   └── calendar/
│       ├── january.jpg      # Monthly hero images
│       ├── february.jpg
│       ├── march.jpg
│       ├── april.jpg
│       ├── may.jpg
│       ├── june.jpg
│       ├── july.jpg
│       ├── august.jpg
│       ├── september.jpg
│       ├── october.jpg
│       ├── november.jpg
│       └── december.jpg
└── README.md                # This documentation
```

---

## Component Architecture

### Component Hierarchy

```
WallCalendar (Main Component)
├── Nail3D
├── CalendarHook
├── SpiralBinding
├── Hero Image Section
│   └── Diagonal Month/Year Overlay
├── Calendar Body
│   ├── NotesSection
│   └── Calendar Grid
│       ├── Day Headers (MON-SUN)
│       ├── CalendarDay (×42 instances)
│       └── Navigation Bar
│           ├── Selected Range Display
│           ├── Clear Button
│           └── Navigation Arrows
└── Calendar Shadow
```

### Data Flow

```
User Interaction
       │
       ▼
Event Handlers (onClick, onChange)
       │
       ▼
State Updates (useState)
       │
       ▼
Re-render with new props
       │
       ▼
Visual Updates (CSS classes, animations)
```

---

## Detailed Function Documentation

### Interfaces and Types

#### `DateRange`
```typescript
interface DateRange {
  start: Date | null
  end: Date | null
}
```
Stores the currently selected date range for highlighting purposes.

#### `NotesData`
```typescript
interface NotesData {
  [key: string]: string // key format: "YYYY-MM"
}
```
Dictionary storing notes per month, keyed by year-month string.

---

### Component: `SpiralBinding`

**Purpose**: Renders the decorative spiral binding at the top of the calendar.

**Visual Details**:
- Creates 24 circular "rings" using flexbox
- Each ring has metallic gradient styling
- Box shadow creates 3D depth illusion
- Responsive sizing: 8px (mobile) to 12px (desktop)

**Code Structure**:
```typescript
function SpiralBinding() {
  const spirals = Array.from({ length: 24 }, (_, i) => i)
  // Renders 24 metallic circles in a horizontal row
}
```

**Styling Breakdown**:
| Property | Value | Purpose |
|----------|-------|---------|
| `background` | `from-zinc-400 via-zinc-300 to-zinc-500` | Metallic gradient |
| `border` | `border-zinc-600` | Edge definition |
| `boxShadow` | `inset -1px -1px 2px rgba(0,0,0,0.3)` | 3D depth |

---

### Component: `Nail3D`

**Purpose**: Creates a realistic 3D nail that the calendar "hangs" from.

**Visual Layers**:
1. **Shadow on Wall**: Blurred black circle beneath nail
2. **Nail Head Surface**: Multi-stop gradient simulating metal
3. **Highlight Reflection**: Radial gradient mimicking light reflection
4. **Center Dot**: Small indentation detail
5. **Nail Stem**: Vertical element between head and calendar

**Code Structure**:
```typescript
function Nail3D() {
  return (
    <div className="absolute -top-5 sm:-top-6 left-1/2 -translate-x-1/2 z-20">
      {/* Shadow */}
      {/* Nail head with gradient */}
      {/* Highlight */}
      {/* Center dot */}
      {/* Stem */}
    </div>
  )
}
```

**Gradient Breakdown**:
```css
background: linear-gradient(
  135deg,
  #d4d4d8 0%,    /* Light silver - top-left highlight */
  #a1a1aa 20%,   /* Medium silver */
  #71717a 50%,   /* Dark silver - center */
  #52525b 80%,   /* Darker - bottom shadow */
  #3f3f46 100%   /* Darkest - edge shadow */
);
```

---

### Component: `CalendarHook`

**Purpose**: Renders the string/loop connecting the calendar to the nail.

**Implementation**:
- SVG-based rendering for crisp graphics at any size
- Bezier curve path for natural loop shape
- Circle element at top representing the hook ring

**Code**:
```typescript
function CalendarHook() {
  return (
    <svg viewBox="0 0 40 20">
      <path d="M20,18 Q20,2 20,2" />  {/* Vertical string */}
      <circle cx="20" cy="2" r="3" /> {/* Hook ring */}
    </svg>
  )
}
```

---

### Component: `CalendarDay`

**Purpose**: Renders an individual day cell in the calendar grid.

**Props**:
| Prop | Type | Description |
|------|------|-------------|
| `day` | `number` | Day of month (1-31) |
| `isCurrentMonth` | `boolean` | Whether day belongs to displayed month |
| `isWeekend` | `boolean` | Saturday or Sunday |
| `isSelected` | `boolean` | Part of selected range endpoints |
| `isInRange` | `boolean` | Between start and end dates |
| `isRangeStart` | `boolean` | The starting date of selection |
| `isRangeEnd` | `boolean` | The ending date of selection |
| `isToday` | `boolean` | Current date indicator |
| `onClick` | `() => void` | Click handler for selection |

**Visual States**:
| State | Background | Text Color |
|-------|------------|------------|
| Default | None | `text-foreground` |
| Weekend | None | `text-[var(--calendar-weekend)]` |
| Not Current Month | None | `text-muted-foreground/40` |
| In Range | `bg-[var(--calendar-range)]` | Original |
| Range Start/End | `bg-[var(--calendar-selected)] rounded-full` | `text-white` |
| Today | `ring-2 ring-primary` | Original |

---

### Component: `NotesSection`

**Purpose**: Renders the lined paper notes area for user input.

**Props**:
| Prop | Type | Description |
|------|------|-------------|
| `notes` | `string` | Current note content |
| `onNotesChange` | `(value: string) => void` | Change handler |
| `monthKey` | `string` | Month identifier for storage |

**Visual Features**:
- Lined paper effect using repeated border-bottom divs
- Transparent textarea overlaid on lines
- Line height synchronized with visual lines (22px)
- Placeholder text with muted styling

**Code Structure**:
```typescript
function NotesSection({ notes, onNotesChange, monthKey }) {
  return (
    <div>
      <h3>Notes</h3>
      <div className="relative">
        {/* 8 horizontal lines */}
        {Array.from({ length: 8 }, (_, i) => (
          <div className="border-b" style={{ height: '22px' }} />
        ))}
        {/* Textarea with matching line-height */}
        <textarea style={{ lineHeight: '22px' }} />
      </div>
    </div>
  )
}
```

---

### Component: `WallCalendar` (Main)

**Purpose**: Main container component orchestrating all calendar functionality.

#### State Variables

| State | Type | Initial Value | Purpose |
|-------|------|---------------|---------|
| `currentDate` | `Date` | `new Date(2026, 0, 1)` | Currently displayed month |
| `dateRange` | `DateRange` | `{ start: null, end: null }` | Selected date range |
| `notes` | `NotesData` | `{}` | Notes stored per month |
| `isFlipping` | `boolean` | `false` | Animation state flag |
| `flipDirection` | `'next' \| 'prev'` | `'next'` | Animation direction |

#### Derived Values

```typescript
const year = currentDate.getFullYear()      // e.g., 2026
const month = currentDate.getMonth()         // 0-11
const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`  // "2026-01"
```

---

### Function: `getCalendarDays`

**Purpose**: Generates the 42-day grid (6 weeks) for calendar display.

**Algorithm**:
1. Calculate first day of month and its weekday position
2. Fill previous month's trailing days
3. Fill current month's days
4. Fill next month's leading days

**Return Type**:
```typescript
{ day: number; month: number; year: number; isCurrentMonth: boolean }[]
```

**Implementation**:
```typescript
const getCalendarDays = useCallback(() => {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDayOfWeek = (firstDay.getDay() + 6) % 7 // Monday-based
  const daysInMonth = lastDay.getDate()
  
  const days = []
  
  // Previous month days
  const prevMonthLastDay = new Date(year, month, 0).getDate()
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    days.push({
      day: prevMonthLastDay - i,
      month: month - 1,
      year: month === 0 ? year - 1 : year,
      isCurrentMonth: false
    })
  }
  
  // Current month days (1 to daysInMonth)
  // Next month days (fill to 42 total)
  
  return days
}, [year, month])
```

---

### Function: `handleDateClick`

**Purpose**: Handles date selection logic for range selection.

**Logic Flow**:
```
Click on date
    │
    ├── No start date OR both dates selected
    │   └── Set as new start date, clear end
    │
    └── Start date exists, no end date
        ├── Clicked date < start date
        │   └── Swap: clicked becomes start, old start becomes end
        │
        └── Clicked date >= start date
            └── Set as end date
```

**Code**:
```typescript
const handleDateClick = (day: number, dayMonth: number, dayYear: number) => {
  const clickedDate = new Date(dayYear, dayMonth, day)
  
  if (!dateRange.start || (dateRange.start && dateRange.end)) {
    setDateRange({ start: clickedDate, end: null })
  } else {
    if (clickedDate < dateRange.start) {
      setDateRange({ start: clickedDate, end: dateRange.start })
    } else {
      setDateRange({ start: dateRange.start, end: clickedDate })
    }
  }
}
```

---

### Function: `isDateInRange`

**Purpose**: Determines if a date falls between selected start and end dates.

**Parameters**: `day`, `dayMonth`, `dayYear`

**Returns**: `boolean`

**Logic**:
```typescript
const isDateInRange = (day, dayMonth, dayYear) => {
  if (!dateRange.start || !dateRange.end) return false
  const date = new Date(dayYear, dayMonth, day)
  return date > dateRange.start && date < dateRange.end
}
```

---

### Function: `isDateSelected`

**Purpose**: Checks if a date matches either the start or end of selection.

**Returns**: `true` if date equals start OR end date.

---

### Function: `isRangeStart` / `isRangeEnd`

**Purpose**: Specifically identifies the start/end boundaries for special styling.

**Usage**: Applied for filled circle background on range endpoints.

---

### Function: `navigateMonth`

**Purpose**: Changes the displayed month with animation.

**Parameters**: `direction: 'prev' | 'next'`

**Animation Sequence**:
1. Set `flipDirection` state
2. Set `isFlipping` to true (triggers CSS animation)
3. After 300ms timeout:
   - Update `currentDate` state
   - Set `isFlipping` to false

**Code**:
```typescript
const navigateMonth = (direction: 'prev' | 'next') => {
  setFlipDirection(direction)
  setIsFlipping(true)
  
  setTimeout(() => {
    setCurrentDate(prev => {
      const newMonth = direction === 'next' 
        ? prev.getMonth() + 1 
        : prev.getMonth() - 1
      return new Date(prev.getFullYear(), newMonth, 1)
    })
    setIsFlipping(false)
  }, 300)
}
```

---

### Function: `handleNotesChange`

**Purpose**: Updates notes for the current month.

**Implementation**:
```typescript
const handleNotesChange = (value: string) => {
  setNotes(prev => ({ ...prev, [monthKey]: value }))
}
```

---

### Function: `isToday`

**Purpose**: Checks if a given date is today's date.

**Returns**: `boolean`

```typescript
const isToday = (day, dayMonth, dayYear) => {
  const today = new Date()
  return day === today.getDate() 
    && dayMonth === today.getMonth() 
    && dayYear === today.getFullYear()
}
```

---

### Function: `clearSelection`

**Purpose**: Resets the date range selection.

```typescript
const clearSelection = () => {
  setDateRange({ start: null, end: null })
}
```

---

## Styling System

### CSS Custom Properties (Design Tokens)

Located in `app/globals.css`:

#### Calendar-Specific Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--calendar-wall` | `oklch(0.94 0.008 80)` | Off-white wall background |
| `--calendar-paper` | `oklch(0.995 0 0)` | White paper background |
| `--calendar-shadow` | `oklch(0.15 0.02 260 / 0.15)` | Shadow color |
| `--calendar-weekend` | `oklch(0.55 0.18 235)` | Blue weekend text |
| `--calendar-selected` | `oklch(0.55 0.18 235)` | Blue selection fill |
| `--calendar-range` | `oklch(0.90 0.04 235)` | Light blue range fill |
| `--calendar-notes-line` | `oklch(0.85 0.01 90)` | Gray note lines |

### Animation Keyframes

```css
@keyframes flipDown {
  0% { transform: perspective(1000px) rotateX(0deg); }
  50% { transform: perspective(1000px) rotateX(-5deg); }
  100% { transform: perspective(1000px) rotateX(0deg); }
}

@keyframes flipUp {
  0% { transform: perspective(1000px) rotateX(0deg); }
  50% { transform: perspective(1000px) rotateX(5deg); }
  100% { transform: perspective(1000px) rotateX(0deg); }
}
```

---

## Responsive Design

### Breakpoint Strategy

| Breakpoint | Screen Width | Layout Changes |
|------------|--------------|----------------|
| Default | < 640px | Stacked layout, smaller elements |
| `sm` | >= 640px | Slightly larger elements |
| `md` | >= 768px | Medium sizing |
| `lg` | >= 1024px | Side-by-side notes + grid |
| `xl` | >= 1280px | Maximum padding (25%) |

### Responsive Padding

```
Mobile:    px-[8%] py-8
SM:        px-[12%] py-12  
MD:        px-[15%] py-16
LG:        px-[20%] py-20
XL:        px-[25%]
```

### Layout Adaptation

**Desktop (lg+)**:
```
┌─────────────────────────────────────┐
│            [Spiral Binding]          │
│  ┌───────────────────────────────┐  │
│  │         Hero Image            │  │
│  │                    2026       │  │
│  │                    JANUARY    │  │
│  └───────────────────────────────┘  │
│  ┌──────┐  ┌────────────────────┐   │
│  │Notes │  │ MON TUE WED ... SUN│   │
│  │____  │  │  27  28  29 ...  2 │   │
│  │____  │  │   3   4   5 ...  9 │   │
│  │____  │  │  ...              │   │
│  │____  │  │               ◄ ► │   │
│  └──────┘  └────────────────────┘   │
└─────────────────────────────────────┘
```

**Mobile**:
```
┌───────────────────┐
│  [Spiral Binding]  │
│  ┌───────────────┐ │
│  │  Hero Image   │ │
│  │      2026     │ │
│  │    JANUARY    │ │
│  └───────────────┘ │
│  ┌───────────────┐ │
│  │ Calendar Grid │ │
│  │  MON...SUN    │ │
│  │   ...         │ │
│  │          ◄ ► │ │
│  └───────────────┘ │
│  ┌───────────────┐ │
│  │    Notes      │ │
│  │    ________   │ │
│  │    ________   │ │
│  └───────────────┘ │
└───────────────────┘
```

---

## Installation & Setup

### Prerequisites

- Node.js 18.x or higher
- pnpm (recommended) or npm

### Quick Start

```bash
# Clone or download the project
git clone <repository-url>
cd v0-project

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser
open http://localhost:3000
```

### Environment Variables

No environment variables required for basic functionality.

---

## Usage

### Basic Usage

The calendar is rendered as the home page:

```typescript
// app/page.tsx
import { WallCalendar } from "@/components/wall-calendar"

export default function Home() {
  return <WallCalendar />
}
```

### Embedding in Other Pages

```typescript
import { WallCalendar } from "@/components/wall-calendar"

export default function CalendarPage() {
  return (
    <div className="my-custom-wrapper">
      <WallCalendar />
    </div>
  )
}
```

---

## Customization

### Changing Month Images

Update the `monthImages` object in `wall-calendar.tsx`:

```typescript
const monthImages: Record<number, string> = {
  0: "/your-custom/january.jpg",
  1: "/your-custom/february.jpg",
  // ... etc
}
```

### Changing Colors

Modify CSS custom properties in `globals.css`:

```css
:root {
  --calendar-wall: oklch(0.94 0.008 80);     /* Wall color */
  --calendar-weekend: oklch(0.55 0.18 235);  /* Weekend text */
  --calendar-selected: oklch(0.55 0.18 235); /* Selection color */
}
```

### Changing Start Year

Modify the initial state:

```typescript
const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1)) // Start from 2025
```

---

## Performance Considerations

### Optimizations Implemented

1. **useCallback for getCalendarDays**: Memoizes day generation to prevent unnecessary recalculations
2. **CSS Animations**: Uses GPU-accelerated transforms for flip animation
3. **Conditional Rendering**: Only renders 42 day cells (fixed grid size)

### Potential Improvements

1. Add `React.memo` to `CalendarDay` component
2. Implement virtualization for long date ranges
3. Use `useMemo` for derived values

---

## Accessibility

### Current Implementation

- Semantic HTML structure
- ARIA labels on navigation buttons
- Keyboard-accessible interactive elements
- Sufficient color contrast

### ARIA Attributes

```html
<button aria-label="Previous month">...</button>
<button aria-label="Next month">...</button>
```

---

## Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Mobile Safari | 14+ |
| Chrome Mobile | 90+ |

---

## License

This project is provided as-is for educational and demonstration purposes.

---

## Contributing

Contributions are welcome! Please ensure any changes maintain the visual aesthetic and responsive behavior of the calendar.

---

## Credits

- **Design Inspiration**: Physical wall calendar aesthetics
- **Icons**: Lucide React
- **Typography**: Vercel Geist Font Family
- **Framework**: Next.js by Vercel
