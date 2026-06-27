// Estrutura para futura integração com API

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export async function apiGet<T>(_endpoint: string): Promise<T> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}

export async function apiPost<T>(_endpoint: string, _data: unknown): Promise<T> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}

export async function apiPut<T>(_endpoint: string, _data: unknown): Promise<T> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}

export async function apiDelete<T>(_endpoint: string): Promise<T> {
  // TODO: implementar integração
  throw new Error('API não implementada')
}
