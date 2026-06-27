import type { AgendaBlock } from '@/types'

export const agendaSemanal: AgendaBlock[] = [
  { id: 'a1', quadraId: '1', quadraNome: 'Quadra 1', dia: 0, horarioInicio: '18:00', horarioFim: '19:00', status: 'confirmada' },
  { id: 'a2', quadraId: '1', quadraNome: 'Quadra 1', dia: 2, horarioInicio: '20:00', horarioFim: '21:00', status: 'confirmada' },
  { id: 'a3', quadraId: '2', quadraNome: 'Quadra 2', dia: 1, horarioInicio: '19:00', horarioFim: '20:00', status: 'pendente' },
  { id: 'a4', quadraId: '3', quadraNome: 'Quadra 3', dia: 3, horarioInicio: '20:00', horarioFim: '21:00', status: 'confirmada' },
  { id: 'a5', quadraId: '4', quadraNome: 'Quadra 4', dia: 1, horarioInicio: '09:00', horarioFim: '10:00', status: 'pendente' },
  { id: 'a6', quadraId: '4', quadraNome: 'Quadra 4', dia: 4, horarioInicio: '16:00', horarioFim: '17:00', status: 'concluida' },
  { id: 'a7', quadraId: '5', quadraNome: 'Quadra 5', dia: 5, horarioInicio: '10:00', horarioFim: '11:00', status: 'concluida' },
  { id: 'a8', quadraId: '6', quadraNome: 'Quadra 6', dia: 0, horarioInicio: '07:00', horarioFim: '08:00', status: 'concluida' },
  { id: 'a9', quadraId: '6', quadraNome: 'Quadra 6', dia: 6, horarioInicio: '08:00', horarioFim: '09:00', status: 'confirmada' },
]
