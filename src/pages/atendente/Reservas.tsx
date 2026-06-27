import { useState, useMemo } from 'react'
import { StatusBadge } from '@/components/ui/status-badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { reservasAtendente } from '@/mock'
import { Search, Clock, CheckCircle2, UserCheck, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function AtendenteReservas() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'todas' | 'pendente' | 'confirmada' | 'concluida'>('todas')
  const [reservas, setReservas] = useState(reservasAtendente)

  const filtered = useMemo(() => {
    return reservas.filter((r) => {
      const matchFilter = filter === 'todas' || r.status === filter
      const matchSearch = !search || r.clienteNome?.toLowerCase().includes(search.toLowerCase()) || r.quadraNome.toLowerCase().includes(search.toLowerCase())
      return matchFilter && matchSearch
    })
  }, [reservas, filter, search])

  const handleConfirm = (id: string) => {
    setReservas((prev) => prev.map((r) => r.id === id ? { ...r, status: 'confirmada' as const } : r))
  }

  const handleCancel = (id: string) => {
    setReservas((prev) => prev.map((r) => r.id === id ? { ...r, status: 'cancelada' as const } : r))
  }

  const handleCheckIn = (id: string) => {
    setReservas((prev) => prev.map((r) => r.id === id ? { ...r, checkIn: true } : r))
  }

  const counts = {
    todas: reservas.length,
    pendente: reservas.filter((r) => r.status === 'pendente').length,
    confirmada: reservas.filter((r) => r.status === 'confirmada').length,
    concluida: reservas.filter((r) => r.status === 'concluida').length,
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-warning">Painel do Atendente</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Reservas</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Gerencie reservas e check-ins</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-2 flex-wrap">
          {(['todas', 'pendente', 'confirmada', 'concluida'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-all',
                filter === f ? 'bg-info/20 text-info' : 'bg-white/5 text-muted-foreground hover:bg-white/10'
              )}
            >
              {f === 'todas' ? `Todas (${counts.todas})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${counts[f]})`}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-sm ml-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Buscar reserva..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      <div className="glass-card glow-card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] text-muted-foreground">
                <th className="pb-3 text-left font-medium">Cliente</th>
                <th className="pb-3 text-left font-medium">Quadra</th>
                <th className="pb-3 text-left font-medium">Horário</th>
                <th className="pb-3 text-left font-medium">Status</th>
                <th className="pb-3 text-left font-medium">Check-in</th>
                <th className="pb-3 text-left font-medium">Ações</th>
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
                      <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleCheckIn(r.id)}>
                        <UserCheck className="h-3 w-3" /> Check-in
                      </Button>
                    )}
                  </td>
                  <td className="py-3.5">
                    <div className="flex gap-1.5">
                      {r.status === 'pendente' && (
                        <>
                          <Button size="sm" className="h-7 text-xs" onClick={() => handleConfirm(r.id)}>Confirmar</Button>
                          <Button size="sm" variant="destructive" className="h-7 text-xs" onClick={() => handleCancel(r.id)}>
                            <X className="h-3 w-3" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center py-8 text-muted-foreground">Nenhuma reserva encontrada</p>
        )}
      </div>
    </div>
  )
}
