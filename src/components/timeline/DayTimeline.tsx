import { cn } from '@/lib/utils'
import type { TimelineReserva, ReservaStatus } from '@/types'

const statusColors: Record<ReservaStatus, string> = {
  confirmada: 'border-l-primary bg-primary/10 text-primary',
  pendente: 'border-l-warning bg-warning/10 text-warning',
  concluida: 'border-l-info bg-info/10 text-info',
  cancelada: 'border-l-destructive bg-destructive/10 text-destructive opacity-50',
}

interface DayTimelineProps {
  reservas: TimelineReserva[]
  startHour?: number
  endHour?: number
}

export function DayTimeline({ reservas, startHour = 6, endHour = 23 }: DayTimelineProps) {
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i)

  const parseHour = (time: string) => parseInt(time.split(':')[0], 10)

  return (
    <div className="glass-card glow-card p-5">
      <h3 className="font-semibold text-foreground mb-4">Timeline do Dia</h3>
      <div className="relative max-h-[520px] overflow-y-auto pr-2">
        {hours.map((hour) => {
          const hourStr = `${hour.toString().padStart(2, '0')}:00`
          const blocks = reservas.filter((r) => parseHour(r.horarioInicio) === hour)

          return (
            <div key={hour} className="flex gap-3 min-h-[48px] border-b border-white/[0.04] last:border-0">
              <span className="w-12 shrink-0 pt-2 text-xs text-muted-foreground font-mono">{hourStr}</span>
              <div className="flex-1 py-1.5 space-y-1.5">
                {blocks.map((block) => (
                  <div
                    key={block.id}
                    className={cn(
                      'rounded-lg border-l-[3px] px-3 py-2 text-xs',
                      statusColors[block.status]
                    )}
                  >
                    <p className="font-semibold">{block.quadraNome}</p>
                    <p className="opacity-80">{block.clienteNome}</p>
                    <p className="opacity-60 mt-0.5">{block.horarioInicio} - {block.horarioFim}</p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
