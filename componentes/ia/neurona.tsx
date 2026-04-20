"use client"

import React from "react"
import { motion } from "framer-motion"

interface NeuronaProps {
    /** Valor de activación (0 a 1) */
    activacion: number
    /** Si la neurona está siendo procesada actualmente */
    procesando?: boolean
    /** Etiqueta o nombre para la neurona */
    etiqueta?: string
    /** Tamaño del nodo (sm, md, lg) */
    tamano?: "sm" | "md" | "lg"
    /** Color principal de la neurona */
    color?: string
}

/**
 * Componente Neurona
 * Representa un nodo individual de una red neuronal.
 */
export function Neurona({
    activacion,
    procesando = false,
    etiqueta,
    tamano = "md",
    color = "var(--primary)"
}: NeuronaProps) {

    const dimensiones = {
        sm: "h-12 w-12",
        md: "h-20 w-20",
        lg: "h-32 w-32"
    }

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative">
                {/* Aura de activación */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: activacion * 0.6
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0 rounded-full blur-xl"
                    style={{ backgroundColor: color }}
                />

                {/* Cuerpo de la neurona */}
                <motion.div
                    animate={{
                        borderColor: activacion > 0.1 ? color : "var(--border)",
                        scale: procesando ? 1.05 : 1
                    }}
                    className={`${dimensiones[tamano]} relative z-10 flex items-center justify-center rounded-full border-2 bg-card shadow-lg transition-colors duration-500`}
                >
                    {/* Indicador de carga / procesamiento */}
                    {procesando && (
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 rounded-full border-t-2 border-primary"
                            style={{ borderColor: `${color} transparent transparent transparent` }}
                        />
                    )}

                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                            {activacion > 0 ? "Activa" : "Inactiva"}
                        </span>
                        <span className="text-sm font-mono font-bold text-foreground">
                            {activacion.toFixed(2)}
                        </span>
                    </div>
                </motion.div>
            </div>

            {etiqueta && (
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                    {etiqueta}
                </span>
            )}
        </div>
    )
}
