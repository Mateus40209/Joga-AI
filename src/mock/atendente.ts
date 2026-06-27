import type { Reserva, TimelineReserva } from '@/types'

export const atendenteMetrics = {
  reservasHoje: { value: 8, trend: '+12%' },
  pendentes: { value: 3 },
  confirmadas: { value: 5 },
  checkIns: { value: 2 },
}

export const reservasAtendente: Reserva[] = [
  {
    id: '1', quadraId: '1', quadraNome: 'Quadra 1', esporte: 'Beach Tennis',
    data: '2026-06-22', horario: '08:00', horarioFim: '09:00', valor: 120,
    status: 'concluida', usuarioId: '2', clienteNome: 'Carlos Silva', clienteTelefone: '(11) 9999-1234', checkIn: true,
  },
  {
    id: '2', quadraId: '6', quadraNome: 'Quadra 6', esporte: 'Altinha',
    data: '2026-06-22', horario: '09:00', horarioFim: '10:00', valor: 90,
    status: 'concluida', usuarioId: '3', clienteNome: 'Ana Oliveira', clienteTelefone: '(11) 9888-5678', checkIn: true,
  },
  {
    id: '3', quadraId: '3', quadraNome: 'Quadra 3', esporte: 'Vôlei de Praia',
    data: '2026-06-22', horario: '10:00', horarioFim: '11:00', valor: 100,
    status: 'confirmada', usuarioId: '4', clienteNome: 'Pedro Santos', clienteTelefone: '(11) 9777-9012', checkIn: false,
  },
  {
    id: '4', quadraId: '5', quadraNome: 'Quadra 5', esporte: 'Futevôlei',
    data: '2026-06-22', horario: '16:00', horarioFim: '17:00', valor: 90,
    status: 'pendente', usuarioId: '5', clienteNome: 'Maria Lima', clienteTelefone: '(11) 9666-3456', checkIn: false,
  },
  {
    id: '5', quadraId: '2', quadraNome: 'Quadra 2', esporte: 'Beach Tennis',
    data: '2026-06-22', horario: '14:00', horarioFim: '15:00', valor: 110,
    status: 'confirmada', usuarioId: '6', clienteNome: 'João Ferreira', clienteTelefone: '(11) 9555-7890', checkIn: false,
  },
  {
    id: '6', quadraId: '4', quadraNome: 'Quadra 4', esporte: 'Futevôlei',
    data: '2026-06-22', horario: '18:00', horarioFim: '19:00', valor: 100,
    status: 'pendente', usuarioId: '7', clienteNome: 'Lucas Mendes', clienteTelefone: '(11) 9444-2345', checkIn: false,
  },
  {
    id: '7', quadraId: '1', quadraNome: 'Quadra 1', esporte: 'Vôlei de Praia',
    data: '2026-06-22', horario: '20:00', horarioFim: '21:00', valor: 120,
    status: 'confirmada', usuarioId: '8', clienteNome: 'Fernanda Rocha', clienteTelefone: '(11) 9333-6789', checkIn: false,
  },
  {
    id: '8', quadraId: '3', quadraNome: 'Quadra 3', esporte: 'Altinha',
    data: '2026-06-22', horario: '19:00', horarioFim: '20:00', valor: 100,
    status: 'pendente', usuarioId: '9', clienteNome: 'Ricardo Alves', clienteTelefone: '(11) 9222-0123', checkIn: false,
  },
]

export const timelineDia: TimelineReserva[] = [
  { id: '1', horarioInicio: '08:00', horarioFim: '09:00', quadraNome: 'Quadra 1', clienteNome: 'Carlos Silva', status: 'concluida' },
  { id: '2', horarioInicio: '09:00', horarioFim: '10:00', quadraNome: 'Quadra 6', clienteNome: 'Ana Oliveira', status: 'concluida' },
  { id: '3', horarioInicio: '10:00', horarioFim: '11:00', quadraNome: 'Quadra 3', clienteNome: 'Pedro Santos', status: 'confirmada' },
  { id: '4', horarioInicio: '14:00', horarioFim: '15:00', quadraNome: 'Quadra 2', clienteNome: 'João Ferreira', status: 'confirmada' },
  { id: '5', horarioInicio: '16:00', horarioFim: '17:00', quadraNome: 'Quadra 5', clienteNome: 'Maria Lima', status: 'pendente' },
  { id: '6', horarioInicio: '18:00', horarioFim: '19:00', quadraNome: 'Quadra 4', clienteNome: 'Lucas Mendes', status: 'pendente' },
  { id: '7', horarioInicio: '19:00', horarioFim: '20:00', quadraNome: 'Quadra 3', clienteNome: 'Ricardo Alves', status: 'pendente' },
  { id: '8', horarioInicio: '20:00', horarioFim: '21:00', quadraNome: 'Quadra 1', clienteNome: 'Fernanda Rocha', status: 'confirmada' },
]
