import { StatCard } from '@/components/cards/StatCard'
import { ReservaCard } from '@/components/cards/ReservaCard'
import { QuadraCard } from '@/components/cards/QuadraCard'
import { WeeklyCalendar } from '@/components/calendar/WeeklyCalendar'
import { Button } from '@/components/ui/button'
import { getGreeting, formatCurrency } from '@/lib/utils'
import { clienteDashboardStats, reservas, quadras, usuarioCliente } from '@/mock'
import { Calendar, Clock, Star, Wallet, CalendarPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function ClienteDashboard() {
  const navigate = useNavigate()
  const proximasReservas = reservas.filter((r) => r.status === 'confirmada' || r.status === 'pendente').slice(0, 4)
  const quadrasDisponiveis = quadras.filter((q) => q.status === 'disponivel').slice(0, 3)

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="page-header-label text-primary">Área do Cliente</p>
          <h1 className="text-2xl font-bold text-foreground mt-1">{getGreeting()}, {usuarioCliente.nome.split(' ')[0]} 👋</h1>
          <p className="text-muted-foreground mt-1">Pronto para jogar hoje?</p>
        </div>
        <Button size="lg" onClick={() => navigate('/cliente/reservar')}>
          <CalendarPlus className="h-5 w-5" /> Reservar Quadra
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Próximas Reservas" value={clienteDashboardStats.proximasReservas} icon={Calendar} subtitle="Nos próximos 7 dias" />
        <StatCard title="Horas Reservadas" value={`${clienteDashboardStats.horasReservadas}h`} icon={Clock} subtitle="Este mês" />
        <StatCard title="Quadra Favorita" value={clienteDashboardStats.quadraFavorita} icon={Star} subtitle="Mais reservada" />
        <StatCard title="Gastos do Mês" value={formatCurrency(clienteDashboardStats.valorGastoMes)} icon={Wallet} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-3">Calendário Semanal</h2>
            <WeeklyCalendar />
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Próximas Reservas</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/cliente/minhas-reservas')}>Ver todas</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {proximasReservas.map((r) => (
                <ReservaCard key={r.id} quadraNome={r.quadraNome} esporte={r.esporte} data={r.data} horario={r.horario} status={r.status} />
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-3">Quadras Disponíveis</h2>
          <div className="space-y-4">
            {quadrasDisponiveis.map((q) => <QuadraCard key={q.id} quadra={q} compact />)}
            <Button variant="outline" className="w-full" onClick={() => navigate('/cliente/quadras')}>Ver todas as quadras</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
