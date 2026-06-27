import { cn, WEEKDAYS } from '@/lib/utils'
import type { AgendaBlock, ReservaStatus } from '@/types'
import { quadras } from '@/mock/quadras'

interface AgendaCalendarProps {
  blocks: AgendaBlock[]
  className?: string
}

const statusColors: Record<ReservaStatus, string> = {
  confirmada: 'bg-primary/30 border-primary text-primary',
  pendente: 'bg-warning/30 border-warning text-warning',
  concluida: 'bg-info/30 border-info text-info',
  cancelada: 'bg-destructive/20 border-destructive/50 text-destructive opacity-50',
}

export function AgendaCalendar({ blocks, className }: AgendaCalendarProps) {
  return (
    <div className={cn('glass-card overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-white/10">
              <th className="p-4 text-left text-sm font-medium text-muted-foreground w-40">Quadra</th>
              {WEEKDAYS.map((day) => (
                <th key={day} className="p-4 text-center text-sm font-medium text-muted-foreground">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {quadras.map((quadra) => (
              <tr key={quadra.id} className="border-b border-white/5">
                <td className="p-4 text-sm font-medium text-foreground">{quadra.nome}</td>
                {WEEKDAYS.map((_, dayIndex) => {
                  const dayBlocks = blocks.filter(
                    (b) => b.quadraId === quadra.id && b.dia === dayIndex
                  )
                  return (
                    <td key={dayIndex} className="p-2 align-top h-20">
                      <div className="flex flex-col gap-1">
                        {dayBlocks.map((block) => (
                          <div
                            key={block.id}
                            className={cn(
                              'rounded-md border px-2 py-1 text-xs font-medium',
                              statusColors[block.status]
                            )}
                          >
                            {block.horarioInicio} - {block.horarioFim}
                          </div>
                        ))}
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-4 p-4 border-t border-white/10">
        <span className="text-sm text-muted-foreground">Legenda:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-xs">Confirmada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-xs">Pendente</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-info" />
          <span className="text-xs">Concluída</span>
        </div>
      </div>
    </div>
  )
}
