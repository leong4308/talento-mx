"use client"

import React from "react"
import { cn } from "@/biblioteca/utilidades"

interface LogoTalentoMXProps {
    className?: string
    withText?: boolean
    size?: "sm" | "md" | "lg" | "xl" | number
}

export function LogoTalentoMX({ className, withText = false, size = "md" }: LogoTalentoMXProps) {
    const sizeMap = {
        sm: 32,
        md: 48,
        lg: 64,
        xl: 128,
    }

    const actualSize = typeof size === "number" ? size : sizeMap[size]

    return (
        <div className={cn("flex items-center gap-3", className)}>
            <div
                style={{ width: actualSize, height: actualSize }}
                className="relative flex items-center justify-center shrink-0 overflow-hidden"
            >
                <img
                    src="/Logo.png"
                    alt="Talento MX Logo"
                    className="h-full w-full object-contain"
                />
            </div>
            {withText && (
                <span className="font-display text-xl font-bold tracking-tight text-foreground">
                    TalentoMX
                </span>
            )}
        </div>
    )
}
