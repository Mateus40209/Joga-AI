import { cn } from '@/lib/utils'
import type { ReservaStatus } from '@/types'

const config: Record<ReservaStatus, { label: string; dot: string; bg: string; text: string }> = {
  confirmada: { label: 'Confirmada', dot: 'bg-primary', bg: 'bg-primary/10', text: 'text-primary' },
  pendente: { label: 'Pendente', dot: 'bg-warning', bg: 'bg-warning/10', text: 'text-warning' },
  cancelada: { label: 'Cancelada', dot: 'bg-destructive', bg: 'bg-destructive/10', text: 'text-destructive' },
  concluida: { label: 'Concluída', dot: 'bg-info', bg: 'bg-info/10', text: 'text-info' },
}

interface StatusBadgeProps {
  status: ReservaStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const c = config[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', c.bg, c.text, className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', c.dot)} />
      {c.label}
    </span>
  )
}
