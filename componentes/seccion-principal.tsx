"use client"

import { useState, useEffect } from "react"
import { Wrench, Scale, Palette, GraduationCap, Brain, Cpu } from "lucide-react"
import { useIABuscador } from "@/ganchos/use-ia-buscador"
import { NeuronaVisual } from "@/componentes/ia/neurona-visual"
import { BotonCategoria } from "@/componentes/home/botones/boton-categoria"

const suggestions = [
  {
    icon: Wrench,
    label: "Servicios del hogar",
    color: "text-primary",
  },
  {
    icon: Scale,
    label: "Asesoria profesional",
    color: "text-amber-500",
  },
  {
    icon: Palette,
    label: "Diseno y creativos",
    color: "text-rose-500",
  },
  {
    icon: GraduationCap,
    label: "Clases y tutoriales",
    color: "text-emerald-500",
  },
]

export function HeroSection() {
  const [query, setQuery] = useState("")
  const { salida, estaPensando, procesarBusqueda, pesos, sesgo, entradas } = useIABuscador()

  useEffect(() => {
    procesarBusqueda(query)
  }, [query])

  return (
    <section className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-4 py-20">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* AI Neurona Visualizer */}
        {query.length > 0 && (
          <div className="mb-12 w-full max-w-2xl transform transition-all duration-500 animate-in fade-in slide-in-from-top-4">
            <NeuronaVisual
              entradas={entradas}
              pesos={pesos}
              sesgo={sesgo}
              salida={salida}
              activada={estaPensando || salida > 0}
              etiquetas={["Largo texto", "Keyword", "Palabras"]}
            />
          </div>
        )}

        {/* AI Mini status */}
        <div className="mb-8 flex items-center gap-4 rounded-full border border-primary/10 bg-primary/5 px-4 py-2 backdrop-blur-sm">
          <div className="relative">
            <Brain className={`h-6 w-6 transition-colors duration-500 ${estaPensando ? 'text-primary' : 'text-muted-foreground'}`} />
            {/* Glow effect based on neuron output */}
            <div
              className="absolute inset-0 -z-10 animate-pulse rounded-full blur-md transition-all duration-500"
              style={{
                backgroundColor: `hsl(var(--primary))`,
                opacity: salida * 0.5,
                transform: `scale(${1 + salida * 0.5})`
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary">IA Neurona v1.0</span>
            <span className="text-xs text-muted-foreground">
              {estaPensando ? "Analizando intención..." : salida > 0.7 ? "Intención alta detectada" : "Escuchando entrada..."}
            </span>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-balance text-center font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {"Que necesitas hoy?"}
        </h1>

        {/* Chat input bar */}
        <div className="mt-8 w-full">
          <div className="relative flex items-center rounded-2xl border border-border bg-card px-4 py-3 shadow-sm transition-shadow focus-within:border-primary/40 focus-within:shadow-md">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pregunta lo que quieras"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none md:text-base"
            />
            {estaPensando && (
              <Cpu className="h-4 w-4 animate-spin text-primary" />
            )}
          </div>
        </div>

        {/* Mas buscado */}
        <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Mas buscado
        </h2>
        <div className="mt-4 grid w-full grid-cols-2 gap-3 md:grid-cols-4">
          {suggestions.map((item) => (
            <BotonCategoria
              key={item.label}
              icon={item.icon}
              label={item.label}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
