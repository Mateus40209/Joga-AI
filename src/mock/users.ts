import type { User, UsuarioAdmin } from '@/types'

export const usuarios: User[] = [
  {
    id: '1',
    nome: 'Mateus Ribeiro',
    email: 'cliente@jogaai.com',
    telefone: '(11) 99999-1234',
    cidade: 'São Paulo, SP',
    dataNascimento: '1995-03-15',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    role: 'cliente',
    reservasRealizadas: 47,
    avaliacaoMedia: 4.8,
  },
  {
    id: '2',
    nome: 'Carlos Silva',
    email: 'admin@jogaai.com',
    telefone: '(11) 98888-5678',
    cidade: 'São Paulo, SP',
    dataNascimento: '1988-07-20',
    foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    role: 'admin',
    reservasRealizadas: 0,
    avaliacaoMedia: 0,
  },
  {
    id: '3',
    nome: 'Ana Costa',
    email: 'atendente@jogaai.com',
    telefone: '(11) 97777-9012',
    cidade: 'São Paulo, SP',
    dataNascimento: '1992-11-08',
    foto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    role: 'atendente',
    reservasRealizadas: 0,
    avaliacaoMedia: 0,
  },
]

export const usuarioCliente = usuarios[0]
export const usuarioAdmin = usuarios[1]
export const usuarioAtendente = usuarios[2]

export const usuariosAdmin: UsuarioAdmin[] = [
  { id: '1', nome: 'Carlos Silva', email: 'carlos@email.com', reservas: 12, status: 'ativo', iniciais: 'CS', cor: '#22C55E' },
  { id: '2', nome: 'Ana Oliveira', email: 'ana@email.com', reservas: 8, status: 'ativo', iniciais: 'AO', cor: '#3B82F6' },
  { id: '3', nome: 'Pedro Santos', email: 'pedro@email.com', reservas: 15, status: 'ativo', iniciais: 'PS', cor: '#EAB308' },
  { id: '4', nome: 'Maria Lima', email: 'maria@email.com', reservas: 3, status: 'inativo', iniciais: 'ML', cor: '#A855F7' },
  { id: '5', nome: 'João Ferreira', email: 'joao@email.com', reservas: 22, status: 'ativo', iniciais: 'JF', cor: '#EF4444' },
  { id: '6', nome: 'Lucas Mendes', email: 'lucas@email.com', reservas: 6, status: 'ativo', iniciais: 'LM', cor: '#06B6D4' },
]
