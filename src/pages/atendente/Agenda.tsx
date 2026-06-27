import { DayTimeline } from '@/components/timeline/DayTimeline'
import { timelineDia } from '@/mock'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'

export default function AtendenteAgenda() {
  const navigate = useNavigate()

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="page-header-label text-warning">Painel do Atendente</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">Agenda</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Button onClick={() => navigate('/atendente/nova-reserva')}>
          <PlusCircle className="h-4 w-4" />
          Nova Reserva
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DayTimeline reservas={timelineDia} />
        <div className="glass-card glow-card p-5">
          <h3 className="font-semibold mb-4">Resumo do Dia</h3>
          <div className="space-y-4">
            {timelineDia.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <div>
                  <p className="font-medium text-sm">{item.quadraNome}</p>
                  <p className="text-xs text-muted-foreground">{item.clienteNome}</p>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{item.horarioInicio} - {item.horarioFim}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
