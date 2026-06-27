import { Outlet } from 'react-router-dom'
import { AppSidebar } from './AppSidebar'
import {
  Home,
  CalendarPlus,
  CalendarDays,
  LayoutGrid,
  User,
} from 'lucide-react'
import { usuarioCliente } from '@/mock'

const menuItems = [
  { label: 'Início', icon: Home, path: '/cliente/dashboard' },
  { label: 'Reservar', icon: CalendarPlus, path: '/cliente/reservar' },
  { label: 'Minhas Reservas', icon: CalendarDays, path: '/cliente/minhas-reservas' },
  { label: 'Quadras', icon: LayoutGrid, path: '/cliente/quadras' },
  { label: 'Perfil', icon: User, path: '/cliente/perfil' },
]

export function ClienteLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar
        roleLabel="Cliente"
        roleBadgeClass="border-primary/30 bg-primary/10 text-primary"
        menuItems={menuItems}
        user={{ nome: usuarioCliente.nome, email: usuarioCliente.email, foto: usuarioCliente.foto }}
      />
      <main className="ml-[260px] min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
