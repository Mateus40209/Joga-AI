import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function AdminConfiguracoes() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <p className="page-header-label text-destructive">Painel Administrativo</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Configurações</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Configure a arena e preferências do sistema</p>
      </div>
      <div className="glass-card glow-card p-6 space-y-6 max-w-2xl">
        <div className="space-y-4">
          <h3 className="font-semibold">Informações da Arena</h3>
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Nome da Arena</label>
              <Input defaultValue="Joga Aí" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Endereço</label>
              <Input defaultValue="Av. Paulista, 1000 - São Paulo, SP" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">Horário de Funcionamento</label>
              <Input defaultValue="06:00 - 23:00" />
            </div>
          </div>
        </div>
        <div className="space-y-4 border-t border-white/[0.08] pt-6">
          <h3 className="font-semibold">Notificações</h3>
          <div className="space-y-3">
            {['E-mail de novas reservas', 'Alertas de cancelamento', 'Relatório semanal'].map((item) => (
              <label key={item} className="flex items-center gap-3 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-white/20 bg-white/5 text-primary focus:ring-primary" />
                {item}
              </label>
            ))}
          </div>
        </div>
        <Button>Salvar Configurações</Button>
      </div>
    </div>
  )
}
