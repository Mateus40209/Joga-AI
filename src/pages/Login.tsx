import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Lock, Eye, EyeOff, MapPin, ArrowRight, Shield, Headphones, User, ChevronRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types'

const DEMO_PROFILES = [
  {
    role: 'admin' as UserRole,
    label: 'Administrador',
    description: 'Acesso total ao sistema',
    email: 'admin@jogaai.com',
    icon: Shield,
    className: 'demo-profile-admin',
    iconColor: 'text-destructive',
    route: '/admin/dashboard',
  },
  {
    role: 'atendente' as UserRole,
    label: 'Atendente',
    description: 'Gestão de reservas e agenda',
    email: 'atendente@jogaai.com',
    icon: Headphones,
    className: 'demo-profile-atendente',
    iconColor: 'text-warning',
    route: '/atendente/painel',
  },
  {
    role: 'cliente' as UserRole,
    label: 'Cliente',
    description: 'Reserva e acompanhamento',
    email: 'cliente@jogaai.com',
    icon: User,
    className: 'demo-profile-cliente',
    iconColor: 'text-primary',
    route: '/cliente/dashboard',
  },
]

const ARENA_STATS = [
  { value: '6', label: 'Quadras' },
  { value: '98%', label: 'Satisfação' },
  { value: '4', label: 'Esportes de Areia' },
]

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  const getRouteByEmail = (mail: string) => {
    const profile = DEMO_PROFILES.find((p) => p.email === mail)
    return profile?.route ?? '/cliente/dashboard'
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(getRouteByEmail(email))
  }

  const selectProfile = (profileEmail: string, route: string) => {
    setEmail(profileEmail)
    setPassword('demo123')
    navigate(route)
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Branding */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col justify-between overflow-hidden p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-info/10" />
        <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-info/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, #22C55E 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-xl shadow-primary/30">
              <MapPin className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Joga Aí</h1>
              <p className="text-sm text-muted-foreground">Arena Esportiva</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-foreground leading-tight">
              Reserve sua quadra<br />com facilidade
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-md">
              Sistema completo de gestão e reserva de quadras de areia. Beach Tennis, Futevôlei, Vôlei de Praia e Altinha.
            </p>
          </div>
          <div className="flex gap-12">
            {ARENA_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-muted-foreground">© 2026 Joga Aí. Todos os direitos reservados.</p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-8 lg:hidden flex items-center gap-3 justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Joga Aí</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground">Bem-vindo de volta</h2>
            <p className="text-sm text-muted-foreground mt-1">Faça login para acessar sua conta</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-white/20 bg-white/5 text-primary focus:ring-primary" />
                Lembrar de mim
              </label>
              <Link to="#" className="text-sm text-primary hover:underline">Esqueceu a senha?</Link>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Entrar <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Não tem uma conta? <Link to="#" className="font-medium text-primary hover:underline">Criar conta</Link>
          </p>

          {/* Demo Profiles */}
          <div className="mt-8">
            <div className="relative mb-5">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center"><span className="bg-background px-3 text-xs text-muted-foreground">Perfis de Demonstração</span></div>
            </div>
            <div className="space-y-3">
              {DEMO_PROFILES.map((profile) => (
                <button
                  key={profile.role}
                  type="button"
                  onClick={() => selectProfile(profile.email, profile.route)}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all',
                    profile.className
                  )}
                >
                  <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg bg-white/5', profile.iconColor)}>
                    <profile.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground">{profile.label}</p>
                    <p className="text-xs text-muted-foreground">{profile.description}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
