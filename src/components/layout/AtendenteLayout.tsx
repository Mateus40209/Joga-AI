import { Outlet } from 'react-router-dom'
import { AppSidebar } from './AppSidebar'
import {
  LayoutGrid,
  CalendarDays,
  ClipboardList,
  PlusCircle,
  MapPin,
} from 'lucide-react'
import { usuarioAtendente } from '@/mock'

const menuItems = [
  { label: 'Painel', icon: LayoutGrid, path: '/atendente/painel' },
  { label: 'Agenda', icon: CalendarDays, path: '/atendente/agenda' },
  { label: 'Reservas', icon: ClipboardList, path: '/atendente/reservas' },
  { label: 'Nova Reserva', icon: PlusCircle, path: '/atendente/nova-reserva' },
  { label: 'Quadras', icon: MapPin, path: '/atendente/quadras' },
]

export function AtendenteLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar
        roleLabel="Atendente"
        roleBadgeClass="border-warning/30 bg-warning/10 text-warning"
        menuItems={menuItems}
        user={{ nome: usuarioAtendente.nome, email: usuarioAtendente.email, foto: usuarioAtendente.foto }}
      />
      <main className="ml-[260px] min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
