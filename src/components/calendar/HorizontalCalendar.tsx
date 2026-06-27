import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface HorizontalCalendarProps {
  selectedDate?: Date
  onDateSelect?: (date: Date) => void
  className?: string
}

export function HorizontalCalendar({ selectedDate, onDateSelect, className }: HorizontalCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [internalSelected, setInternalSelected] = useState(new Date())
  const active = selectedDate ?? internalSelected

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate()

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay()

  const monthName = currentMonth.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })

  const handleSelect = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    setInternalSelected(date)
    onDateSelect?.(date)
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array.from({ length: firstDay === 0 ? 6 : firstDay - 1 }, (_, i) => i)

  return (
    <div className={cn('glass-card p-5', className)}>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h3 className="font-semibold capitalize">{monthName}</h3>
        <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {blanks.map((b) => (
          <div key={`blank-${b}`} className="w-12 shrink-0" />
        ))}
        {days.map((day) => {
          const isSelected =
            active.getDate() === day &&
            active.getMonth() === currentMonth.getMonth() &&
            active.getFullYear() === currentMonth.getFullYear()
          const isToday =
            new Date().getDate() === day &&
            new Date().getMonth() === currentMonth.getMonth() &&
            new Date().getFullYear() === currentMonth.getFullYear()

          return (
            <button
              key={day}
              onClick={() => handleSelect(day)}
              className={cn(
                'flex flex-col items-center justify-center w-12 h-14 shrink-0 rounded-lg transition-all',
                isSelected
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : isToday
                    ? 'border border-primary/50 text-primary'
                    : 'hover:bg-white/5 text-foreground'
              )}
            >
              <span className="text-xs text-muted-foreground">
                {new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                  .toLocaleDateString('pt-BR', { weekday: 'short' })
                  .slice(0, 3)}
              </span>
              <span className="text-lg font-bold">{day}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
