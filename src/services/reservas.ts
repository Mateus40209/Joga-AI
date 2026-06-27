// Estrutura para futura integração de reservas

import type { Reserva } from '@/types'

export async function getReservas(): Promise<Reserva[]> {
  // TODO: implementar integração
  return []
}

export async function createReserva(_data: unknown): Promise<Reserva> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}

export async function cancelReserva(_id: string): Promise<void> {
  // TODO: implementar integração
}
