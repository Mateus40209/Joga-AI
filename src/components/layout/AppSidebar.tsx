import { cn } from '@/lib/utils'
import { MapPin, LogOut, ChevronRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'

export interface MenuItem {
  label: string
  icon: LucideIcon
  path: string
  highlight?: boolean
}

interface AppSidebarProps {
  roleLabel: string
  roleBadgeClass: string
  menuItems: MenuItem[]
  user: { nome: string; email: string; foto?: string }
}

export function AppSidebar({ roleLabel, roleBadgeClass, menuItems, user }: AppSidebarProps) {
  const navigate = useNavigate()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[260px] flex-col border-r border-white/[0.08] bg-[#030810]/95 backdrop-blur-xl">
      <div className="flex h-[72px] items-center gap-3 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25">
          <MapPin className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-base font-bold text-foreground leading-tight">Joga Aí</h1>
          <p className="text-[11px] text-muted-foreground">Arena Esportiva</p>
        </div>
      </div>

      <div className="px-5 pb-4">
        <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium', roleBadgeClass)}>
          {roleLabel}
        </span>
      </div>

      <nav className="flex-1 space-y-0.5 px-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              cn(
                'group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-white/10 text-foreground shadow-sm'
                  : item.highlight
                    ? 'text-primary hover:bg-primary/5'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <item.icon className="h-[18px] w-[18px]" />
                  {item.label}
                </span>
                {isActive && <ChevronRight className="h-4 w-4 text-primary" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/[0.08] p-4 space-y-3">
        <div className="flex items-center gap-3 px-1">
          {user.foto ? (
            <img src={user.foto} alt={user.nome} className="h-9 w-9 rounded-full object-cover ring-2 ring-white/10" />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold">
              {user.nome.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{user.nome}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Sair
        </button>
      </div>
    </aside>
  )
}
