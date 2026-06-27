import { useState } from 'react'
import { QuadraCard } from '@/components/cards/QuadraCard'
import { ReservaSummary } from '@/components/cards/ReservaCard'
import { HorizontalCalendar } from '@/components/calendar/HorizontalCalendar'
import { TimeSlotPicker } from '@/components/forms/TimeSlotPicker'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { getEndTime, sortTimeSlots } from '@/utils/timeSlots'
import { quadras, horariosDisponiveis, horariosOcupados } from '@/mock'
import { Check, ChevronRight } from 'lucide-react'
import type { Quadra } from '@/types'

const STEPS = ['Cliente', 'Quadra', 'Data', 'Horário']

export default function AtendenteNovaReserva() {
  const [step, setStep] = useState(0)
  const [cliente, setCliente] = useState({ nome: '', telefone: '' })
  const [selectedQuadra, setSelectedQuadra] = useState<Quadra | null>(null)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedSlots, setSelectedSlots] = useState<string[]>([])
  const [slotError, setSlotError] = useState('')

  const sortedSlots = sortTimeSlots(selectedSlots)
  const horarioInicio = sortedSlots[0] ?? null
  const horarioFim = getEndTime(sortedSlots)
  const duracaoHoras = sortedSlots.length
  const valorHora = selectedQuadra?.precoHora ?? 0
  const valorTotal = duracaoHoras * valorHora
  const hasValidSelection = duracaoHoras > 0 && !slotError

  const canProceed = () => {
    if (step === 0) return cliente.nome.length > 0
    if (step === 1) return !!selectedQuadra
    if (step === 2) return !!selectedDate
    if (step === 3) return hasValidSelection
    return false
  }

  const formattedDateShort = selectedDate.toLocaleDateString('pt-BR')

  const goToStep = (next: number) => {
    if (next !== 3) {
      setSelectedSlots([])
      setSlotError('')
    }
    setStep(next)
  }

  return (
    <div className="p-6 animate-fade-in">
      <div className="mb-6">
        <p className="page-header-label text-warning">Painel do Atendente</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Nova Reserva</h1>
        <p className="text-muted-foreground mt-1">Crie uma reserva para o cliente</p>
      </div>

      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {STEPS.map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                index < step
                  ? 'bg-primary text-primary-foreground'
                  : index === step
                    ? 'bg-primary/20 text-primary border-2 border-primary'
                    : 'bg-white/10 text-muted-foreground'
              )}
            >
              {index < step ? <Check className="h-4 w-4" /> : index + 1}
            </div>
            <span
              className={cn(
                'text-sm hidden sm:block',
                index === step ? 'text-foreground font-medium' : 'text-muted-foreground'
              )}
            >
              {label}
            </span>
            {index < STEPS.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {step === 0 && (
            <div className="glass-card glow-card p-5 space-y-4 max-w-md">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nome do Cliente</label>
                <Input
                  value={cliente.nome}
                  onChange={(e) => setCliente({ ...cliente, nome: e.target.value })}
                  placeholder="Nome completo"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Telefone</label>
                <Input
                  value={cliente.telefone}
                  onChange={(e) => setCliente({ ...cliente, telefone: e.target.value })}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quadras.map((q) => (
                <QuadraCard
                  key={q.id}
                  quadra={q}
                  selected={selectedQuadra?.id === q.id}
                  onClick={() => setSelectedQuadra(q)}
                  compact
                />
              ))}
            </div>
          )}

          {step === 2 && (
            <HorizontalCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          )}

          {step === 3 && (
            <div className="glass-card glow-card p-5">
              <TimeSlotPicker
                slots={horariosDisponiveis}
                occupied={horariosOcupados}
                selected={selectedSlots}
                onChange={setSelectedSlots}
                onError={setSlotError}
                error={slotError}
              />
            </div>
          )}

          <div className="flex gap-3">
            {step > 0 && (
              <Button variant="outline" onClick={() => goToStep(step - 1)}>
                Voltar
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={() => goToStep(step + 1)} disabled={!canProceed()}>
                Próximo
              </Button>
            ) : (
              <Button onClick={() => alert('Reserva criada! (mock)')} disabled={!hasValidSelection}>
                Confirmar Reserva
              </Button>
            )}
          </div>
        </div>

        <ReservaSummary
          quadra={selectedQuadra?.nome ?? '—'}
          data={selectedQuadra ? formattedDateShort : '—'}
          horarioInicio={horarioInicio}
          horarioFim={horarioFim}
          duracaoHoras={duracaoHoras}
          valorHora={valorHora}
          valorTotal={valorTotal}
        />
      </div>
    </div>
  )
}
