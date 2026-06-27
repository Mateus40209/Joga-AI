// Estrutura para futura integração de quadras

import type { Quadra } from '@/types'

export async function getQuadras(): Promise<Quadra[]> {
  // TODO: implementar integração
  return []
}

export async function getQuadraById(_id: string): Promise<Quadra | null> {
  // TODO: implementar integração
  return null
}

export async function createQuadra(_data: unknown): Promise<Quadra> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}
