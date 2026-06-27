import { cn } from '@/lib/utils'
import { toggleTimeSlot } from '@/utils/timeSlots'

interface TimeSlotPickerProps {
  slots: string[]
  occupied: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  onError: (message: string) => void
  error?: string
  className?: string
}

export function TimeSlotPicker({
  slots,
  occupied,
  selected,
  onChange,
  onError,
  error,
  className,
}: TimeSlotPickerProps) {
  const handleClick = (time: string) => {
    const result = toggleTimeSlot(time, selected, occupied)
    onChange(result.selected)
    onError(result.error)
  }

  return (
    <div className={className}>
      <h3 className="font-semibold mb-4">Horários Disponíveis</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {slots.map((time) => {
          const isOccupied = occupied.includes(time)
          const isSelected = selected.includes(time)

          return (
            <button
              key={time}
              type="button"
              disabled={isOccupied}
              onClick={() => handleClick(time)}
              className={cn(
                'rounded-lg py-3 text-sm font-medium transition-all',
                isOccupied && 'bg-white/5 text-muted-foreground/50 cursor-not-allowed line-through',
                !isOccupied && isSelected && 'bg-primary text-primary-foreground shadow-lg shadow-primary/20',
                !isOccupied && !isSelected && 'bg-white/5 hover:bg-white/10 text-foreground'
              )}
            >
              {time}
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Selecione um intervalo contínuo de horários. Cada bloco representa 1 hora de utilização.
      </p>
      {error && (
        <p className="mt-2 text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}
