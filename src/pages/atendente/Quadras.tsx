import { useState } from 'react'
import { QuadraCard } from '@/components/cards/QuadraCard'
import { Input } from '@/components/ui/input'
import { quadras } from '@/mock'
import { Search } from 'lucide-react'

export default function AtendenteQuadras() {
  const [search, setSearch] = useState('')
  const filtered = quadras.filter((q) => q.nome.toLowerCase().includes(search.toLowerCase()) || q.categoria.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-warning">Painel do Atendente</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Quadras</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Visualize o status das quadras</p>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Buscar quadra..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((q) => <QuadraCard key={q.id} quadra={q} />)}
      </div>
    </div>
  )
}
