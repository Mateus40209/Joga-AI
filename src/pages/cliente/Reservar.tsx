import { useState } from 'react'
import { QuadraCard } from '@/components/cards/QuadraCard'
import { ReservaSummary } from '@/components/cards/ReservaCard'
import { HorizontalCalendar } from '@/components/calendar/HorizontalCalendar'
import { TimeSlotPicker } from '@/components/forms/TimeSlotPicker'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getEndTime, sortTimeSlots } from '@/utils/timeSlots'
import { quadras, horariosDisponiveis, horariosOcupados } from '@/mock'
import { Check, ChevronRight } from 'lucide-react'
import type { Quadra } from '@/types'

const STEPS = ['Selecionar Quadra', 'Selecionar Data', 'Selecionar Horário']

export default function ClienteReservar() {
  const [step, setStep] = useState(0)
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
    if (step === 0) return !!selectedQuadra
    if (step === 1) return !!selectedDate
    if (step === 2) return hasValidSelection
    return false
  }

  const formattedDateShort = selectedDate.toLocaleDateString('pt-BR')
  const formattedDateLong = selectedDate.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const goToStep = (next: number) => {
    if (next !== 2) {
      setSelectedSlots([])
      setSlotError('')
    }
    setStep(next)
  }

  return (
    <div className="p-6 animate-fade-in">
      <div className="mb-6">
        <p className="page-header-label text-primary">Área do Cliente</p>
        <h1 className="text-2xl font-bold text-foreground mt-1">Reservar Quadra</h1>
        <p className="text-muted-foreground mt-1">Escolha a quadra, data e período de utilização</p>
      </div>

      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {STEPS.map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all',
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
            {index < STEPS.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground mx-2" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {step === 0 && (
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

          {step === 1 && (
            <HorizontalCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          )}

          {step === 2 && (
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
            {step < 2 && (
              <Button onClick={() => goToStep(step + 1)} disabled={!canProceed()}>
                Próximo
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <ReservaSummary
            quadra={selectedQuadra?.nome ?? '—'}
            data={selectedQuadra ? formattedDateShort : '—'}
            horarioInicio={horarioInicio}
            horarioFim={horarioFim}
            duracaoHoras={duracaoHoras}
            valorHora={valorHora}
            valorTotal={valorTotal}
          />
          {step === 2 && (
            <Button
              className="w-full"
              size="lg"
              disabled={!hasValidSelection}
              onClick={() =>
                alert(
                  `Reserva confirmada!\n${selectedQuadra?.nome}\n${formattedDateLong}\n${horarioInicio} às ${horarioFim}\n${duracaoHoras}h — Total: R$ ${valorTotal.toFixed(2)}`
                )
              }
            >
              Confirmar Reserva
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
