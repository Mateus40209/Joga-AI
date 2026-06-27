import { cn, WEEKDAYS } from '@/lib/utils'
import { useState } from 'react'

interface WeeklyCalendarProps {
  selectedDay?: number
  onDaySelect?: (day: number) => void
  className?: string
}

export function WeeklyCalendar({ selectedDay, onDaySelect, className }: WeeklyCalendarProps) {
  const today = new Date().getDay()
  const mondayBasedToday = today === 0 ? 6 : today - 1
  const [internalSelected, setInternalSelected] = useState(mondayBasedToday)
  const active = selectedDay ?? internalSelected

  const handleSelect = (day: number) => {
    setInternalSelected(day)
    onDaySelect?.(day)
  }

  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    const dayOfWeek = date.getDay()
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
    date.setDate(date.getDate() + mondayOffset + i)
    return date.getDate()
  })

  return (
    <div className={cn('glass-card p-4', className)}>
      <div className="grid grid-cols-7 gap-2">
        {WEEKDAYS.map((day, index) => (
          <button
            key={day}
            onClick={() => handleSelect(index)}
            className={cn(
              'flex flex-col items-center gap-1 rounded-lg p-3 transition-all',
              active === index
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                : 'hover:bg-white/5 text-muted-foreground'
            )}
          >
            <span className="text-xs font-medium">{day}</span>
            <span className={cn('text-lg font-bold', active === index ? 'text-primary-foreground' : 'text-foreground')}>
              {dates[index]}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
