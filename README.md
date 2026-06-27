# Joga Aí

Sistema web SaaS para gerenciamento e reserva de quadras esportivas da arena **Joga Aí**.

## Tecnologias

- React 18 + Vite + TypeScript
- Tailwind CSS + Shadcn/UI
- Lucide Icons + React Router
- Recharts (gráficos)

## Como executar

```bash
npm install
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

## Áreas do Sistema

### Login (`/login`)
Tela dividida em 2 colunas com perfis de demonstração:
- **Admin:** admin@jogaai.com
- **Atendente:** atendente@jogaai.com
- **Cliente:** cliente@jogaai.com

### Administrador
| Rota | Descrição |
|------|-----------|
| `/admin/dashboard` | Dashboard com métricas, gráficos e gestão |
| `/admin/reservas` | Tabela de reservas com filtros |
| `/admin/quadras` | Gestão de quadras |
| `/admin/usuarios` | Gestão de usuários |
| `/admin/relatorios` | Relatórios e gráficos |
| `/admin/configuracoes` | Configurações da arena |

### Atendente
| Rota | Descrição |
|------|-----------|
| `/atendente/painel` | Agenda do dia com timeline |
| `/atendente/agenda` | Calendário e timeline vertical |
| `/atendente/reservas` | Tabela com check-in e ações |
| `/atendente/nova-reserva` | Fluxo de nova reserva |
| `/atendente/quadras` | Status das quadras |

### Cliente
| Rota | Descrição |
|------|-----------|
| `/cliente/dashboard` | Dashboard com calendário semanal |
| `/cliente/reservar` | Fluxo de reserva (3 etapas) |
| `/cliente/minhas-reservas` | Agenda semanal |
| `/cliente/quadras` | Listagem de quadras |
| `/cliente/perfil` | Perfil do usuário |

## Identidade Visual

- **Fundo:** `#050B1F`
- **Cor principal:** `#22C55E` (verde neon)
- **Estilo:** Dark mode premium, glassmorphism, glow suave
