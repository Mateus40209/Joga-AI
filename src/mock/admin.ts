import type { ReceitaMensal, OcupacaoQuadra, ReservaPorDia, ReservaRecente } from '@/types'

export const adminMetrics = {
  receitaMensal: { value: 'R$ 19.500', trend: '+ 8.2%' },
  totalReservas: { value: '284', trend: '+ 12.5%' },
  taxaOcupacao: { value: '78%', trend: '+ 5.1%' },
  clientesCadastrados: { value: '156', trend: '+ 15.3%' },
}

export const receitaMensalData: ReceitaMensal[] = [
  { mes: 'Jul', valor: 12500 },
  { mes: 'Ago', valor: 14200 },
  { mes: 'Set', valor: 13800 },
  { mes: 'Out', valor: 15600 },
  { mes: 'Nov', valor: 17200 },
  { mes: 'Dez', valor: 18900 },
  { mes: 'Jan', valor: 19500 },
]

export const receitaTotal = 'R$ 115.600'
export const receitaTrend = '+18.2% total'

export const ocupacaoQuadras: OcupacaoQuadra[] = [
  { nome: 'Quadra 1', valor: 28, cor: '#22C55E' },
  { nome: 'Quadra 2', valor: 22, cor: '#3B82F6' },
  { nome: 'Quadra 3', valor: 18, cor: '#EAB308' },
  { nome: 'Quadra 4', valor: 15, cor: '#A855F7' },
  { nome: 'Quadra 5', valor: 10, cor: '#EF4444' },
  { nome: 'Quadra 6', valor: 7, cor: '#06B6D4' },
]

export const reservasPorDia: ReservaPorDia[] = [
  { dia: 'Seg', reservas: 32 },
  { dia: 'Ter', reservas: 28 },
  { dia: 'Qua', reservas: 45 },
  { dia: 'Qui', reservas: 38 },
  { dia: 'Sex', reservas: 52 },
  { dia: 'Sáb', reservas: 58 },
  { dia: 'Dom', reservas: 31 },
]

export const reservasRecentes: ReservaRecente[] = [
  { id: '#2847', cliente: 'Carlos Silva', quadra: 'Quadra 1', valor: 120, status: 'confirmada' },
  { id: '#2846', cliente: 'Ana Oliveira', quadra: 'Quadra 2', valor: 110, status: 'pendente' },
  { id: '#2845', cliente: 'Pedro Santos', quadra: 'Quadra 3', valor: 100, status: 'concluida' },
  { id: '#2844', cliente: 'Maria Lima', quadra: 'Quadra 5', valor: 90, status: 'cancelada' },
  { id: '#2843', cliente: 'João Ferreira', quadra: 'Quadra 4', valor: 100, status: 'confirmada' },
  { id: '#2842', cliente: 'Lucas Mendes', quadra: 'Quadra 6', valor: 90, status: 'pendente' },
]
