"use client"

import React from "react"
import { motion } from "framer-motion"

interface NeuronaVisualProps {
    entradas: number[]
    pesos: number[]
    sesgo: number
    salida: number
    activada: boolean
    etiquetas?: string[]
}

export function NeuronaVisual({
    entradas,
    pesos,
    sesgo,
    salida,
    activada,
    etiquetas = ["Entrada 1", "Entrada 2", "Entrada 3"]
}: NeuronaVisualProps) {
    return (
        <div className="flex flex-col items-center justify-center p-8 bg-card rounded-3xl border border-border shadow-xl overflow-hidden relative group">
            {/* Fondo decorativo con gradiente suave */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-12 relative z-10">
                Visualizador de Procesamiento Perceptrón
            </h3>

            <div className="flex items-center gap-16 relative z-10">
                {/* Entradas */}
                <div className="flex flex-col gap-8">
                    {entradas.map((val, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-medium text-muted-foreground">{etiquetas[i] || `X${i}`}</span>
                                <span className="text-xs font-mono font-bold">{val.toFixed(2)}</span>
                            </div>
                            <motion.div
                                animate={{
                                    scale: activada ? [1, 1.2, 1] : 1,
                                    backgroundColor: activada ? "var(--primary)" : "var(--muted)"
                                }}
                                className="h-4 w-4 rounded-full border border-border shadow-sm"
                            />
                        </div>
                    ))}
                </div>

                {/* Conexiones y Cuerpo de la Neurona */}
                <div className="relative flex items-center justify-center h-48 w-48">
                    {/* Líneas de conexión (SVG) */}
                    <svg className="absolute inset-0 h-full w-full overflow-visible pointer-events-none">
                        {pesos.map((p, i) => {
                            const startY = 32 + i * 48 // Aproximación de posición Y de entradas
                            return (
                                <motion.line
                                    key={i}
                                    x1="-20"
                                    y1={startY}
                                    x2="96"
                                    y2="96"
                                    stroke="currentColor"
                                    strokeWidth={Math.max(1, Math.abs(p) * 5)}
                                    className={activada ? "text-primary opacity-50" : "text-border opacity-20"}
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1 }}
                                />
                            )
                        })}
                    </svg>

                    {/* Núcleo de la neurona */}
                    <motion.div
                        animate={{
                            scale: activada ? [1, 1.05, 1] : 1,
                            boxShadow: activada
                                ? `0 0 40px 10px hsla(var(--primary), 0.3)`
                                : "none"
                        }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className={`relative flex flex-col items-center justify-center h-32 w-32 rounded-full border-4 transition-colors duration-500 ${activada ? "border-primary bg-primary/10" : "border-border bg-muted/50"
                            }`}
                    >
                        <span className="text-[10px] font-bold text-muted-foreground">SESGO</span>
                        <span className="text-xs font-mono font-bold mb-2">{sesgo.toFixed(2)}</span>
                        <div className={`h-px w-12 mb-2 ${activada ? "bg-primary" : "bg-border"}`} />
                        <span className="text-lg font-display font-black text-foreground">Σ</span>
                    </motion.div>
                </div>

                {/* Salida */}
                <div className="flex flex-col items-start gap-3">
                    <div className="flex items-center gap-4">
                        <motion.div
                            animate={{
                                x: activada ? [0, 10, 0] : 0,
                                backgroundColor: activada ? "var(--primary)" : "var(--muted)"
                            }}
                            className="h-6 w-12 rounded-full border border-border flex items-center justify-center"
                        >
                            <div className="h-2 w-2 rounded-full bg-background" />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-primary uppercase">Activación f(x)</span>
                            <span className="text-xl font-mono font-bold text-foreground">
                                {salida.toFixed(3)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 text-center max-w-xs">
                <p className="text-[11px] text-muted-foreground leading-relaxed italic">
                    "La neurona procesa las entradas multiplicándolas por sus pesos, sumando el sesgo y pasando el resultado por una función sigmoide."
                </p>
            </div>
        </div>
    )
}
