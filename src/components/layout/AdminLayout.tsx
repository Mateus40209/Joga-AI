import { Outlet } from 'react-router-dom'
import { AppSidebar } from './AppSidebar'
import {
  LayoutDashboard,
  CalendarDays,
  LayoutGrid,
  Users,
  BarChart3,
  Settings,
} from 'lucide-react'
import { usuarioAdmin } from '@/mock'

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { label: 'Reservas', icon: CalendarDays, path: '/admin/reservas' },
  { label: 'Quadras', icon: LayoutGrid, path: '/admin/quadras' },
  { label: 'Usuários', icon: Users, path: '/admin/usuarios', highlight: true },
  { label: 'Relatórios', icon: BarChart3, path: '/admin/relatorios', highlight: true },
  { label: 'Configurações', icon: Settings, path: '/admin/configuracoes', highlight: true },
]

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar
        roleLabel="Administrador"
        roleBadgeClass="border-destructive/30 bg-destructive/10 text-destructive"
        menuItems={menuItems}
        user={{ nome: usuarioAdmin.nome, email: usuarioAdmin.email, foto: usuarioAdmin.foto }}
      />
      <main className="ml-[260px] min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
