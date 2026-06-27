import { ReservasPorDiaChart } from '@/components/charts/ReservasPorDiaChart'
import { RevenueChart } from '@/components/charts/RevenueChart'
import { OccupancyChart } from '@/components/charts/OccupancyChart'
import { receitaMensalData, reservasPorDia, ocupacaoQuadras } from '@/mock'

export default function AdminRelatorios() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-destructive">Painel Administrativo</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Relatórios</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Análises e métricas da arena</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="glass-card glow-card p-5">
          <h3 className="font-semibold mb-4">Receita Mensal</h3>
          <RevenueChart data={receitaMensalData} />
        </div>
        <div className="glass-card glow-card p-5">
          <h3 className="font-semibold mb-4">Ocupação por Quadra</h3>
          <OccupancyChart data={ocupacaoQuadras} />
        </div>
        <div className="glass-card glow-card p-5 xl:col-span-2">
          <h3 className="font-semibold mb-4">Reservas por Dia</h3>
          <ReservasPorDiaChart data={reservasPorDia} />
        </div>
      </div>
    </div>
  )
}
