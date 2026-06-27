import { useState } from 'react'
import { StatusBadge } from '@/components/ui/status-badge'
import { Pagination } from '@/components/ui/pagination'
import { Input } from '@/components/ui/input'
import { reservasRecentes } from '@/mock'
import { formatCurrency } from '@/lib/utils'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const PER_PAGE = 8

export default function AdminReservas() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<string>('todas')
  const [page, setPage] = useState(1)

  const filtered = reservasRecentes.filter((r) => {
    const matchSearch = r.cliente.toLowerCase().includes(search.toLowerCase()) || r.quadra.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'todas' || r.status === filter
    return matchSearch && matchFilter
  })

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-destructive">Painel Administrativo</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Reservas</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Gerencie todas as reservas da arena</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Buscar reserva..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} className="pl-9" />
        </div>
        <div className="flex gap-2">
          {['todas', 'confirmada', 'pendente', 'cancelada', 'concluida'].map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setPage(1) }}
              className={cn(
                'rounded-lg px-3 py-2 text-xs font-medium capitalize transition-all',
                filter === f ? 'bg-info/20 text-info' : 'bg-white/5 text-muted-foreground hover:bg-white/10'
              )}
            >
              {f === 'todas' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card glow-card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] text-muted-foreground">
                <th className="pb-3 text-left font-medium">ID</th>
                <th className="pb-3 text-left font-medium">Cliente</th>
                <th className="pb-3 text-left font-medium">Quadra</th>
                <th className="pb-3 text-left font-medium">Valor</th>
                <th className="pb-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((r) => (
                <tr key={r.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                  <td className="py-3.5 text-muted-foreground">{r.id}</td>
                  <td className="py-3.5 font-medium">{r.cliente}</td>
                  <td className="py-3.5">{r.quadra}</td>
                  <td className="py-3.5">{formatCurrency(r.valor)}</td>
                  <td className="py-3.5"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center py-8 text-muted-foreground">Nenhuma reserva encontrada</p>
        )}
        <Pagination currentPage={page} totalPages={Math.max(1, Math.ceil(filtered.length / PER_PAGE))} onPageChange={setPage} />
      </div>
    </div>
  )
}
