import { Badge } from '@/components/ui/badge'
import { cn, formatCurrency } from '@/lib/utils'
import type { ReservaStatus } from '@/types'
import { Calendar, Clock } from 'lucide-react'

interface ReservaCardProps {
  quadraNome: string
  esporte: string
  data: string
  horario: string
  status: ReservaStatus
  className?: string
}

const statusConfig: Record<ReservaStatus, { label: string; variant: 'default' | 'warning' | 'destructive' | 'info' }> = {
  confirmada: { label: 'Confirmada', variant: 'default' },
  pendente: { label: 'Pendente', variant: 'warning' },
  cancelada: { label: 'Cancelada', variant: 'destructive' },
  concluida: { label: 'Concluída', variant: 'info' },
}

export function ReservaCard({ quadraNome, esporte, data, horario, status, className }: ReservaCardProps) {
  const config = statusConfig[status]

  return (
    <div className={cn('glass-card-hover p-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h4 className="font-semibold text-foreground">{quadraNome}</h4>
          <p className="text-sm text-muted-foreground">{esporte}</p>
        </div>
        <Badge variant={config.variant}>{config.label}</Badge>
      </div>
      <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {new Date(data).toLocaleDateString('pt-BR')}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {horario}
        </span>
      </div>
    </div>
  )
}

interface ReservaSummaryProps {
  quadra: string
  data: string
  horarioInicio?: string | null
  horarioFim?: string | null
  duracaoHoras?: number
  valorHora?: number
  valorTotal?: number
}

export function ReservaSummary({
  quadra,
  data,
  horarioInicio,
  horarioFim,
  duracaoHoras = 0,
  valorHora = 0,
  valorTotal = 0,
}: ReservaSummaryProps) {
  const hasPeriod = horarioInicio && horarioFim && duracaoHoras > 0

  return (
    <div className="glass-card glow-card p-5 space-y-4">
      <h3 className="font-semibold text-foreground">Resumo da Reserva</h3>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground shrink-0">Quadra</span>
          <span className="font-medium text-right">{quadra}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground shrink-0">Data</span>
          <span className="font-medium text-right">{data}</span>
        </div>
        {hasPeriod ? (
          <>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground shrink-0">Horário</span>
              <span className="font-medium text-right">{horarioInicio} às {horarioFim}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground shrink-0">Duração</span>
              <span className="font-medium">{duracaoHoras} {duracaoHoras === 1 ? 'hora' : 'horas'}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground shrink-0">Valor por hora</span>
              <span className="font-medium">{formatCurrency(valorHora)}</span>
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between gap-4">
              <span className="text-muted-foreground shrink-0">Total</span>
              <span className="font-bold text-primary text-lg">{formatCurrency(valorTotal)}</span>
            </div>
          </>
        ) : (
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground shrink-0">Horário</span>
            <span className="font-medium text-muted-foreground">—</span>
          </div>
        )}
      </div>
    </div>
  )
}
