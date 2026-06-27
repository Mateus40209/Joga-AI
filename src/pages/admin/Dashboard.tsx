import { useState } from 'react'
import { MetricCard } from '@/components/cards/MetricCard'
import { RevenueChart } from '@/components/charts/RevenueChart'
import { OccupancyChart } from '@/components/charts/OccupancyChart'
import { ReservasPorDiaChart } from '@/components/charts/ReservasPorDiaChart'
import { StatusBadge } from '@/components/ui/status-badge'
import { Pagination } from '@/components/ui/pagination'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import {
  adminMetrics,
  receitaMensalData,
  receitaTotal,
  receitaTrend,
  ocupacaoQuadras,
  reservasPorDia,
  reservasRecentes,
  usuariosAdmin,
} from '@/mock'
import {
  DollarSign,
  CalendarDays,
  BarChart3,
  Users,
  Download,
  MoreVertical,
  Plus,
  LayoutGrid,
  Settings,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Link } from 'react-router-dom'

const PER_PAGE = 5

export default function AdminDashboard() {
  const [period, setPeriod] = useState<'semana' | 'mes' | 'ano'>('mes')
  const [userPage, setUserPage] = useState(1)
  const [reservaPage, setReservaPage] = useState(1)

  const paginatedUsers = usuariosAdmin.slice((userPage - 1) * PER_PAGE, userPage * PER_PAGE)
  const paginatedReservas = reservasRecentes.slice((reservaPage - 1) * PER_PAGE, reservaPage * PER_PAGE)

  const quickActions = [
    { label: 'Gerenciar Quadras', icon: LayoutGrid, path: '/admin/quadras' },
    { label: 'Calendário', icon: CalendarDays, path: '/admin/reservas' },
    { label: 'Relatórios', icon: BarChart3, path: '/admin/relatorios' },
    { label: 'Configurações', icon: Settings, path: '/admin/configuracoes' },
  ]

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="page-header-label text-destructive">Painel Administrativo</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Visão geral da Joga Aí</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-white/10 bg-white/[0.03] p-1">
            {(['semana', 'mes', 'ano'] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-all',
                  period === p ? 'bg-white/10 text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {p === 'mes' ? 'Mês' : p === 'semana' ? 'Semana' : 'Ano'}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard title="Receita Mensal" value={adminMetrics.receitaMensal.value} icon={DollarSign} trend={adminMetrics.receitaMensal.trend} iconColor="text-primary" iconBg="bg-primary/15" />
        <MetricCard title="Total de Reservas" value={adminMetrics.totalReservas.value} icon={CalendarDays} trend={adminMetrics.totalReservas.trend} iconColor="text-info" iconBg="bg-info/15" />
        <MetricCard title="Taxa de Ocupação" value={adminMetrics.taxaOcupacao.value} icon={BarChart3} trend={adminMetrics.taxaOcupacao.trend} iconColor="text-warning" iconBg="bg-warning/15" />
        <MetricCard title="Clientes Cadastrados" value={adminMetrics.clientesCadastrados.value} icon={Users} trend={adminMetrics.clientesCadastrados.trend} iconColor="text-purple-400" iconBg="bg-purple-500/15" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 glass-card glow-card p-5">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-foreground">Receita Mensal</h3>
              <p className="text-xs text-muted-foreground">Últimos 7 meses</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-foreground">{receitaTotal}</p>
              <p className="text-xs text-primary">{receitaTrend}</p>
            </div>
          </div>
          <RevenueChart data={receitaMensalData} />
        </div>
        <div className="glass-card glow-card p-5">
          <h3 className="font-semibold text-foreground">Ocupação por Quadra</h3>
          <p className="text-xs text-muted-foreground mb-4">Distribuição de reservas</p>
          <OccupancyChart data={ocupacaoQuadras} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <div className="glass-card glow-card p-5">
            <h3 className="font-semibold text-foreground">Reservas por Dia</h3>
            <p className="text-xs text-muted-foreground mb-4">Semana atual</p>
            <ReservasPorDiaChart data={reservasPorDia} />
          </div>

          {/* Recent Reservations */}
          <div className="glass-card glow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Reservas Recentes</h3>
              <button className="text-xs text-primary hover:underline">Ver todas →</button>
            </div>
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
                  {paginatedReservas.map((r) => (
                    <tr key={r.id} className="border-b border-white/[0.04] last:border-0">
                      <td className="py-3 text-muted-foreground">{r.id}</td>
                      <td className="py-3 font-medium">{r.cliente}</td>
                      <td className="py-3">{r.quadra}</td>
                      <td className="py-3">{formatCurrency(r.valor)}</td>
                      <td className="py-3"><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={reservaPage} totalPages={Math.ceil(reservasRecentes.length / PER_PAGE)} onPageChange={setReservaPage} />
          </div>

          {/* User Management */}
          <div className="glass-card glow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Gestão de Usuários</h3>
              <Button size="sm"><Plus className="h-4 w-4" /> Adicionar</Button>
            </div>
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
                  {paginatedUsers.map((u) => (
                    <tr key={u.id} className="border-b border-white/[0.04] last:border-0">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: u.cor }}>
                            {u.iniciais}
                          </div>
                          <span className="font-medium">{u.nome}</span>
                        </div>
                      </td>
                      <td className="py-3 text-muted-foreground">{u.email}</td>
                      <td className="py-3">{u.reservas}</td>
                      <td className="py-3">
                        <span className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                          u.status === 'ativo' ? 'bg-primary/10 text-primary' : 'bg-white/10 text-muted-foreground'
                        )}>
                          {u.status === 'ativo' ? 'Ativo' : 'Inativo'}
                        </span>
                      </td>
                      <td className="py-3">
                        <button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={userPage} totalPages={Math.ceil(usuariosAdmin.length / PER_PAGE)} onPageChange={setUserPage} />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="glass-card glow-card p-5">
            <h3 className="font-semibold text-foreground mb-4">Ações Rápidas</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.path}
                  className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/20 hover:bg-white/[0.05]"
                >
                  <span className="flex items-center gap-3">
                    <action.icon className="h-4 w-4 text-primary" />
                    {action.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
          <div className="glass-card glow-card p-5">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Joga Aí:</span> 6 quadras de areia · Aberto todos os dias
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
