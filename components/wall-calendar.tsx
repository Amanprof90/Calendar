"use client"

import { useState, useCallback, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Month images mapping
const monthImages: Record<number, string> = {
  0: "/calendar/january.jpg",
  1: "/calendar/february.jpg",
  2: "/calendar/march.jpg",
  3: "/calendar/april.jpg",
  4: "/calendar/may.jpg",
  5: "/calendar/june.jpg",
  6: "/calendar/july.jpg",
  7: "/calendar/august.jpg",
  8: "/calendar/september.jpg",
  9: "/calendar/october.jpg",
  10: "/calendar/november.jpg",
  11: "/calendar/december.jpg",
}

const monthNames = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
]

const dayNames = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]

interface DateRange {
  start: Date | null
  end: Date | null
}

interface NotesData {
  [key: string]: string // key format: "YYYY-MM" for month notes or "YYYY-MM-DD" for day notes
}

// Spiral binding component
function SpiralBinding() {
  const spirals = Array.from({ length: 24 }, (_, i) => i)
  
  return (
    <div className="relative w-full h-4 sm:h-5 md:h-6 bg-gradient-to-b from-zinc-700 to-zinc-800 flex items-center justify-center gap-0.5 sm:gap-1 overflow-hidden px-1">
      {spirals.map((i) => (
        <div
          key={i}
          className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full bg-gradient-to-br from-zinc-400 via-zinc-300 to-zinc-500 border border-zinc-600 shadow-inner flex-shrink-0"
          style={{
            boxShadow: "inset -1px -1px 2px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.3)"
          }}
        />
      ))}
    </div>
  )
}

// Realistic 3D nail component
function Nail3D() {
  return (
    <div className="absolute -top-5 sm:-top-6 left-1/2 -translate-x-1/2 z-20">
      {/* Nail head with 3D effect */}
      <div className="relative">
        {/* Shadow on wall */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 sm:w-4 h-3 sm:h-4 rounded-full bg-black/20 blur-sm" />
        
        {/* Nail head top surface */}
        <div 
          className="relative w-4 h-4 sm:w-5 sm:h-5 rounded-full"
          style={{
            background: "linear-gradient(135deg, #d4d4d8 0%, #a1a1aa 20%, #71717a 50%, #52525b 80%, #3f3f46 100%)",
            boxShadow: `
              0 2px 4px rgba(0,0,0,0.4),
              0 4px 8px rgba(0,0,0,0.3),
              inset 0 2px 4px rgba(255,255,255,0.4),
              inset 0 -2px 4px rgba(0,0,0,0.3)
            `
          }}
        >
          {/* Highlight reflection */}
          <div 
            className="absolute top-0.5 sm:top-1 left-0.5 sm:left-1 w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full"
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), transparent 60%)"
            }}
          />
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 sm:w-1 h-0.5 sm:h-1 rounded-full bg-zinc-600" />
        </div>
        
        {/* Nail stem visible between head and calendar */}
        <div 
          className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 w-0.5 sm:w-1 h-2 sm:h-3"
          style={{
            background: "linear-gradient(90deg, #71717a, #a1a1aa, #71717a)",
            boxShadow: "1px 0 2px rgba(0,0,0,0.3)"
          }}
        />
      </div>
    </div>
  )
}

// String/hook connecting calendar to nail
function CalendarHook() {
  return (
    <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 z-10">
      <svg width="32" height="16" viewBox="0 0 40 20" className="overflow-visible sm:w-10 sm:h-5">
        <path 
          d="M20,18 Q20,2 20,2" 
          fill="none" 
          stroke="#52525b" 
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="2" r="3" fill="#52525b" />
      </svg>
    </div>
  )
}

// Calendar grid day component
function CalendarDay({ 
  day, 
  isCurrentMonth, 
  isWeekend, 
  isSelected, 
  isInRange, 
  isRangeStart, 
  isRangeEnd,
  isToday,
  onClick 
}: { 
  day: number
  isCurrentMonth: boolean
  isWeekend: boolean
  isSelected: boolean
  isInRange: boolean
  isRangeStart: boolean
  isRangeEnd: boolean
  isToday: boolean
  onClick: () => void
}) {
  const baseClasses = "relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 flex items-center justify-center text-xs sm:text-sm md:text-base font-medium cursor-pointer transition-all duration-200"
  
  let colorClasses = ""
  let bgClasses = ""
  
  if (!isCurrentMonth) {
    colorClasses = "text-muted-foreground/40"
  } else if (isRangeStart || isRangeEnd) {
    colorClasses = "text-white"
    bgClasses = "bg-[var(--calendar-selected)] rounded-full"
  } else if (isInRange) {
    colorClasses = isWeekend ? "text-[var(--calendar-weekend)]" : "text-foreground"
    bgClasses = "bg-[var(--calendar-range)]"
  } else if (isWeekend) {
    colorClasses = "text-[var(--calendar-weekend)]"
  } else {
    colorClasses = "text-foreground"
  }

  return (
    <div 
      className={`${baseClasses} ${colorClasses} ${bgClasses} hover:bg-accent/50 ${isToday ? 'ring-2 ring-primary ring-offset-1' : ''}`}
      onClick={onClick}
    >
      {day}
    </div>
  )
}

// Notes section with lines
function NotesSection({ 
  notes, 
  onNotesChange, 
  monthKey 
}: { 
  notes: string
  onNotesChange: (value: string) => void
  monthKey: string
}) {
  return (
    <div className="flex flex-col h-full">
      <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2 sm:mb-3">Notes</h3>
      <div className="relative flex-1 min-h-[120px] sm:min-h-[150px] lg:min-h-[180px]">
        {/* Lined paper effect */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }, (_, i) => (
            <div 
              key={i} 
              className="border-b border-[var(--calendar-notes-line)]" 
              style={{ height: '22px' }} 
            />
          ))}
        </div>
        <textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Write your notes here..."
          className="w-full h-full bg-transparent resize-none outline-none text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/50"
          style={{ lineHeight: '22px' }}
        />
      </div>
    </div>
  )
}

// Main calendar component
export function WallCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)) // Start from January 2026
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null })
  const [notes, setNotes] = useState<NotesData>({})
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next')
  
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`
  
  // Get days for the calendar grid
  const getCalendarDays = useCallback(() => {
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDayOfWeek = (firstDay.getDay() + 6) % 7 // Convert to Monday-based
    const daysInMonth = lastDay.getDate()
    
    const days: { day: number; month: number; year: number; isCurrentMonth: boolean }[] = []
    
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
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        month: month,
        year: year,
        isCurrentMonth: true
      })
    }
    
    // Next month days
    const remainingSlots = 42 - days.length
    for (let i = 1; i <= remainingSlots; i++) {
      days.push({
        day: i,
        month: month + 1,
        year: month === 11 ? year + 1 : year,
        isCurrentMonth: false
      })
    }
    
    return days
  }, [year, month])

  const handleDateClick = (day: number, dayMonth: number, dayYear: number) => {
    const clickedDate = new Date(dayYear, dayMonth, day)
    
    if (!dateRange.start || (dateRange.start && dateRange.end)) {
      // Start new selection
      setDateRange({ start: clickedDate, end: null })
    } else {
      // Complete selection
      if (clickedDate < dateRange.start) {
        setDateRange({ start: clickedDate, end: dateRange.start })
      } else {
        setDateRange({ start: dateRange.start, end: clickedDate })
      }
    }
  }

  const isDateInRange = (day: number, dayMonth: number, dayYear: number) => {
    if (!dateRange.start || !dateRange.end) return false
    const date = new Date(dayYear, dayMonth, day)
    return date > dateRange.start && date < dateRange.end
  }

  const isDateSelected = (day: number, dayMonth: number, dayYear: number) => {
    const date = new Date(dayYear, dayMonth, day)
    if (dateRange.start && date.getTime() === dateRange.start.getTime()) return true
    if (dateRange.end && date.getTime() === dateRange.end.getTime()) return true
    return false
  }

  const isRangeStart = (day: number, dayMonth: number, dayYear: number) => {
    if (!dateRange.start) return false
    const date = new Date(dayYear, dayMonth, day)
    return date.getTime() === dateRange.start.getTime()
  }

  const isRangeEnd = (day: number, dayMonth: number, dayYear: number) => {
    if (!dateRange.end) return false
    const date = new Date(dayYear, dayMonth, day)
    return date.getTime() === dateRange.end.getTime()
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setFlipDirection(direction)
    setIsFlipping(true)
    
    setTimeout(() => {
      setCurrentDate(prev => {
        const newMonth = direction === 'next' ? prev.getMonth() + 1 : prev.getMonth() - 1
        return new Date(prev.getFullYear(), newMonth, 1)
      })
      setIsFlipping(false)
    }, 300)
  }

  const handleNotesChange = (value: string) => {
    setNotes(prev => ({ ...prev, [monthKey]: value }))
  }

  const today = new Date()
  const isToday = (day: number, dayMonth: number, dayYear: number) => {
    return day === today.getDate() && dayMonth === today.getMonth() && dayYear === today.getFullYear()
  }

  const calendarDays = getCalendarDays()

  // Clear selection when clicking outside (optional feature)
  const clearSelection = () => {
    setDateRange({ start: null, end: null })
  }

  return (
    <div className="min-h-screen bg-[var(--calendar-wall)] flex items-center justify-center px-[8%] py-8 sm:px-[12%] sm:py-12 md:px-[15%] md:py-16 lg:px-[20%] lg:py-20 xl:px-[25%]">
      {/* Wall texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-30" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
      <div className="relative w-full max-w-3xl">
        {/* 3D Nail */}
        <Nail3D />
        
        {/* Calendar hook */}
        <CalendarHook />
        
        {/* Calendar container with shadow */}
        <div 
          className={`relative bg-[var(--calendar-paper)] shadow-2xl transition-transform duration-300 w-full ${
            isFlipping ? (flipDirection === 'next' ? 'animate-flip-down' : 'animate-flip-up') : ''
          }`}
          style={{
            boxShadow: `
              0 10px 30px rgba(0,0,0,0.15),
              0 20px 60px rgba(0,0,0,0.1),
              0 0 0 1px rgba(0,0,0,0.05)
            `
          }}
        >
          {/* Spiral binding at top */}
          <SpiralBinding />
          
          {/* Hero image section */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-[16/9] overflow-hidden">
            <img
              src={monthImages[month]}
              alt={`${monthNames[month]} ${year}`}
              className="w-full h-full object-cover"
            />
            
            {/* Diagonal blue overlay with month/year */}
            <div className="absolute bottom-0 right-0 w-3/4 sm:w-2/3 md:w-1/2">
              <svg viewBox="0 0 200 60" className="w-full" preserveAspectRatio="none">
                <polygon 
                  points="40,0 200,0 200,60 0,60" 
                  fill="oklch(0.55 0.18 235)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-end justify-center pr-3 sm:pr-4 md:pr-6 lg:pr-8">
                <span className="text-white text-sm sm:text-lg md:text-xl lg:text-2xl font-light">{year}</span>
                <span className="text-white text-base sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-wide">{monthNames[month]}</span>
              </div>
            </div>
          </div>
          
          {/* Calendar body */}
          <div className="p-4 sm:p-5 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6">
            {/* Notes section - mobile/tablet: below, desktop: left side */}
            <div className="order-2 lg:order-1 w-full lg:w-44 xl:w-52 flex-shrink-0">
              <NotesSection 
                notes={notes[monthKey] || ''} 
                onNotesChange={handleNotesChange}
                monthKey={monthKey}
              />
            </div>
            
            {/* Calendar grid */}
            <div className="order-1 lg:order-2 flex-1 min-w-0">
              {/* Day headers */}
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-2">
                {dayNames.map((day, index) => (
                  <div 
                    key={day} 
                    className={`text-center text-[10px] sm:text-xs md:text-sm font-semibold py-1 ${
                      index >= 5 ? 'text-[var(--calendar-weekend)]' : 'text-muted-foreground'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Days grid */}
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                {calendarDays.map((dayInfo, index) => {
                  const dayOfWeek = index % 7
                  const isWeekend = dayOfWeek >= 5
                  
                  return (
                    <CalendarDay
                      key={`${dayInfo.year}-${dayInfo.month}-${dayInfo.day}-${index}`}
                      day={dayInfo.day}
                      isCurrentMonth={dayInfo.isCurrentMonth}
                      isWeekend={isWeekend}
                      isSelected={isDateSelected(dayInfo.day, dayInfo.month, dayInfo.year)}
                      isInRange={isDateInRange(dayInfo.day, dayInfo.month, dayInfo.year)}
                      isRangeStart={isRangeStart(dayInfo.day, dayInfo.month, dayInfo.year)}
                      isRangeEnd={isRangeEnd(dayInfo.day, dayInfo.month, dayInfo.year)}
                      isToday={isToday(dayInfo.day, dayInfo.month, dayInfo.year)}
                      onClick={() => handleDateClick(dayInfo.day, dayInfo.month, dayInfo.year)}
                    />
                  )
                })}
              </div>
              
              {/* Navigation and selected range info */}
              <div className="flex items-center justify-between mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
                <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">
                  {dateRange.start && (
                    <span>
                      {dateRange.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      {dateRange.end && (
                        <span> - {dateRange.end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      )}
                    </span>
                  )}
                  {dateRange.start && (
                    <button 
                      onClick={clearSelection}
                      className="ml-1 sm:ml-2 text-primary hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
                
                {/* Navigation arrows */}
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    onClick={() => navigateMonth('prev')}
                    className="p-1.5 sm:p-2 rounded-full hover:bg-accent transition-colors"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                  </button>
                  <button
                    onClick={() => navigateMonth('next')}
                    className="p-1.5 sm:p-2 rounded-full hover:bg-accent transition-colors"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Calendar shadow on wall */}
        <div 
          className="absolute -bottom-4 left-4 right-4 h-8 rounded-full"
          style={{
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 70%)",
            filter: "blur(8px)"
          }}
        />
      </div>
      
      {/* CSS for flip animation */}
      <style jsx>{`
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
        .animate-flip-down {
          animation: flipDown 0.3s ease-out;
          transform-origin: top center;
        }
        .animate-flip-up {
          animation: flipUp 0.3s ease-out;
          transform-origin: bottom center;
        }
      `}</style>
    </div>
  )
}
