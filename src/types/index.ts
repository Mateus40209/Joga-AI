export type UserRole = 'admin' | 'atendente' | 'cliente'

export interface User {
  id: string
  nome: string
  email: string
  telefone: string
  cidade: string
  dataNascimento: string
  foto: string
  role: UserRole
  reservasRealizadas: number
  avaliacaoMedia: number
}

export type QuadraStatus = 'disponivel' | 'ocupada' | 'manutencao'

export type EsporteAreia = 'Beach Tennis' | 'Futevôlei' | 'Vôlei de Praia' | 'Altinha'

export interface Quadra {
  id: string
  nome: string
  categoria: 'Quadra de Areia'
  piso: 'Areia'
  ambiente: 'Outdoor'
  iluminacao: 'LED'
  esportes: EsporteAreia[]
  foto: string
  precoHora: number
  avaliacao: number
  jogadores: string
  horarioFuncionamento: string
  status: QuadraStatus
}

export type ReservaStatus = 'confirmada' | 'pendente' | 'cancelada' | 'concluida'

export interface Reserva {
  id: string
  quadraId: string
  quadraNome: string
  esporte: string
  data: string
  horario: string
  horarioFim: string
  valor: number
  status: ReservaStatus
  usuarioId: string
  clienteNome?: string
  clienteTelefone?: string
  checkIn?: boolean
}

export interface AgendaBlock {
  id: string
  quadraId: string
  quadraNome: string
  dia: number
  horarioInicio: string
  horarioFim: string
  status: ReservaStatus
  clienteNome?: string
}

export interface ClienteDashboardStats {
  proximasReservas: number
  horasReservadas: number
  quadraFavorita: string
  valorGastoMes: number
}

export interface AdminMetric {
  label: string
  value: string
  trend: string
  icon: string
  color: string
}

export interface UsuarioAdmin {
  id: string
  nome: string
  email: string
  reservas: number
  status: 'ativo' | 'inativo'
  iniciais: string
  cor: string
}

export interface ReservaRecente {
  id: string
  cliente: string
  quadra: string
  valor: number
  status: ReservaStatus
}

export interface OcupacaoQuadra {
  nome: string
  valor: number
  cor: string
}

export interface ReceitaMensal {
  mes: string
  valor: number
}

export interface ReservaPorDia {
  dia: string
  reservas: number
}

export interface TimelineReserva {
  id: string
  horarioInicio: string
  horarioFim: string
  quadraNome: string
  clienteNome: string
  status: ReservaStatus
}
