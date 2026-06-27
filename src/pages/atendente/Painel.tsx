import { MetricCard } from '@/components/cards/MetricCard'
import { StatusBadge } from '@/components/ui/status-badge'
import { DayTimeline } from '@/components/timeline/DayTimeline'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { atendenteMetrics, reservasAtendente, timelineDia } from '@/mock'
import { ClipboardList, AlertCircle, CheckCircle2, UserCheck, Clock, Search, MoreVertical, UserPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'

export default function AtendentePainel() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState<'todas' | 'pendente' | 'confirmada'>('todas')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return reservasAtendente.filter((r) => {
      const matchFilter = filter === 'todas' || r.status === filter
      const matchSearch = !search || r.clienteNome?.toLowerCase().includes(search.toLowerCase()) || r.quadraNome.toLowerCase().includes(search.toLowerCase())
      return matchFilter && matchSearch
    })
  }, [filter, search])

  const counts = {
    todas: reservasAtendente.length,
    pendente: reservasAtendente.filter((r) => r.status === 'pendente').length,
    confirmada: reservasAtendente.filter((r) => r.status === 'confirmada').length,
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="page-header-label text-warning">Painel do Atendente</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">Agenda do Dia</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Button onClick={() => navigate('/atendente/nova-reserva')}>
          <UserPlus className="h-4 w-4" />
          Nova Reserva Rápida
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard title="Reservas Hoje" value={atendenteMetrics.reservasHoje.value} icon={ClipboardList} trend={atendenteMetrics.reservasHoje.trend} iconColor="text-primary" iconBg="bg-primary/15" subtitle="" />
        <MetricCard title="Pendentes" value={atendenteMetrics.pendentes.value} icon={AlertCircle} iconColor="text-warning" iconBg="bg-warning/15" subtitle="" />
        <MetricCard title="Confirmadas" value={atendenteMetrics.confirmadas.value} icon={CheckCircle2} iconColor="text-info" iconBg="bg-info/15" subtitle="" />
        <MetricCard title="Check-ins" value={atendenteMetrics.checkIns.value} icon={UserCheck} iconColor="text-purple-400" iconBg="bg-purple-500/15" subtitle="" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 glass-card glow-card p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex gap-2">
              {(['todas', 'pendente', 'confirmada'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all',
                    filter === f ? 'bg-info/20 text-info' : 'bg-white/5 text-muted-foreground hover:bg-white/10'
                  )}
                >
                  {f === 'todas' ? `Todas (${counts.todas})` : f === 'pendente' ? `Pendentes (${counts.pendente})` : `Confirmadas (${counts.confirmada})`}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Buscar reserva..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] text-muted-foreground">
                  <th className="pb-3 text-left font-medium">Cliente</th>
                  <th className="pb-3 text-left font-medium">Quadra</th>
                  <th className="pb-3 text-left font-medium">Horário</th>
                  <th className="pb-3 text-left font-medium">Status</th>
                  <th className="pb-3 text-left font-medium">Check-in</th>
                  <th className="pb-3 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                    <td className="py-3.5">
                      <p className="font-medium">{r.clienteNome}</p>
                      <p className="text-xs text-muted-foreground">{r.clienteTelefone}</p>
                    </td>
                    <td className="py-3.5">{r.quadraNome}</td>
                    <td className="py-3.5">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                        {r.horario} - {r.horarioFim}
                      </span>
                    </td>
                    <td className="py-3.5"><StatusBadge status={r.status} /></td>
                    <td className="py-3.5">
                      {r.checkIn ? (
                        <span className="inline-flex items-center gap-1 text-xs text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Feito</span>
                      ) : (
                        <Button size="sm" variant="outline" className="h-7 text-xs"><UserCheck className="h-3 w-3" /> Check-in</Button>
                      )}
                    </td>
                    <td className="py-3.5"><button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <DayTimeline reservas={timelineDia} />
      </div>
    </div>
  )
}
