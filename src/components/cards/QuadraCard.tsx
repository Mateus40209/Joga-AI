import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Quadra, QuadraStatus } from '@/types'
import { Star, Users, Clock } from 'lucide-react'

const statusConfig: Record<QuadraStatus, { label: string; variant: 'default' | 'warning' | 'destructive' }> = {
  disponivel: { label: 'Disponível', variant: 'default' },
  ocupada: { label: 'Ocupada', variant: 'warning' },
  manutencao: { label: 'Manutenção', variant: 'destructive' },
}

interface QuadraCardProps {
  quadra: Quadra
  onClick?: () => void
  selected?: boolean
  compact?: boolean
  className?: string
}

export function QuadraCard({ quadra, onClick, selected, compact, className }: QuadraCardProps) {
  const config = statusConfig[quadra.status]

  return (
    <div
      className={cn(
        'glass-card-hover overflow-hidden cursor-pointer transition-all',
        selected && 'ring-2 ring-primary border-primary/50',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      <div className={cn('relative', compact ? 'h-32' : 'h-40')}>
        <img
          src={quadra.foto}
          alt={quadra.nome}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        <Badge variant={config.variant} className="absolute top-3 right-3">
          {config.label}
        </Badge>
      </div>
      <div className={cn('p-4', compact && 'p-3')}>
        <h3 className="font-semibold text-foreground">{quadra.nome}</h3>
        <p className="text-sm text-primary mt-0.5">{quadra.categoria}</p>
        {!compact && (
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-warning fill-warning" />
              {quadra.avaliacao}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {quadra.jogadores}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {quadra.horarioFuncionamento}
            </span>
          </div>
        )}
        {compact && (
          <p className="mt-1 text-xs text-muted-foreground">{quadra.jogadores}</p>
        )}
        <p className="mt-2 text-lg font-bold text-primary">
          {formatCurrency(quadra.precoHora)}
          <span className="text-xs font-normal text-muted-foreground">/hora</span>
        </p>
      </div>
    </div>
  )
}
