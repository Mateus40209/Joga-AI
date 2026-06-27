import { useState } from 'react'
import { Pagination } from '@/components/ui/pagination'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { usuariosAdmin } from '@/mock'
import { Plus, MoreVertical, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const PER_PAGE = 6

export default function AdminUsuarios() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = usuariosAdmin.filter(
    (u) => u.nome.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="page-header-label text-destructive">Painel Administrativo</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">Usuários</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Gerencie os usuários cadastrados</p>
        </div>
        <Button><Plus className="h-4 w-4" /> Adicionar</Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar usuário..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} className="pl-9" />
      </div>

      <div className="glass-card glow-card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08] text-muted-foreground">
                <th className="pb-3 text-left font-medium">Nome</th>
                <th className="pb-3 text-left font-medium">E-mail</th>
                <th className="pb-3 text-left font-medium">Reservas</th>
                <th className="pb-3 text-left font-medium">Status</th>
                <th className="pb-3 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((u) => (
                <tr key={u.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: u.cor }}>{u.iniciais}</div>
                      <span className="font-medium">{u.nome}</span>
                    </div>
                  </td>
                  <td className="py-3.5 text-muted-foreground">{u.email}</td>
                  <td className="py-3.5">{u.reservas}</td>
                  <td className="py-3.5">
                    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', u.status === 'ativo' ? 'bg-primary/10 text-primary' : 'bg-white/10 text-muted-foreground')}>
                      {u.status === 'ativo' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="py-3.5"><button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination currentPage={page} totalPages={Math.max(1, Math.ceil(filtered.length / PER_PAGE))} onPageChange={setPage} />
      </div>
    </div>
  )
}
