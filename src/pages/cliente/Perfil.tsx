import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { StatCard } from '@/components/cards/StatCard'
import { usuarioCliente } from '@/mock'
import { Calendar, Star, Pencil, Shield, Settings, History } from 'lucide-react'

export default function ClientePerfil() {
  const user = usuarioCliente

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="glass-card glow-card p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <img src={user.foto} alt={user.nome} className="h-24 w-24 rounded-2xl object-cover ring-4 ring-primary/20" />
          <div className="text-center sm:text-left">
            <p className="page-header-label text-primary">Área do Cliente</p>
            <h1 className="text-2xl font-bold text-foreground mt-1">{user.nome}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            <span className="inline-block mt-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary capitalize">{user.role}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard title="Reservas Realizadas" value={user.reservasRealizadas} icon={Calendar} />
        <StatCard title="Avaliação Média" value={user.avaliacaoMedia} icon={Star} subtitle="de 5.0" />
      </div>

      <Tabs defaultValue="dados">
        <TabsList>
          <TabsTrigger value="dados"><Pencil className="h-4 w-4 mr-2" /> Dados pessoais</TabsTrigger>
          <TabsTrigger value="historico"><History className="h-4 w-4 mr-2" /> Histórico</TabsTrigger>
          <TabsTrigger value="configuracoes"><Settings className="h-4 w-4 mr-2" /> Configurações</TabsTrigger>
          <TabsTrigger value="seguranca"><Shield className="h-4 w-4 mr-2" /> Segurança</TabsTrigger>
        </TabsList>
        <TabsContent value="dados">
          <div className="glass-card glow-card p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Nome</label><Input defaultValue={user.nome} readOnly /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">E-mail</label><Input defaultValue={user.email} readOnly /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Telefone</label><Input defaultValue={user.telefone} readOnly /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Cidade</label><Input defaultValue={user.cidade} readOnly /></div>
              <div className="space-y-2"><label className="text-sm text-muted-foreground">Data de nascimento</label><Input defaultValue={new Date(user.dataNascimento).toLocaleDateString('pt-BR')} readOnly /></div>
            </div>
            <Button><Pencil className="h-4 w-4" /> Editar Perfil</Button>
          </div>
        </TabsContent>
        <TabsContent value="historico">
          <div className="glass-card glow-card p-6"><p className="text-muted-foreground text-center py-8">Histórico de reservas e atividades será exibido aqui.</p></div>
        </TabsContent>
        <TabsContent value="configuracoes">
          <div className="glass-card glow-card p-6"><p className="text-muted-foreground text-center py-8">Configurações de notificações e preferências serão exibidas aqui.</p></div>
        </TabsContent>
        <TabsContent value="seguranca">
          <div className="glass-card glow-card p-6 space-y-4">
            <div className="space-y-2"><label className="text-sm text-muted-foreground">Senha atual</label><Input type="password" placeholder="••••••••" /></div>
            <div className="space-y-2"><label className="text-sm text-muted-foreground">Nova senha</label><Input type="password" placeholder="••••••••" /></div>
            <div className="space-y-2"><label className="text-sm text-muted-foreground">Confirmar nova senha</label><Input type="password" placeholder="••••••••" /></div>
            <Button>Alterar Senha</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
