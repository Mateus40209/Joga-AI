import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { AtendenteLayout } from '@/components/layout/AtendenteLayout'
import { ClienteLayout } from '@/components/layout/ClienteLayout'
import Login from '@/pages/Login'
import NotFound from '@/pages/NotFound'

// Admin
import AdminDashboard from '@/pages/admin/Dashboard'
import AdminReservas from '@/pages/admin/Reservas'
import AdminQuadras from '@/pages/admin/Quadras'
import AdminUsuarios from '@/pages/admin/Usuarios'
import AdminRelatorios from '@/pages/admin/Relatorios'
import AdminConfiguracoes from '@/pages/admin/Configuracoes'

// Atendente
import AtendentePainel from '@/pages/atendente/Painel'
import AtendenteAgenda from '@/pages/atendente/Agenda'
import AtendenteReservas from '@/pages/atendente/Reservas'
import AtendenteNovaReserva from '@/pages/atendente/NovaReserva'
import AtendenteQuadras from '@/pages/atendente/Quadras'

// Cliente
import ClienteDashboard from '@/pages/cliente/Dashboard'
import ClienteReservar from '@/pages/cliente/Reservar'
import ClienteMinhasReservas from '@/pages/cliente/MinhasReservas'
import ClienteQuadras from '@/pages/cliente/Quadras'
import ClientePerfil from '@/pages/cliente/Perfil'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <Login /> },

  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: 'dashboard', element: <AdminDashboard /> },
      { path: 'reservas', element: <AdminReservas /> },
      { path: 'quadras', element: <AdminQuadras /> },
      { path: 'usuarios', element: <AdminUsuarios /> },
      { path: 'relatorios', element: <AdminRelatorios /> },
      { path: 'configuracoes', element: <AdminConfiguracoes /> },
    ],
  },

  {
    path: '/atendente',
    element: <AtendenteLayout />,
    children: [
      { index: true, element: <Navigate to="/atendente/painel" replace /> },
      { path: 'painel', element: <AtendentePainel /> },
      { path: 'agenda', element: <AtendenteAgenda /> },
      { path: 'reservas', element: <AtendenteReservas /> },
      { path: 'nova-reserva', element: <AtendenteNovaReserva /> },
      { path: 'quadras', element: <AtendenteQuadras /> },
    ],
  },

  {
    path: '/cliente',
    element: <ClienteLayout />,
    children: [
      { index: true, element: <Navigate to="/cliente/dashboard" replace /> },
      { path: 'dashboard', element: <ClienteDashboard /> },
      { path: 'reservar', element: <ClienteReservar /> },
      { path: 'minhas-reservas', element: <ClienteMinhasReservas /> },
      { path: 'quadras', element: <ClienteQuadras /> },
      { path: 'perfil', element: <ClientePerfil /> },
    ],
  },

  { path: '*', element: <NotFound /> },
])
