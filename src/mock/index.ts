import type { ClienteDashboardStats } from '@/types'

export const clienteDashboardStats: ClienteDashboardStats = {
  proximasReservas: 3,
  horasReservadas: 12,
  quadraFavorita: 'Quadra 1',
  valorGastoMes: 850,
}

export { usuarios, usuarioCliente, usuarioAdmin, usuarioAtendente, usuariosAdmin } from './users'
export { quadras } from './quadras'
export { reservas, horariosDisponiveis, horariosOcupados } from './reservas'
export { agendaSemanal } from './agenda'
export {
  adminMetrics,
  receitaMensalData,
  receitaTotal,
  receitaTrend,
  ocupacaoQuadras,
  reservasPorDia,
  reservasRecentes,
} from './admin'
export { atendenteMetrics, reservasAtendente, timelineDia } from './atendente'
