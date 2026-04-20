import React from "react"
import {
  CreditCard,
  CalendarCheck,
  Star,
  UserCheck,
  Settings,
  Wallet,
  Wrench,
  Tag,
  Bell,
  Search,
  Users,
  Shield,
} from "lucide-react"

const seekerSteps = [
  {
    icon: CreditCard,
    title: "Compra creditos",
    desc: "Adquiere paquetes de creditos de forma segura y rapida.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda sesion",
    desc: "Busca profesionales y agenda una sesion en minutos.",
  },
  {
    icon: Star,
    title: "Conecta y califica",
    desc: "Recibe el servicio y califica la experiencia.",
  },
]

const professionalSteps = [
  {
    icon: UserCheck,
    title: "Verifica tu perfil",
    desc: "Completa tu perfil y verifica tu identidad para ganar confianza.",
  },
  {
    icon: Settings,
    title: "Configura tarifas",
    desc: "Define tus precios en creditos y horarios de disponibilidad.",
  },
  {
    icon: Wallet,
    title: "Gana y retira",
    desc: "Recibe pagos en creditos y retira tus ganancias.",
  },
]

const toolSteps = [
  {
    icon: Wrench,
    title: "Publica tu herramienta",
    desc: "Agrega fotos y descripcion de tu herramienta o equipo.",
  },
  {
    icon: Tag,
    title: "Define precio",
    desc: "Establece el costo en creditos por dia de renta.",
  },
  {
    icon: Bell,
    title: "Recibe solicitudes",
    desc: "Recibe y acepta solicitudes de renta de otros usuarios.",
  },
]

function StepCard({
  step,
  index,
}: {
  step: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }
  index: number
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
        <step.icon className="h-6 w-6 text-primary" />
        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {index + 1}
        </span>
      </div>
      <h4 className="mb-1 font-display text-base font-semibold text-foreground">
        {step.title}
      </h4>
      <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-4 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <Users className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">
              Para todos
            </span>
          </div>
        </div>
        <h2 className="text-balance text-center font-display text-3xl font-bold text-foreground md:text-4xl">
          Como funciona TalentoMX
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-base text-muted-foreground">
          Tres caminos, una misma plataforma
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {/* Seekers */}
          <div className="rounded-2xl border border-border bg-background p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Search className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Para buscadores
              </h3>
            </div>
            <div className="flex flex-col gap-8">
              {seekerSteps.map((step, i) => (
                <StepCard key={step.title} step={step} index={i} />
              ))}
            </div>
          </div>

          {/* Professionals */}
          <div className="rounded-2xl border-2 border-primary bg-background p-8 shadow-lg shadow-primary/10">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Shield className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Para profesionales
              </h3>
            </div>
            <div className="flex flex-col gap-8">
              {professionalSteps.map((step, i) => (
                <StepCard key={step.title} step={step} index={i} />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="rounded-2xl border border-border bg-background p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Wrench className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                Para herramientas
              </h3>
            </div>
            <div className="flex flex-col gap-8">
              {toolSteps.map((step, i) => (
                <StepCard key={step.title} step={step} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
