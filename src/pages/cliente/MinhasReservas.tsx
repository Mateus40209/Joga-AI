import { AgendaCalendar } from '@/components/calendar/AgendaCalendar'
import { ReservaCard } from '@/components/cards/ReservaCard'
import { agendaSemanal, reservas } from '@/mock'

export default function ClienteMinhasReservas() {
  const minhasReservas = reservas.filter((r) => r.status !== 'cancelada')

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-primary">Área do Cliente</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Minhas Reservas</h1>
        <p className="text-muted-foreground mt-1">Visualize sua agenda semanal de reservas</p>
      </div>
      <AgendaCalendar blocks={agendaSemanal} />
      <div>
        <h2 className="text-lg font-semibold mb-4">Todas as Reservas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {minhasReservas.map((r) => (
            <ReservaCard key={r.id} quadraNome={r.quadraNome} esporte={r.esporte} data={r.data} horario={r.horario} status={r.status} />
          ))}
        </div>
      </div>
    </div>
  )
}
